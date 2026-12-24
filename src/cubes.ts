type Vector = [x: number, y: number, z: number]
type Point = [x: number, y: number]
/** The box a cube is drawn in, in page pixels, and how far it has turned. The box is 1264 by 640 units. */
export type Place = { x: number; y: number; width: number; turn: number }
type Side = { normal: Vector; across: Vector; down: Vector }
type Cube = {
  x: number
  y: number
  size: number
  /** Starting angles. */
  tiltX: number
  tiltY: number
  tiltZ: number
  lineWidth: number
  carving: 'knot' | 'spirals'
}

const light: Vector = [0.5, -0.66, 0.56]
/** Radius of the rounded edges, where half a side is 1. */
const rounding = 0.13

const cubes: Cube[] = [
  { x: 350, y: 400, size: 112, tiltX: 0.5, tiltY: 0.65, tiltZ: -0.25, lineWidth: 9, carving: 'knot' },
  { x: 830, y: 320, size: 182, tiltX: -0.5, tiltY: 0.5, tiltZ: 0.3, lineWidth: 8, carving: 'spirals' },
]

const sides: Side[] = [
  { normal: [0, 0, 1], across: [1, 0, 0], down: [0, 1, 0] },
  { normal: [0, 0, -1], across: [-1, 0, 0], down: [0, 1, 0] },
  { normal: [1, 0, 0], across: [0, 0, -1], down: [0, 1, 0] },
  { normal: [-1, 0, 0], across: [0, 0, 1], down: [0, 1, 0] },
  { normal: [0, 1, 0], across: [1, 0, 0], down: [0, 0, -1] },
  { normal: [0, -1, 0], across: [1, 0, 0], down: [0, 0, 1] },
]

/** Where each side is cut into patches: narrow at the rounded edges, one wide patch between them. */
function cutSide(steps: number) {
  const edge = Array.from({ length: steps + 1 }, (_, i) => 1 - (rounding * i) / steps)
  return [...edge.map((cut) => -cut), ...edge.reverse()]
}
const fineCuts = cutSide(8)
/** Few enough patches to draw 60 times a second. */
const movingCuts = cutSide(3)

const spirals = [0, 1, 2].map((arm) => {
  const radius = 0.43
  const turns = 2.5
  const angle = -Math.PI / 2 + (arm * 2 * Math.PI) / 3
  const line: Point[] = []
  for (let i = 0; i <= 110; i++) {
    const t = i / 110
    const heading = angle + Math.PI - (1 - t) * turns * 2 * Math.PI
    line.push([
      radius * Math.cos(angle) + radius * t * Math.cos(heading),
      radius * Math.sin(angle) + radius * t * Math.sin(heading),
    ])
  }
  return line
})

/** The knot is one closed line in 16 pieces, which pass under and over each other in turn. */
const knotUnder: Point[][] = []
const knotOver: Point[][] = []
for (let piece = 0; piece < 16; piece++) {
  const line: Point[] = []
  for (let i = 0; i <= 24; i++) {
    const t = ((piece + i / 24) * 3 * Math.PI) / 8
    const radius = 0.52 + 0.27 * Math.cos((4 * t) / 3)
    line.push([radius * Math.cos(t + Math.PI / 4), radius * Math.sin(t + Math.PI / 4)])
  }
  ;(piece % 2 ? knotUnder : knotOver).push(line)
}

function rotate([x, y, z]: Vector, cube: Cube, turn: number): Vector {
  const a = cube.tiltX
  const b = cube.tiltY + turn * 0.62
  const g = cube.tiltZ + (turn * Math.PI) / 6
  ;[x, z] = [x * Math.cos(b) + z * Math.sin(b), -x * Math.sin(b) + z * Math.cos(b)]
  ;[y, z] = [y * Math.cos(a) - z * Math.sin(a), y * Math.sin(a) + z * Math.cos(a)]
  ;[x, y] = [x * Math.cos(g) - y * Math.sin(g), x * Math.sin(g) + y * Math.cos(g)]
  return [x, y, z]
}

/** A point on a flat side; u and v run from -1 to 1. */
function pointOnSide({ normal, across, down }: Side, u: number, v: number): Vector {
  const at = (i: number) => normal[i] + across[i] * u + down[i] * v
  return [at(0), at(1), at(2)]
}

/** Moves a point on the sharp cube to the rounded one, and gives the direction the surface faces there. */
function round(sharp: Vector): { point: Vector; normal: Vector } {
  const limit = 1 - rounding
  const clamp = (value: number) => Math.max(-limit, Math.min(limit, value))
  const [x, y, z] = sharp
  const inner: Vector = [clamp(x), clamp(y), clamp(z)]
  const outward: Vector = [x - inner[0], y - inner[1], z - inner[2]]
  const length = Math.hypot(...outward)
  const normal: Vector = [outward[0] / length, outward[1] / length, outward[2] / length]
  return {
    point: [inner[0] + rounding * normal[0], inner[1] + rounding * normal[1], inner[2] + rounding * normal[2]],
    normal,
  }
}

const project = (cube: Cube, [x, y]: Vector): Point => [cube.x + cube.size * x, cube.y + cube.size * y]

const brightness = (normal: Vector) =>
  32 + 190 * Math.max(0, normal[0] * light[0] + normal[1] * light[1] + normal[2] * light[2])

function grey(value: number) {
  const level = Math.round(Math.max(0, Math.min(255, value)))
  return `rgb(${level},${level},${level})`
}

function trace(context: CanvasRenderingContext2D, [first, ...rest]: Point[]) {
  context.beginPath()
  context.moveTo(...first)
  for (const point of rest) context.lineTo(...point)
}

function drawSide(context: CanvasRenderingContext2D, cube: Cube, side: Side, turn: number, cuts: number[]) {
  for (let i = 0; i < cuts.length - 1; i++) {
    for (let j = 0; j < cuts.length - 1; j++) {
      const middle = pointOnSide(side, (cuts[i] + cuts[i + 1]) / 2, (cuts[j] + cuts[j + 1]) / 2)
      const normal = rotate(round(middle).normal, cube, turn)
      if (normal[2] <= -0.05) continue

      const corners = [[i, j], [i + 1, j], [i + 1, j + 1], [i, j + 1]].map(([u, v]) =>
        project(cube, rotate(round(pointOnSide(side, cuts[u], cuts[v])).point, cube, turn)),
      )
      trace(context, corners)
      context.closePath()
      context.fillStyle = context.strokeStyle = grey(brightness(normal))
      context.lineWidth = 1
      context.fill()
      context.stroke()
    }
  }
}

function drawCarving(context: CanvasRenderingContext2D, cube: Cube, side: Side, turn: number) {
  const normal = rotate(side.normal, cube, turn)
  if (normal[2] <= 0.04) return

  const scale = 0.93
  const surface = brightness(normal)
  const highlight = grey(surface + 40)
  const groove = grey(surface * 0.4)
  const width = cube.lineWidth * (0.4 + 0.6 * normal[2])

  /** `offset` moves the lines away from the light. */
  function stroke(lines: Point[][], offset: number, lineWidth: number, colour: string, cap: CanvasLineCap) {
    context.strokeStyle = colour
    context.lineWidth = lineWidth
    context.lineCap = cap
    context.lineJoin = 'round'
    for (const line of lines) {
      const points = line.map(([u, v]): Point => {
        const [x, y] = project(cube, rotate(pointOnSide(side, u * scale, v * scale), cube, turn))
        return [x - light[0] * offset, y - light[1] * offset]
      })
      trace(context, points)
      context.stroke()
    }
  }

  if (cube.carving === 'knot') {
    stroke(knotUnder, 2, width, highlight, 'round')
    stroke(knotUnder, 0, width, groove, 'round')
    stroke(knotOver, 0, width * 2.3, grey(surface), 'butt')
    stroke(knotOver, 2, width, highlight, 'round')
    stroke(knotOver, 0, width, groove, 'round')
  } else {
    stroke(spirals, 2.4, width, highlight, 'round')
    stroke(spirals, 0, width, groove, 'round')
  }
}

/** Draws the small cube in the first place and the large one in the second. */
export function drawCubes(context: CanvasRenderingContext2D, places: Place[], fine: boolean): void {
  const { canvas } = context
  const width = Math.round(canvas.clientWidth * devicePixelRatio)
  const height = Math.round(canvas.clientHeight * devicePixelRatio)
  if (canvas.width !== width) canvas.width = width
  if (canvas.height !== height) canvas.height = height
  context.resetTransform()
  context.clearRect(0, 0, width, height)

  cubes.forEach((cube, i) => {
    const { x, y, width, turn } = places[i]
    const scale = (width / 1264) * devicePixelRatio
    context.setTransform(scale, 0, 0, scale, x * devicePixelRatio, y * devicePixelRatio)
    for (const side of sides) drawSide(context, cube, side, turn, fine ? fineCuts : movingCuts)
    for (const side of sides) drawCarving(context, cube, side, turn)
  })
}

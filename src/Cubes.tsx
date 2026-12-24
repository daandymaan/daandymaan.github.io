import { useEffect, useRef, useState } from 'react'
import { drawCubes, type Place } from './cubes.ts'
import { Optional } from './Optional.tsx'

type Props = { turn: number; label?: string }

/** Where the cubes were last drawn, inside <main>. After a page change they carry on from here. */
let shown: Place[] | undefined

const settle = (p: number) => 1 - (1 - p) ** 3
const glide = (p: number) => (p < 0.5 ? 4 * p ** 3 : 1 - (2 - 2 * p) ** 3 / 2)
const mix = (from: number, to: number, p: number) => from + (to - from) * p

export function Cubes(props: Props) {
  return (
    <Optional>
      <Moving {...props} />
    </Optional>
  )
}

/** The outer box keeps the cubes' place in the page. The canvas covers more, so they can travel outside it. */
function Moving({ turn, label }: Props) {
  const box = useRef<HTMLDivElement>(null)
  const canvas = useRef<HTMLCanvasElement>(null)
  const [error, setError] = useState<unknown>()
  // React does not see errors from animation frames, so they are thrown again here for Optional.
  if (error) throw error

  useEffect(() => {
    const main = box.current!.closest('main')!
    const context = canvas.current!.getContext('2d')!
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches
    const from = shown
    const target = from ? from[1].turn + 1 : turn
    const travels = from !== undefined && Math.abs(from[1].width - measure().width) > 1
    const time = travels ? 650 : 700
    // The small cube follows just behind the large one.
    const lag = travels ? 70 : 0
    const start = performance.now()
    let frame = 0

    function measure() {
      const outer = main.getBoundingClientRect()
      const inner = box.current!.getBoundingClientRect()
      return { x: inner.left - outer.left, y: inner.top - outer.top, width: inner.width }
    }

    function draw(places: Place[], fine: boolean) {
      const { style } = context.canvas
      style.height = `${Math.ceil(Math.max(...places.map((place) => place.y + place.width * 0.51)))}px`
      drawCubes(context, places, fine)
      shown = places
    }

    function step(now: number) {
      try {
        const elapsed = still ? Infinity : Math.max(0, now - start)
        const to = { ...measure(), turn: target }
        const moving = elapsed < time + lag
        frame = moving ? requestAnimationFrame(step) : 0
        if (!moving) return draw([to, to], true)
        draw(
          [lag, 0].map((wait, cube) => {
            const p = Math.min(1, Math.max(0, (elapsed - wait) / time))
            if (!from) return { ...to, turn: turn - 1 + settle(p) }
            const old = from[cube]
            return {
              x: mix(old.x, to.x, glide(p)),
              y: mix(old.y, to.y, glide(p)),
              width: mix(old.width, to.width, glide(p)),
              turn: mix(old.turn, target, glide(p)),
            }
          }),
          false,
        )
      } catch (error) {
        cancelAnimationFrame(frame)
        setError(error)
      }
    }

    step(start)
    // The new text appears as the cubes arrive.
    if (from && !still)
      main.animate([{ opacity: 1 }, { opacity: 0 }], {
        pseudoElement: '::after',
        delay: travels ? 325 : 120,
        duration: 220,
        fill: 'backwards',
      })

    const resized = new ResizeObserver(() => frame || step(Infinity))
    resized.observe(main)
    return () => {
      resized.disconnect()
      cancelAnimationFrame(frame)
    }
  }, [turn])

  return (
    <div ref={box} className="cubes" role={label && 'img'} aria-label={label}>
      <canvas ref={canvas} aria-hidden="true" />
    </div>
  )
}

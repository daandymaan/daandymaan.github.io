import { useEffect, useRef, useState } from 'react'
import { drawCubes } from './cubes.ts'
import { Optional } from './Optional.tsx'

/** The turn last drawn. After a page change the cubes carry on from here. */
let shown: number | undefined

type Props = { turn: number; label?: string }

export function Cubes(props: Props) {
  return (
    <Optional>
      <Canvas {...props} />
    </Optional>
  )
}

function Canvas({ turn, label }: Props) {
  const canvas = useRef<HTMLCanvasElement>(null)
  const [error, setError] = useState<unknown>()
  // React does not see errors from animation frames, so they are thrown again here for Optional.
  if (error) throw error

  useEffect(() => {
    const context = canvas.current!.getContext('2d')!
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches
    const from = shown ?? turn - 1
    const start = performance.now()
    let frame = 0

    function step(time: number) {
      try {
        const progress = still ? 1 : Math.min(1, Math.max(0, (time - start) / 700))
        shown = from + 1 - (1 - progress) ** 3
        drawCubes(context, shown)
        if (progress < 1) frame = requestAnimationFrame(step)
      } catch (error) {
        setError(error)
      }
    }

    step(start)
    return () => cancelAnimationFrame(frame)
  }, [turn])

  return (
    <canvas
      ref={canvas}
      width={1264}
      height={640}
      role={label && 'img'}
      aria-label={label}
      aria-hidden={label ? undefined : true}
    />
  )
}

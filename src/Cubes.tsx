// Placeholder: stage 2A replaces this file.
export function Cubes({ turn, label }: { turn: number; label?: string }) {
  return (
    <canvas width={1264} height={640} role={label && 'img'} aria-label={label} aria-hidden={label ? undefined : true} />
  )
}

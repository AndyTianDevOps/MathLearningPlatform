import { useEffect, useRef } from 'react'

interface CanvasRendererProps {
  label: string
  width: number
  height: number
  draw: (
    context: CanvasRenderingContext2D,
    width: number,
    height: number,
  ) => void
}

export function CanvasRenderer({
  label,
  width,
  height,
  draw,
}: CanvasRendererProps) {
  const canvas = useRef<HTMLCanvasElement>(null)
  useEffect(() => {
    const context = canvas.current?.getContext('2d')
    if (!context) return
    context.clearRect(0, 0, width, height)
    draw(context, width, height)
  }, [draw, width, height])
  return (
    <canvas
      ref={canvas}
      width={width}
      height={height}
      aria-label={label}
      role="img"
      style={{ maxWidth: '100%', height: 'auto' }}
    />
  )
}

import { CanvasRenderer } from './CanvasRenderer'
import { SvgRenderer } from './SvgRenderer'

export const rendererFactory = {
  svg: SvgRenderer,
  canvas: CanvasRenderer,
} as const

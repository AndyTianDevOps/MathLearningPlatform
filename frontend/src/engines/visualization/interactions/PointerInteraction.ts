import type { PointerPosition } from './InteractionTypes'

export function getPointerPosition(event: PointerEvent): PointerPosition {
  return { x: event.clientX, y: event.clientY, pointerId: event.pointerId }
}

export function capturePointer(element: Element, pointerId: number): void {
  if (element instanceof HTMLElement || element instanceof SVGElement) {
    element.setPointerCapture?.(pointerId)
  }
}

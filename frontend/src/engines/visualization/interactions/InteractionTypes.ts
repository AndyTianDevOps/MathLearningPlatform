export interface PointerPosition {
  x: number
  y: number
  pointerId: number
}

export interface PointerInteractionHandlers {
  onStart?(position: PointerPosition): void
  onMove?(position: PointerPosition): void
  onEnd?(position: PointerPosition): void
  onCancel?(position: PointerPosition): void
}

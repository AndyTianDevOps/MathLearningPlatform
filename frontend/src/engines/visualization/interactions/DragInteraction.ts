import type { PointerPosition } from './InteractionTypes'

export class DragInteraction {
  private activePointerId: number | undefined

  start(position: PointerPosition): boolean {
    if (this.activePointerId !== undefined) return false
    this.activePointerId = position.pointerId
    return true
  }

  move(position: PointerPosition): boolean {
    return this.activePointerId === position.pointerId
  }

  end(position: PointerPosition): boolean {
    if (this.activePointerId !== position.pointerId) return false
    this.activePointerId = undefined
    return true
  }

  cancel(position: PointerPosition): boolean {
    return this.end(position)
  }

  dispose(): void {
    this.activePointerId = undefined
  }
}

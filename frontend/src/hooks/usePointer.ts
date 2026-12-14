import { useState } from 'react'
import { DragInteraction } from '@/engines/visualization/interactions/DragInteraction'

export function usePointer() {
  const [interaction] = useState(() => new DragInteraction())
  return interaction
}

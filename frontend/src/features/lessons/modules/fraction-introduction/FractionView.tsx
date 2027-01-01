import type { FractionParameters } from '@/engines/math-logic/fractions/fraction.types'
import { FractionLesson } from '@/features/fractions/components/FractionLesson'

function isFractionParameters(value: unknown): value is FractionParameters {
  if (typeof value !== 'object' || value === null) return false
  return (
    'numerator' in value && typeof value.numerator === 'number' &&
    'denominator' in value && typeof value.denominator === 'number' &&
    'shape' in value && (value.shape === 'circle' || value.shape === 'rectangle') &&
    'showLabels' in value && typeof value.showLabels === 'boolean' &&
    'interactive' in value && typeof value.interactive === 'boolean'
  )
}

export function FractionView({ parameters }: { parameters: FractionParameters }) {
  if (!isFractionParameters(parameters)) return <p role="alert">分数配置无效。</p>
  return <FractionLesson initialParameters={parameters} />
}

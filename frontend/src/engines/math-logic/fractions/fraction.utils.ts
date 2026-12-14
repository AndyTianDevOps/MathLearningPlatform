import type { Fraction, FractionValidationResult } from './fraction.types'

export function validateFraction(
  numerator: number,
  denominator: number,
): FractionValidationResult {
  const errors: string[] = []

  if (!Number.isSafeInteger(denominator) || denominator <= 0) {
    errors.push('分母必须是大于零的整数。')
  }
  if (!Number.isSafeInteger(numerator) || numerator < 0) {
    errors.push('分子必须是非负整数。')
  }
  if (
    Number.isSafeInteger(denominator) &&
    denominator > 0 &&
    Number.isSafeInteger(numerator) &&
    numerator > denominator
  ) {
    errors.push('简单分数的分子不能大于分母。')
  }

  return { isValid: errors.length === 0, errors }
}

export function createFraction(
  numerator: number,
  denominator: number,
): Fraction {
  const validation = validateFraction(numerator, denominator)
  if (!validation.isValid) {
    throw new RangeError(validation.errors.join(' '))
  }
  return { numerator, denominator }
}

function greatestCommonDivisor(first: number, second: number): number {
  let left = Math.abs(first)
  let right = Math.abs(second)
  while (right !== 0) {
    const remainder = left % right
    left = right
    right = remainder
  }
  return left || 1
}

export function simplifyFraction(fraction: Fraction): Fraction {
  const validated = createFraction(fraction.numerator, fraction.denominator)
  const divisor = greatestCommonDivisor(
    validated.numerator,
    validated.denominator,
  )
  return {
    numerator: validated.numerator / divisor,
    denominator: validated.denominator / divisor,
  }
}

export function areEquivalentFractions(
  first: Fraction,
  second: Fraction,
): boolean {
  const left = createFraction(first.numerator, first.denominator)
  const right = createFraction(second.numerator, second.denominator)
  return (
    BigInt(left.numerator) * BigInt(right.denominator) ===
    BigInt(right.numerator) * BigInt(left.denominator)
  )
}

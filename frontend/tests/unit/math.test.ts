import { describe, expect, it } from 'vitest'
import {
  areEquivalentFractions,
  createFraction,
  simplifyFraction,
  validateFraction,
} from '@/engines/math-logic/fractions/fraction.utils'
import {
  addIntegers,
  multiplyIntegers,
} from '@/engines/math-logic/arithmetic/arithmetic.utils'
import {
  clamp,
  polarPoint,
  sectorFromPoint,
  sectorPath,
} from '@/engines/math-logic/geometry/geometry.utils'
import { isGrade } from '@/utils/validation.utils'

describe('fraction mathematics', () => {
  it('validates simple fractions and rejects invalid denominators and numerators', () => {
    expect(validateFraction(0, 4).isValid).toBe(true)
    for (const [numerator, denominator] of [
      [1, 0],
      [-1, 4],
      [5, 4],
      [0.5, 4],
      [1, Infinity],
    ]) {
      expect(validateFraction(numerator, denominator).isValid).toBe(false)
      expect(() => createFraction(numerator, denominator)).toThrow(RangeError)
    }
  })
  it('simplifies using integer arithmetic, including zero', () => {
    expect(simplifyFraction(createFraction(6, 8))).toEqual({
      numerator: 3,
      denominator: 4,
    })
    expect(simplifyFraction(createFraction(0, 8))).toEqual({
      numerator: 0,
      denominator: 1,
    })
  })
  it('compares fractions exactly even for large integers', () => {
    expect(
      areEquivalentFractions(createFraction(1, 2), createFraction(2, 4)),
    ).toBe(true)
    expect(
      areEquivalentFractions(createFraction(1, 3), createFraction(2, 5)),
    ).toBe(false)
    expect(
      areEquivalentFractions(
        createFraction(4503599627370495, 9007199254740990),
        createFraction(1, 2),
      ),
    ).toBe(true)
  })
})

describe('other mathematical utilities', () => {
  it('handles integer arithmetic and rejects unsafe values', () => {
    expect(addIntegers(2, 3)).toBe(5)
    expect(multiplyIntegers(3, 4)).toBe(12)
    expect(() => addIntegers(Number.MAX_SAFE_INTEGER, 1)).toThrow()
    expect(() => multiplyIntegers(1.5, 2)).toThrow()
  })
  it('computes geometry and clamps values', () => {
    expect(polarPoint({ x: 1, y: 2 }, 3, 0)).toEqual({ x: 4, y: 2 })
    expect(clamp(8, 1, 5)).toBe(5)
    expect(sectorFromPoint({ x: 200, y: 150 }, 4)).toBe(1)
    expect(sectorPath(0, 4)).toMatch(/^M 150 150 L/)
    expect(isGrade(6)).toBe(true)
    expect(isGrade(0)).toBe(false)
  })
})

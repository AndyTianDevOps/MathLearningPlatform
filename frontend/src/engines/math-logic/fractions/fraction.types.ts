export interface Fraction {
  numerator: number
  denominator: number
}

export interface FractionValidationResult {
  isValid: boolean
  errors: string[]
}

export interface FractionParameters extends Fraction {
  shape: 'circle' | 'rectangle'
  showLabels: boolean
  interactive: boolean
}

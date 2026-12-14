export function addIntegers(first: number, second: number): number {
  if (!Number.isSafeInteger(first) || !Number.isSafeInteger(second)) {
    throw new RangeError('只支持安全整数运算。')
  }
  const result = first + second
  if (!Number.isSafeInteger(result)) {
    throw new RangeError('计算结果超出安全整数范围。')
  }
  return result
}

export function multiplyIntegers(first: number, second: number): number {
  if (!Number.isSafeInteger(first) || !Number.isSafeInteger(second)) {
    throw new RangeError('只支持安全整数运算。')
  }
  const result = first * second
  if (!Number.isSafeInteger(result)) {
    throw new RangeError('计算结果超出安全整数范围。')
  }
  return result
}

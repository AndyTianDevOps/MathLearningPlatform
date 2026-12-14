export function supportsTouch(): boolean {
  return typeof navigator !== 'undefined' && navigator.maxTouchPoints > 0
}

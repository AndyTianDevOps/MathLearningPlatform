export interface Point {
  x: number
  y: number
}

export function polarPoint(
  center: Point,
  radius: number,
  angleRadians: number,
): Point {
  return {
    x: center.x + radius * Math.cos(angleRadians),
    y: center.y + radius * Math.sin(angleRadians),
  }
}

export function clamp(value: number, minimum: number, maximum: number): number {
  return Math.min(maximum, Math.max(minimum, value))
}

export function sectorPath(index: number, count: number): string {
  const startAngle = (index * 2 * Math.PI) / count - Math.PI / 2
  const endAngle = ((index + 1) * 2 * Math.PI) / count - Math.PI / 2
  const start = polarPoint({ x: 150, y: 150 }, 125, startAngle)
  const end = polarPoint({ x: 150, y: 150 }, 125, endAngle)
  return `M 150 150 L ${start.x} ${start.y} A 125 125 0 ${count === 1 ? 1 : 0} 1 ${end.x} ${end.y} Z`
}

export function sectorFromPoint(point: Point, count: number): number {
  const angle =
    (Math.atan2(point.y - 150, point.x - 150) + Math.PI / 2 + 2 * Math.PI) %
    (2 * Math.PI)
  return Math.min(count - 1, Math.floor((angle / (2 * Math.PI)) * count))
}

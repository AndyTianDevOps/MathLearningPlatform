import type { SegmentFigure, SegmentPoint } from '../../types/lesson.types'

function intersection(a: SegmentPoint, b: SegmentPoint, c: SegmentPoint, d: SegmentPoint) {
  const rx = b.x - a.x
  const ry = b.y - a.y
  const sx = d.x - c.x
  const sy = d.y - c.y
  const t = ((c.x - a.x) * sy - (c.y - a.y) * sx) / (rx * sy - ry * sx)
  return { x: a.x + t * rx, y: a.y + t * ry }
}

const a = { id: 'A', x: 200, y: 32, labelX: 0, labelY: -12 }
const b = { id: 'B', x: 337, y: 132, labelX: 14, labelY: 4 }
const c = { id: 'C', x: 285, y: 293, labelX: 8, labelY: 18 }
const d = { id: 'D', x: 115, y: 293, labelX: -8, labelY: 18 }
const e = { id: 'E', x: 63, y: 132, labelX: -14, labelY: 4 }
const f = { id: 'F', ...intersection(a, c, e, b), labelX: 0, labelY: -12 }
const g = { id: 'G', ...intersection(a, c, b, d), labelX: 14, labelY: 3 }
const h = { id: 'H', ...intersection(c, e, b, d), labelX: 0, labelY: 18 }
const i = { id: 'I', ...intersection(c, e, d, a), labelX: -14, labelY: 3 }
const j = { id: 'J', ...intersection(e, b, d, a), labelX: 0, labelY: -12 }

export const segmentFigures: SegmentFigure[] = [
  {
    id: 'triangle',
    title: '三角形',
    points: [
      { id: 'A', x: 170, y: 40, labelX: 0, labelY: -12 },
      { id: 'B', x: 55, y: 260, labelX: -12, labelY: 18 },
      { id: 'C', x: 140, y: 260, labelX: 0, labelY: 20 },
      { id: 'D', x: 230, y: 260, labelX: 0, labelY: 20 },
      { id: 'E', x: 340, y: 260, labelX: 12, labelY: 18 },
    ],
    strokes: [
      { label: '底边', points: ['B', 'C', 'D', 'E'] },
      { label: '连线 AB', points: ['A', 'B'] },
      { label: '连线 AC', points: ['A', 'C'] },
      { label: '连线 AD', points: ['A', 'D'] },
      { label: '连线 AE', points: ['A', 'E'] },
    ],
  },
  {
    id: 'star',
    title: '五角星',
    points: [a, b, c, d, e, f, g, h, i, j],
    strokes: [
      { label: '直线 AC', points: ['A', 'F', 'G', 'C'] },
      { label: '直线 CE', points: ['C', 'H', 'I', 'E'] },
      { label: '直线 EB', points: ['E', 'J', 'F', 'B'] },
      { label: '直线 BD', points: ['B', 'G', 'H', 'D'] },
      { label: '直线 DA', points: ['D', 'I', 'J', 'A'] },
    ],
  },
]

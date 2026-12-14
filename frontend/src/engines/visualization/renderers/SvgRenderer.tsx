import type { PointerEvent } from 'react'
import { motion } from 'framer-motion'
import type { FractionParameters } from '@/engines/math-logic/fractions/fraction.types'
import { validateFraction } from '@/engines/math-logic/fractions/fraction.utils'
import {
  sectorFromPoint,
  sectorPath,
} from '@/engines/math-logic/geometry/geometry.utils'
import {
  capturePointer,
  getPointerPosition,
} from '@/engines/visualization/interactions/PointerInteraction'
import { usePointer } from '@/hooks/usePointer'

interface SvgRendererProps {
  parameters: FractionParameters
  onNumeratorChange?: (numerator: number) => void
}

export function SvgRenderer({
  parameters,
  onNumeratorChange,
}: SvgRendererProps) {
  const drag = usePointer()
  const { numerator, denominator, shape, showLabels, interactive } = parameters
  const valid =
    validateFraction(numerator, denominator).isValid &&
    denominator <= 64 &&
    (shape === 'circle' || shape === 'rectangle')

  function updateFromPointer(event: PointerEvent<SVGSVGElement>) {
    if (!interactive || !onNumeratorChange) return
    const bounds = event.currentTarget.getBoundingClientRect()
    if (!bounds.width || !bounds.height) return
    const point = {
      x: ((event.clientX - bounds.left) / bounds.width) * 300,
      y: ((event.clientY - bounds.top) / bounds.height) * 300,
    }
    const index =
      shape === 'circle'
        ? sectorFromPoint(point, denominator)
        : Math.max(
            0,
            Math.min(
              denominator - 1,
              Math.floor(((point.x - 25) / 250) * denominator),
            ),
          )
    onNumeratorChange(index + 1)
  }

  function startPointer(event: PointerEvent<SVGSVGElement>) {
    if (!interactive || !drag.start(getPointerPosition(event.nativeEvent)))
      return
    event.preventDefault()
    capturePointer(event.currentTarget, event.pointerId)
    updateFromPointer(event)
  }

  function movePointer(event: PointerEvent<SVGSVGElement>) {
    if (drag.move(getPointerPosition(event.nativeEvent)))
      updateFromPointer(event)
  }

  function endPointer(event: PointerEvent<SVGSVGElement>) {
    if (!drag.end(getPointerPosition(event.nativeEvent))) return
    if (event.currentTarget.hasPointerCapture?.(event.pointerId))
      event.currentTarget.releasePointerCapture(event.pointerId)
  }

  if (!valid)
    return (
      <div role="alert" className="visualization-error">
        无法显示这个分数，请检查分子和分母。
      </div>
    )

  const label = `${denominator}等份，选中${numerator}份`
  return (
    <svg
      viewBox="0 0 300 300"
      className={`fraction-svg ${interactive ? 'interactive' : ''}`}
      role="img"
      aria-label={label}
      onPointerDown={startPointer}
      onPointerMove={movePointer}
      onPointerUp={endPointer}
      onPointerCancel={endPointer}
    >
      <title>{label}</title>
      {Array.from({ length: denominator }, (_, index) => {
        const selected = index < numerator
        const common = {
          fill: selected ? '#f07859' : '#e5f1eb',
          stroke: '#ffffff',
          strokeWidth: 3,
          'data-selected': selected,
          'data-testid': 'fraction-sector',
        }
        if (shape === 'rectangle') {
          return (
            <motion.rect
              key={index}
              {...common}
              x={25 + (250 / denominator) * index}
              y={65}
              width={250 / denominator}
              height={170}
              animate={{ fill: common.fill }}
            />
          )
        }
        if (denominator === 1)
          return (
            <motion.circle
              key={index}
              {...common}
              cx="150"
              cy="150"
              r="125"
              animate={{ fill: common.fill }}
            />
          )
        return (
          <motion.path
            key={index}
            {...common}
            d={sectorPath(index, denominator)}
            animate={{ fill: common.fill }}
          />
        )
      })}
      {showLabels && (
        <text x="150" y="291" textAnchor="middle" className="svg-caption">
          {label}
        </text>
      )}
    </svg>
  )
}

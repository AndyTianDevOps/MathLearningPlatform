import { useState } from 'react'
import katex from 'katex'
import 'katex/dist/katex.min.css'
import AddRounded from '@mui/icons-material/AddRounded'
import RemoveRounded from '@mui/icons-material/RemoveRounded'
import RestartAltRounded from '@mui/icons-material/RestartAltRounded'
import PlayArrowRounded from '@mui/icons-material/PlayArrowRounded'
import PauseRounded from '@mui/icons-material/PauseRounded'
import SkipPreviousRounded from '@mui/icons-material/SkipPreviousRounded'
import SkipNextRounded from '@mui/icons-material/SkipNextRounded'
import {
  Button,
  IconButton,
  ToggleButton,
  ToggleButtonGroup,
  Tooltip,
} from '@mui/material'
import type { FractionParameters } from '@/engines/math-logic/fractions/fraction.types'
import { validateFraction } from '@/engines/math-logic/fractions/fraction.utils'
import { SvgRenderer } from '@/engines/visualization/renderers/SvgRenderer'
import { useVisualization } from '@/engines/visualization/hooks/useVisualization'
import { DEFAULT_FRACTION } from '../data/fractions.data'

interface FractionLessonProps {
  initialParameters?: FractionParameters
}

export function FractionLesson({
  initialParameters = DEFAULT_FRACTION,
}: FractionLessonProps) {
  const [parameters, setParameters] = useState(initialParameters)
  const valid =
    validateFraction(parameters.numerator, parameters.denominator).isValid &&
    parameters.denominator <= 64
  const animation = useVisualization(valid ? parameters.numerator : 0)

  function changeNumerator(numerator: number) {
    animation.reset()
    setParameters((current) => ({
      ...current,
      numerator: Math.max(0, Math.min(current.denominator, numerator)),
    }))
  }
  function changeDenominator(denominator: number) {
    animation.reset()
    setParameters((current) => ({
      ...current,
      denominator: Math.max(1, Math.min(12, denominator)),
      numerator: Math.min(current.numerator, Math.max(1, denominator)),
    }))
  }
  function reset() {
    animation.reset()
    setParameters(initialParameters)
  }
  const displayed =
    animation.state.status === 'idle'
      ? parameters.numerator
      : Math.min(animation.state.currentStep, parameters.numerator)

  return (
    <section className="fraction-workspace" aria-label="分数探索">
      <div className="workspace-main">
        <div className="workspace-heading">
          <div>
            <span className="eyebrow">动手试一试</span>
            <h2>分一分，看一看</h2>
          </div>
          <span className="workspace-tag">互动探索</span>
        </div>
        <div className="visual-stage">
          <div className="visual-caption">
            <span>一个整体</span>
            {valid ? (
              <strong
                aria-label={`${parameters.denominator}分之${displayed}`}
                dangerouslySetInnerHTML={{
                  __html: katex.renderToString(
                    `\\frac{${displayed}}{${parameters.denominator}}`,
                    { throwOnError: false },
                  ),
                }}
              />
            ) : (
              <strong>—</strong>
            )}
          </div>
          <SvgRenderer
            parameters={{
              ...parameters,
              numerator: valid ? displayed : parameters.numerator,
            }}
            onNumeratorChange={changeNumerator}
          />
          <p>
            选中 <strong>{valid ? displayed : '—'}</strong> 份，共{' '}
            <strong>{valid ? parameters.denominator : '—'}</strong> 份
          </p>
        </div>
        <div className="animation-bar" aria-label="演示控制">
          <Tooltip title="上一步">
            <span>
              <IconButton
                aria-label="上一步"
                onClick={animation.previousStep}
                disabled={!valid}
              >
                <SkipPreviousRounded />
              </IconButton>
            </span>
          </Tooltip>
          {animation.state.status === 'playing' ? (
            <Tooltip title="暂停">
              <IconButton aria-label="暂停" onClick={animation.pause}>
                <PauseRounded />
              </IconButton>
            </Tooltip>
          ) : (
            <Tooltip title="播放">
              <span>
                <IconButton
                  aria-label="播放"
                  onClick={() => {
                    if (animation.state.status === 'completed')
                      animation.reset()
                    animation.play()
                  }}
                  disabled={!valid}
                >
                  <PlayArrowRounded />
                </IconButton>
              </span>
            </Tooltip>
          )}
          <Tooltip title="下一步">
            <span>
              <IconButton
                aria-label="下一步"
                onClick={animation.nextStep}
                disabled={!valid}
              >
                <SkipNextRounded />
              </IconButton>
            </span>
          </Tooltip>
          <span className="animation-label">
            {animation.state.status === 'playing' ? '正在演示' : '分步演示'}
          </span>
        </div>
      </div>
      <div className="workspace-controls">
        <span className="eyebrow">调整分数</span>
        <h3>自己来探索</h3>
        <p className="control-intro">改变数字，观察图形的变化。</p>
        <div className="number-control">
          <div>
            <strong>分子</strong>
            <small>选中的份数</small>
          </div>
          <div className="stepper">
            <IconButton
              aria-label="减少分子"
              disabled={!valid || parameters.numerator <= 0}
              onClick={() => changeNumerator(parameters.numerator - 1)}
            >
              <RemoveRounded />
            </IconButton>
            <output aria-label="分子">{parameters.numerator}</output>
            <IconButton
              aria-label="增加分子"
              disabled={
                !valid || parameters.numerator >= parameters.denominator
              }
              onClick={() => changeNumerator(parameters.numerator + 1)}
            >
              <AddRounded />
            </IconButton>
          </div>
        </div>
        <div className="number-control">
          <div>
            <strong>分母</strong>
            <small>平均分的份数</small>
          </div>
          <div className="stepper">
            <IconButton
              aria-label="减少分母"
              disabled={!valid || parameters.denominator <= 1}
              onClick={() => changeDenominator(parameters.denominator - 1)}
            >
              <RemoveRounded />
            </IconButton>
            <output aria-label="分母">{parameters.denominator}</output>
            <IconButton
              aria-label="增加分母"
              disabled={!valid || parameters.denominator >= 12}
              onClick={() => changeDenominator(parameters.denominator + 1)}
            >
              <AddRounded />
            </IconButton>
          </div>
        </div>
        <div className="shape-control">
          <strong>图形</strong>
          <ToggleButtonGroup
            exclusive
            size="small"
            value={parameters.shape}
            onChange={(_, shape: 'circle' | 'rectangle' | null) => {
              if (shape) setParameters((current) => ({ ...current, shape }))
            }}
            aria-label="图形"
          >
            <ToggleButton value="circle" aria-label="圆形">
              ◯
            </ToggleButton>
            <ToggleButton value="rectangle" aria-label="长方形">
              ▭
            </ToggleButton>
          </ToggleButtonGroup>
        </div>
        <Button
          fullWidth
          variant="outlined"
          startIcon={<RestartAltRounded />}
          onClick={reset}
        >
          重置
        </Button>
        <div className="explore-note">
          <span>✦</span>
          <p>把整体平均分，看看每一份有什么变化。</p>
        </div>
      </div>
    </section>
  )
}

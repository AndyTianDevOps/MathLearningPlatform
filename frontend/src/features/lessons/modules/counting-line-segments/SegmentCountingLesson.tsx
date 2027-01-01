import './lesson.css'
import PlayArrowRounded from '@mui/icons-material/PlayArrowRounded'
import PauseRounded from '@mui/icons-material/PauseRounded'
import RestartAltRounded from '@mui/icons-material/RestartAltRounded'
import SkipNextRounded from '@mui/icons-material/SkipNextRounded'
import SkipPreviousRounded from '@mui/icons-material/SkipPreviousRounded'
import { IconButton, Tooltip } from '@mui/material'
import { useVisualization } from '@/engines/visualization/hooks/useVisualization'
import type { SegmentFigure, SegmentPoint } from '../../types/lesson.types'

interface Segment {
  start: SegmentPoint
  end: SegmentPoint
  group: string
}

interface SegmentGroup {
  label: string
  points: number
  segments: Segment[]
}

function getGroups(figure: SegmentFigure): SegmentGroup[] | null {
  const points = new Map(figure.points.map((point) => [point.id, point]))
  if (
    points.size !== figure.points.length ||
    figure.strokes.some((stroke) =>
      stroke.points.length < 2 ||
      new Set(stroke.points).size !== stroke.points.length ||
      stroke.points.some((id) => !points.has(id)),
    )
  ) {
    return null
  }

  const groups: SegmentGroup[] = []
  for (const stroke of figure.strokes) {
    const segments: Segment[] = []
    for (let startIndex = 0; startIndex < stroke.points.length - 1; startIndex++) {
      for (let endIndex = startIndex + 1; endIndex < stroke.points.length; endIndex++) {
        const start = points.get(stroke.points[startIndex])
        const end = points.get(stroke.points[endIndex])
        if (!start || !end) return null
        segments.push({ start, end, group: stroke.label })
      }
    }
    groups.push({ label: stroke.label, points: stroke.points.length, segments })
  }
  return groups
}

function Figure({ figure }: { figure: SegmentFigure }) {
  const groups = getGroups(figure)
  if (!groups) {
    return <p role="alert">{figure.title}的线段配置无效。</p>
  }
  return <FigureVisualization figure={figure} groups={groups} />
}

function FigureVisualization({
  figure,
  groups,
}: {
  figure: SegmentFigure
  groups: SegmentGroup[]
}) {
  const segments = groups.flatMap((group) => group.segments)
  const animation = useVisualization(segments.length)
  const currentStep = animation.state.currentStep
  const current = segments[currentStep - 1]
  const counted = segments.slice(0, currentStep)

  return (
    <section className="segment-figure" aria-label={`${figure.title}线段计数`}>
      <div className="segment-figure-heading">
        <div>
          <span className="eyebrow">按直线分类</span>
          <h3>{figure.title}</h3>
        </div>
        <span className="segment-total">共 {segments.length} 条</span>
      </div>
      <div className="segment-stage">
        <svg
          viewBox="0 0 400 320"
          className="segment-diagram"
          role="img"
          aria-label={`${figure.title}，${current ? `当前高亮线段${current.start.id}${current.end.id}` : '尚未开始计数'}`}
        >
          {groups.map((group) => {
            const first = group.segments[0].start
            const last = group.segments[group.segments.length - 1].end
            return (
              <line
                key={group.label}
                x1={first.x} y1={first.y}
                x2={last.x} y2={last.y}
                className="segment-stroke"
              />
            )
          })}
          {current && (
            <line
              x1={current.start.x} y1={current.start.y}
              x2={current.end.x} y2={current.end.y}
              className="segment-highlight"
              data-testid={`${figure.id}-highlight`}
            />
          )}
          {figure.points.map((point) => (
            <g key={point.id}>
              <circle
                cx={point.x} cy={point.y} r="4.5"
                className={current && (point.id === current.start.id || point.id === current.end.id)
                  ? 'segment-point is-endpoint'
                  : 'segment-point'}
              />
              <text
                x={point.x + point.labelX} y={point.y + point.labelY}
                textAnchor="middle" className="segment-point-label"
              >
                {point.id}
              </text>
            </g>
          ))}
        </svg>
        <div className="segment-progress" aria-live="polite">
          {current
            ? <><strong>{current.group}：线段 {current.start.id}{current.end.id}</strong>（第 {currentStep} / {segments.length} 条）</>
            : <>点击“下一条”或播放，逐条寻找线段。</>}
        </div>
      </div>
      <div className="segment-controls">
        <Tooltip title="上一条">
          <span><IconButton aria-label={`${figure.title}上一条`} onClick={animation.previousStep} disabled={currentStep === 0}><SkipPreviousRounded /></IconButton></span>
        </Tooltip>
        {animation.state.status === 'playing' ? (
          <Tooltip title="暂停">
            <IconButton aria-label={`${figure.title}暂停`} onClick={animation.pause}><PauseRounded /></IconButton>
          </Tooltip>
        ) : (
          <Tooltip title="播放">
            <IconButton aria-label={`${figure.title}播放`} onClick={() => {
              if (currentStep === segments.length) animation.reset()
              animation.play()
            }}><PlayArrowRounded /></IconButton>
          </Tooltip>
        )}
        <Tooltip title="下一条">
          <span><IconButton aria-label={`${figure.title}下一条`} onClick={animation.nextStep} disabled={currentStep === segments.length}><SkipNextRounded /></IconButton></span>
        </Tooltip>
        <Tooltip title="重新开始">
          <IconButton aria-label={`${figure.title}重新开始`} onClick={animation.reset}><RestartAltRounded /></IconButton>
        </Tooltip>
      </div>
      <div className="segment-reasoning">
        <h4>这样数，不重不漏</h4>
        <p>在同一条直线上，任意两个标记点都能组成一条线段。长线段也要算，拐弯的折线不算。</p>
        <ul>
          {groups.map((group) => (
            <li key={group.label}>
              <span>{group.label}（{group.points} 个点）</span>
              <strong>
                {Array.from({ length: group.points - 1 }, (_, index) => group.points - 1 - index).join(' + ')}
                {' = '}{group.segments.length} 条
              </strong>
            </li>
          ))}
        </ul>
        <p className="segment-sum">
          合计：{groups.map((group) => group.segments.length).join(' + ')} = {segments.length} 条
        </p>
        <p className="segment-counted" aria-live="polite">
          已数 {currentStep} 条{counted.length > 0 && `：${counted.map((segment) => `${segment.start.id}${segment.end.id}`).join('、')}`}
        </p>
      </div>
    </section>
  )
}

export function SegmentCountingLesson({ parameters }: { parameters: { figures: SegmentFigure[] } }) {
  return (
    <div className="segment-lesson">
      {parameters.figures.map((figure) => <Figure key={figure.id} figure={figure} />)}
    </div>
  )
}

import { useEffect, useRef, useState } from 'react'
import PlayArrowRounded from '@mui/icons-material/PlayArrowRounded'
import PauseRounded from '@mui/icons-material/PauseRounded'
import RestartAltRounded from '@mui/icons-material/RestartAltRounded'
import { IconButton, Tooltip } from '@mui/material'

const MEETING_MINUTES = 14
const MOTHER_SPEED = 63
const DAUGHTER_SPEED = 49
const TRACK_LENGTH = (MOTHER_SPEED + DAUGHTER_SPEED) * MEETING_MINUTES
const CENTER_X = 190
const CENTER_Y = 132
const TRACK_RADIUS = 88

function getPosition(speed: number, time: number, direction: 1 | -1) {
  const angle =
    (-Math.PI / 2) +
    direction * (speed * time * 2 * Math.PI) / TRACK_LENGTH
  return {
    x: CENTER_X + TRACK_RADIUS * Math.cos(angle),
    y: CENTER_Y + TRACK_RADIUS * Math.sin(angle),
  }
}

export function CircularMeetingLesson() {
  const [time, setTime] = useState(0)
  const [isPlaying, setIsPlaying] = useState(false)
  const timeRef = useRef(0)
  const mother = getPosition(MOTHER_SPEED, time, 1)
  const daughter = getPosition(DAUGHTER_SPEED, time, -1)
  const hasMet = time >= MEETING_MINUTES
  const markersOverlap = time === 0 || hasMet
  const motherMarker = {
    ...mother,
    x: mother.x - (markersOverlap ? 8 : 0),
  }
  const daughterMarker = {
    ...daughter,
    x: daughter.x + (markersOverlap ? 8 : 0),
  }

  useEffect(() => {
    if (!isPlaying) return
    const timer = window.setInterval(() => {
      const nextTime = Math.min(MEETING_MINUTES, timeRef.current + 0.25)
      timeRef.current = nextTime
      setTime(nextTime)
      if (nextTime >= MEETING_MINUTES) setIsPlaying(false)
    }, 180)
    return () => window.clearInterval(timer)
  }, [isPlaying])

  function togglePlayback() {
    if (time >= MEETING_MINUTES) {
      timeRef.current = 0
      setTime(0)
    }
    setIsPlaying((playing) => !playing)
  }

  function reset() {
    setIsPlaying(false)
    timeRef.current = 0
    setTime(0)
  }

  return (
    <section className="circular-meeting" aria-label="环形路相遇演示">
      <div className="meeting-main">
        <div className="workspace-heading">
          <div>
            <span className="eyebrow">数字图形结合</span>
            <h2>沿着环形路，相向而行</h2>
          </div>
          <span className="workspace-tag">互动演示</span>
        </div>
        <div className="meeting-stage">
          <svg
            className="meeting-track"
            viewBox="0 0 380 250"
            role="img"
            aria-label={`环形路上，母亲每分钟走63米，女儿每分钟走49米，已经散步${time}分钟${hasMet ? '，两人相遇' : ''}`}
          >
            <defs>
              <marker
                id="mother-arrow"
                markerWidth="8"
                markerHeight="8"
                refX="5"
                refY="3"
                orient="auto"
              >
                <path d="M0,0 L0,6 L6,3 z" fill="#e47759" />
              </marker>
              <marker
                id="daughter-arrow"
                markerWidth="8"
                markerHeight="8"
                refX="5"
                refY="3"
                orient="auto"
              >
                <path d="M0,0 L0,6 L6,3 z" fill="#568bc2" />
              </marker>
            </defs>
            <circle
              cx={CENTER_X}
              cy={CENTER_Y}
              r={TRACK_RADIUS}
              className="meeting-road"
            />
            <path
              d={`M ${CENTER_X - 58} ${CENTER_Y - 66} A ${TRACK_RADIUS} ${TRACK_RADIUS} 0 0 1 ${CENTER_X + 57} ${CENTER_Y - 67}`}
              className="meeting-direction mother-direction"
              markerEnd="url(#mother-arrow)"
            />
            <path
              d={`M ${CENTER_X + 58} ${CENTER_Y - 66} A ${TRACK_RADIUS} ${TRACK_RADIUS} 0 0 0 ${CENTER_X - 57} ${CENTER_Y - 67}`}
              className="meeting-direction daughter-direction"
              markerEnd="url(#daughter-arrow)"
            />
            <circle
              cx={CENTER_X}
              cy={CENTER_Y - TRACK_RADIUS}
              r="5"
              className="meeting-start"
            />
            <text
              x={CENTER_X}
              y={CENTER_Y + 5}
              textAnchor="middle"
              className="meeting-center-label"
            >
              环形路
            </text>
            <text
              x={CENTER_X}
              y={CENTER_Y + 24}
              textAnchor="middle"
              className="meeting-center-distance"
            >
              全长待求
            </text>
            <g
              data-testid="mother-marker"
              transform={`translate(${motherMarker.x} ${motherMarker.y})`}
            >
              <circle r="15" className="meeting-person mother-person" />
              <text y="4" textAnchor="middle" className="meeting-person-label">
                妈
              </text>
            </g>
            <g
              data-testid="daughter-marker"
              transform={`translate(${daughterMarker.x} ${daughterMarker.y})`}
            >
              <circle r="15" className="meeting-person daughter-person" />
              <text y="4" textAnchor="middle" className="meeting-person-label">
                女
              </text>
            </g>
          </svg>
          <div className="meeting-legend" aria-hidden="true">
            <span><i className="mother-dot" />母亲：63米/分钟 ↻</span>
            <span><i className="daughter-dot" />女儿：49米/分钟 ↺</span>
          </div>
          <div className="meeting-clock" aria-live="polite">
            <span>散步时间</span>
            <strong>{time} 分钟</strong>
            {hasMet && <em>相遇了！</em>}
          </div>
        </div>
        <div className="meeting-controls">
          <Tooltip title={isPlaying ? '暂停' : '播放'}>
            <IconButton
              aria-label={isPlaying ? '暂停演示' : '播放演示'}
              onClick={togglePlayback}
            >
              {isPlaying ? <PauseRounded /> : <PlayArrowRounded />}
            </IconButton>
          </Tooltip>
          <input
            aria-label="散步时间"
            type="range"
            min="0"
            max={MEETING_MINUTES}
            step="0.5"
            value={time}
            onChange={(event) => {
              setIsPlaying(false)
              const nextTime = Number(event.target.value)
              timeRef.current = nextTime
              setTime(nextTime)
            }}
          />
          <span>{MEETING_MINUTES} 分钟</span>
          <Tooltip title="重新开始">
            <IconButton aria-label="重新开始" onClick={reset}>
              <RestartAltRounded />
            </IconButton>
          </Tooltip>
        </div>
        <p className="meeting-hint">
          两人从同一点出发，往相反方向走；拖动时间，看看她们什么时候相遇。
        </p>
      </div>
      <aside className="meeting-reasoning">
        <span className="eyebrow">一起算一算</span>
        <h3>相遇时，两人走过的路合起来正好是一圈。</h3>
        <div className="meeting-calculation">
          <span>每分钟合走</span>
          <strong>63 + 49 = 112 米</strong>
        </div>
        <div className="meeting-calculation">
          <span>14 分钟合走</span>
          <strong>112 × 14 = {TRACK_LENGTH} 米</strong>
        </div>
        <div className="meeting-answer">
          <span>环形路全长</span>
          <strong>{TRACK_LENGTH} 米</strong>
        </div>
        <p className="meeting-check">
          验算：母亲走 {MOTHER_SPEED * MEETING_MINUTES} 米，女儿走{' '}
          {DAUGHTER_SPEED * MEETING_MINUTES} 米，合起来正好一圈。
        </p>
      </aside>
    </section>
  )
}

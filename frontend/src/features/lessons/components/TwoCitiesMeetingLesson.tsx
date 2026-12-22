import { useEffect, useRef, useState } from 'react'
import PlayArrowRounded from '@mui/icons-material/PlayArrowRounded'
import PauseRounded from '@mui/icons-material/PauseRounded'
import RestartAltRounded from '@mui/icons-material/RestartAltRounded'
import { IconButton, Tooltip } from '@mui/material'

const JIA_SPEED = 56
const YI_SPEED = 48
const MEETING_OFFSET = 16
const MEETING_HOURS = (MEETING_OFFSET * 2) / (JIA_SPEED - YI_SPEED)
const CITY_DISTANCE = (JIA_SPEED + YI_SPEED) * MEETING_HOURS
const ROAD_START = 80
const ROAD_END = 680
const ROAD_LENGTH = ROAD_END - ROAD_START
const MIDPOINT = (ROAD_START + ROAD_END) / 2
const MEETING_POSITION = MIDPOINT - (MEETING_OFFSET / CITY_DISTANCE) * ROAD_LENGTH

function formatNumber(value: number) {
  return Number.isInteger(value) ? String(value) : value.toFixed(1)
}

export function TwoCitiesMeetingLesson() {
  const [time, setTime] = useState(0)
  const [isPlaying, setIsPlaying] = useState(false)
  const timeRef = useRef(0)
  const progress = time / MEETING_HOURS
  const hasMet = time >= MEETING_HOURS
  const visibleSteps = Math.min(3, Math.ceil(progress * 3))
  const jiaPosition = ROAD_END - progress * (ROAD_END - MEETING_POSITION)
  const yiPosition = ROAD_START + progress * (MEETING_POSITION - ROAD_START)

  useEffect(() => {
    if (!isPlaying) return
    const timer = window.setInterval(() => {
      const nextTime = Math.min(MEETING_HOURS, timeRef.current + 0.1)
      timeRef.current = nextTime
      setTime(nextTime)
      if (nextTime >= MEETING_HOURS) setIsPlaying(false)
    }, 150)
    return () => window.clearInterval(timer)
  }, [isPlaying])

  function togglePlayback() {
    if (hasMet) {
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
    <section className="city-meeting" aria-label="两车相遇问题动画演示">
      <div className="city-meeting-main">
        <div className="workspace-heading">
          <div>
            <span className="eyebrow">行程问题 · 动画演示</span>
            <h2>两车从两城相向而行</h2>
          </div>
          <span className="workspace-tag">互动演示</span>
        </div>
        <div className="city-meeting-stage">
          <svg
            className="city-meeting-road"
            viewBox="0 0 760 225"
            role="img"
            aria-label={`甲车每小时行驶${JIA_SPEED}千米，乙车每小时行驶${YI_SPEED}千米，已行驶${formatNumber(time)}小时${hasMet ? '，两车在中点偏西16千米处相遇' : ''}`}
          >
            <line
              x1={ROAD_START}
              y1="100"
              x2={ROAD_END}
              y2="100"
              className="city-road-line"
            />
            <line
              x1={jiaPosition}
              y1="83"
              x2={ROAD_END}
              y2="83"
              className="city-travel-line jia-travel-line"
            />
            <line
              x1={ROAD_START}
              y1="117"
              x2={yiPosition}
              y2="117"
              className="city-travel-line yi-travel-line"
            />
            <line
              x1={MIDPOINT}
              y1="51"
              x2={MIDPOINT}
              y2="151"
              className="city-midpoint-line"
            />
            <line
              x1={MEETING_POSITION}
              y1="45"
              x2={MEETING_POSITION}
              y2="151"
              className="city-meeting-point-line"
            />
            <circle cx={ROAD_START} cy="100" r="7" className="city-marker" />
            <circle cx={ROAD_END} cy="100" r="7" className="city-marker" />
            <text x={ROAD_START} y="32" textAnchor="middle" className="city-label">
              西城
            </text>
            <text x={ROAD_END} y="32" textAnchor="middle" className="city-label">
              东城
            </text>
            <text x={MIDPOINT} y="169" textAnchor="middle" className="city-point-label">
              中点
            </text>
            <text
              x={MEETING_POSITION}
              y="32"
              textAnchor="middle"
              className="city-meeting-label"
            >
              相遇点
            </text>
            <line
              x1={MEETING_POSITION}
              y1="190"
              x2={MIDPOINT}
              y2="190"
              className="city-offset-line"
            />
            <line
              x1={MEETING_POSITION}
              y1="184"
              x2={MEETING_POSITION}
              y2="196"
              className="city-offset-line"
            />
            <line
              x1={MIDPOINT}
              y1="184"
              x2={MIDPOINT}
              y2="196"
              className="city-offset-line"
            />
            <text
              x={(MEETING_POSITION + MIDPOINT) / 2}
              y="213"
              textAnchor="middle"
              className="city-offset-label"
            >
              16 km
            </text>
            <g
              data-testid="jia-car"
              transform={`translate(${jiaPosition} 83)`}
              className="city-car jia-car"
            >
              <rect x="-18" y="-11" width="36" height="19" rx="6" />
              <circle cx="-10" cy="10" r="4" />
              <circle cx="10" cy="10" r="4" />
              <text x="0" y="-16" textAnchor="middle">
                甲
              </text>
            </g>
            <g
              data-testid="yi-car"
              transform={`translate(${yiPosition} 117)`}
              className="city-car yi-car"
            >
              <rect x="-18" y="-11" width="36" height="19" rx="6" />
              <circle cx="-10" cy="10" r="4" />
              <circle cx="10" cy="10" r="4" />
              <text x="0" y="30" textAnchor="middle">
                乙
              </text>
            </g>
          </svg>
          <div className="city-meeting-legend" aria-hidden="true">
            <span><i className="jia-car-dot" />甲车：56 km/h ←</span>
            <span><i className="yi-car-dot" />乙车：48 km/h →</span>
          </div>
          <div className="city-meeting-clock" aria-live="polite">
            <span>行驶时间</span>
            <strong>{formatNumber(time)} 小时</strong>
            {hasMet && <em>两车相遇！</em>}
          </div>
          <div className="city-meeting-distances" aria-live="polite">
            <span>甲车已行驶 {formatNumber(JIA_SPEED * time)} km</span>
            <span>乙车已行驶 {formatNumber(YI_SPEED * time)} km</span>
          </div>
        </div>
        <div className="city-meeting-controls">
          <Tooltip title={isPlaying ? '暂停' : '播放'}>
            <IconButton
              aria-label={isPlaying ? '暂停演示' : '播放演示'}
              onClick={togglePlayback}
            >
              {isPlaying ? <PauseRounded /> : <PlayArrowRounded />}
            </IconButton>
          </Tooltip>
          <input
            aria-label="行驶时间"
            type="range"
            min="0"
            max={MEETING_HOURS}
            step="0.1"
            value={time}
            onChange={(event) => {
              setIsPlaying(false)
              const nextTime = Number(event.target.value)
              timeRef.current = nextTime
              setTime(nextTime)
            }}
          />
          <span>{formatNumber(MEETING_HOURS)} 小时</span>
          <Tooltip title="重新开始">
            <IconButton aria-label="重新开始" onClick={reset}>
              <RestartAltRounded />
            </IconButton>
          </Tooltip>
        </div>
        <p className="city-meeting-hint">
          播放动画观察两车逐渐靠近；也可以拖动进度条，查看每个时刻的行驶路程。
        </p>
      </div>
      <aside className="city-meeting-reasoning" aria-label="解题过程">
        <span className="eyebrow">解题过程</span>
        <h3>先用相遇点与中点的距离，求出两车走的路程差。</h3>
        <ol className="city-meeting-steps">
          <li className={visibleSteps >= 1 ? 'is-visible' : ''}>
            <span>路程差</span>
            <strong>16 × 2 = 32 km</strong>
            <small>相遇点在中点一侧16 km，路程差是两倍。</small>
            <div
              className="distance-difference-model"
              role="img"
              aria-label="甲车走相同半程再多16千米，乙车走相同半程再少16千米，所以路程差是16加16等于32千米"
            >
              <div className="distance-model-row">
                <b>甲</b>
                <span className="distance-model-half">相同半程</span>
                <span className="distance-model-plus">+16 km</span>
              </div>
              <div className="distance-model-row">
                <b>乙</b>
                <span className="distance-model-half">相同半程</span>
                <span className="distance-model-minus">−16 km</span>
              </div>
              <div className="distance-model-result">路程差：16 + 16 = 32 km</div>
            </div>
          </li>
          <li className={visibleSteps >= 2 ? 'is-visible' : ''}>
            <span>相遇时间</span>
            <strong>32 ÷ (56 − 48) = 4 小时</strong>
            <small>路程差 ÷ 速度差 = 相遇时间。</small>
            <div
              className="city-equation-flow"
              role="img"
              aria-label="32千米路程差除以8千米每小时速度差，得到4小时"
            >
              <span><b>32 km</b>路程差</span>
              <i>÷ 8 km/h</i>
              <span><b>4 小时</b>相遇时间</span>
            </div>
          </li>
          <li className={visibleSteps >= 3 ? 'is-visible' : ''}>
            <span>两城距离</span>
            <strong>(56 + 48) × 4 = 416 km</strong>
            <small>相遇时，两车行驶路程之和就是两城距离。</small>
            <div
              className="city-equation-flow"
              role="img"
              aria-label="甲车每小时56千米加乙车每小时48千米，合计104千米每小时，乘4小时得到416千米"
            >
              <span><b>56 + 48</b>合速度104 km/h</span>
              <i>× 4 小时</i>
              <span><b>416 km</b>两城距离</span>
            </div>
          </li>
        </ol>
        {hasMet && (
          <div className="city-meeting-answer" aria-live="polite">
            <span>答：东西两城相距</span>
            <strong>416 千米</strong>
          </div>
        )}
      </aside>
    </section>
  )
}

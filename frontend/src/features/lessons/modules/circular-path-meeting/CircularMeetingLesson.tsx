import './lesson.css'
import type { CircularMeetingParameters } from '../../types/lesson.types'
import { PlaybackControls } from '../../shared/PlaybackControls'
import { usePlayback } from '../../shared/usePlayback'

const CENTER_X = 190
const CENTER_Y = 132
const TRACK_RADIUS = 88

function getPosition(speed: number, time: number, direction: 1 | -1, trackLength: number) {
  const angle =
    (-Math.PI / 2) +
    direction * (speed * time * 2 * Math.PI) / trackLength
  return {
    x: CENTER_X + TRACK_RADIUS * Math.cos(angle),
    y: CENTER_Y + TRACK_RADIUS * Math.sin(angle),
  }
}

export function CircularMeetingLesson({ parameters }: { parameters: CircularMeetingParameters }) {
  const { firstName, firstMarker, firstSpeed, secondName, secondMarker, secondSpeed, meetingMinutes } = parameters
  const trackLength = (firstSpeed + secondSpeed) * meetingMinutes
  if (
    typeof firstName !== 'string' || !firstName.trim() ||
    typeof firstMarker !== 'string' || !firstMarker.trim() ||
    typeof secondName !== 'string' || !secondName.trim() ||
    typeof secondMarker !== 'string' || !secondMarker.trim() ||
    ![firstSpeed, secondSpeed, meetingMinutes].every((value) => Number.isSafeInteger(value) && value > 0) ||
    !Number.isSafeInteger(trackLength)
  ) {
    return <p role="alert">环形路相遇配置无效：名称不能为空，速度和相遇时间须为正整数。</p>
  }
  return <CircularMeetingVisualization key={JSON.stringify(parameters)} parameters={parameters} />
}

function CircularMeetingVisualization({ parameters }: { parameters: CircularMeetingParameters }) {
  const { firstName, firstMarker, firstSpeed, secondName, secondMarker, secondSpeed, meetingMinutes } = parameters
  const trackLength = (firstSpeed + secondSpeed) * meetingMinutes
  const playback = usePlayback(meetingMinutes, 0.25, 180)
  const { time } = playback
  const mother = getPosition(firstSpeed, time, 1, trackLength)
  const daughter = getPosition(secondSpeed, time, -1, trackLength)
  const hasMet = time >= meetingMinutes
  const markersOverlap = time === 0 || hasMet
  const motherMarker = {
    ...mother,
    x: mother.x - (markersOverlap ? 8 : 0),
  }
  const daughterMarker = {
    ...daughter,
    x: daughter.x + (markersOverlap ? 8 : 0),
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
            aria-label={`环形路上，${firstName}每分钟走${firstSpeed}米，${secondName}每分钟走${secondSpeed}米，已经散步${time}分钟${hasMet ? '，两人相遇' : ''}`}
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
                {firstMarker}
              </text>
            </g>
            <g
              data-testid="daughter-marker"
              transform={`translate(${daughterMarker.x} ${daughterMarker.y})`}
            >
              <circle r="15" className="meeting-person daughter-person" />
              <text y="4" textAnchor="middle" className="meeting-person-label">
                {secondMarker}
              </text>
            </g>
          </svg>
          <div className="meeting-legend" aria-hidden="true">
            <span><i className="mother-dot" />{firstName}：{firstSpeed}米/分钟 ↻</span>
            <span><i className="daughter-dot" />{secondName}：{secondSpeed}米/分钟 ↺</span>
          </div>
          <div className="meeting-clock" aria-live="polite">
            <span>散步时间</span>
            <strong>{time} 分钟</strong>
            {hasMet && <em>相遇了！</em>}
          </div>
        </div>
        <PlaybackControls className="meeting-controls" label="散步时间"
          duration={meetingMinutes} durationLabel={`${meetingMinutes} 分钟`}
          step={0.5} playback={playback} />
        <p className="meeting-hint">
          两人从同一点出发，往相反方向走；拖动时间，看看他们什么时候相遇。
        </p>
      </div>
      <aside className="meeting-reasoning">
        <span className="eyebrow">一起算一算</span>
        <h3>相遇时，两人走过的路合起来正好是一圈。</h3>
        <div className="meeting-calculation">
          <span>每分钟合走</span>
          <strong>{firstSpeed} + {secondSpeed} = {firstSpeed + secondSpeed} 米</strong>
        </div>
        <div className="meeting-calculation">
          <span>{meetingMinutes} 分钟合走</span>
          <strong>{firstSpeed + secondSpeed} × {meetingMinutes} = {trackLength} 米</strong>
        </div>
        <div className="meeting-answer">
          <span>环形路全长</span>
          <strong>{trackLength} 米</strong>
        </div>
        <p className="meeting-check">
          验算：{firstName}走 {firstSpeed * meetingMinutes} 米，{secondName}走{' '}
          {secondSpeed * meetingMinutes} 米，合起来正好一圈。
        </p>
      </aside>
    </section>
  )
}

import './lesson.css'
import type { TwoCitiesMeetingParameters } from '../../types/lesson.types'
import { PlaybackControls } from '../../shared/PlaybackControls'
import { usePlayback } from '../../shared/usePlayback'

const ROAD_START = 80
const ROAD_END = 680
const ROAD_LENGTH = ROAD_END - ROAD_START
const MIDPOINT = (ROAD_START + ROAD_END) / 2
function formatNumber(value: number) {
  const rounded = Number(value.toFixed(4))
  return String(rounded === 0 && value !== 0 ? Number(value.toPrecision(4)) : rounded)
}

function result(value: number, approximateInput = false) {
  const formatted = formatNumber(value)
  return `${!approximateInput && Number(formatted) === value ? '=' : '≈'} ${formatted}`
}

export function TwoCitiesMeetingLesson({ parameters }: { parameters: TwoCitiesMeetingParameters }) {
  const { jiaSpeed, yiSpeed, midpointOffset } = parameters
  const meetingHours = (midpointOffset * 2) / (jiaSpeed - yiSpeed)
  const cityDistance = (jiaSpeed + yiSpeed) * meetingHours
  if (
    ![jiaSpeed, yiSpeed, midpointOffset].every((value) => Number.isSafeInteger(value) && value > 0) ||
    jiaSpeed <= yiSpeed ||
    !Number.isFinite(meetingHours) || !Number.isFinite(cityDistance) ||
    !Number.isSafeInteger(midpointOffset * 2) || !Number.isSafeInteger(jiaSpeed + yiSpeed)
  ) {
    return <p role="alert">两城相遇配置无效：速度和中点偏移须为正整数，且甲车速度须大于乙车速度。</p>
  }
  return <TwoCitiesMeetingVisualization key={JSON.stringify(parameters)} parameters={parameters} />
}

function TwoCitiesMeetingVisualization({ parameters }: { parameters: TwoCitiesMeetingParameters }) {
  const { jiaSpeed, yiSpeed, midpointOffset } = parameters
  const meetingHours = (midpointOffset * 2) / (jiaSpeed - yiSpeed)
  const cityDistance = (jiaSpeed + yiSpeed) * meetingHours
  const meetingPosition = MIDPOINT - (midpointOffset / cityDistance) * ROAD_LENGTH
  const playback = usePlayback(meetingHours, 0.1, 150)
  const { time } = playback
  const progress = time / meetingHours
  const hasMet = time >= meetingHours
  const visibleSteps = Math.min(3, Math.ceil(progress * 3))
  const jiaPosition = ROAD_END - progress * (ROAD_END - meetingPosition)
  const yiPosition = ROAD_START + progress * (meetingPosition - ROAD_START)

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
            aria-label={`甲车每小时行驶${jiaSpeed}千米，乙车每小时行驶${yiSpeed}千米，已行驶${formatNumber(time)}小时${hasMet ? `，两车在中点偏西${midpointOffset}千米处相遇` : ''}`}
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
              x1={meetingPosition}
              y1="45"
              x2={meetingPosition}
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
              x={meetingPosition}
              y="32"
              textAnchor="middle"
              className="city-meeting-label"
            >
              相遇点
            </text>
            <line
              x1={meetingPosition}
              y1="190"
              x2={MIDPOINT}
              y2="190"
              className="city-offset-line"
            />
            <line
              x1={meetingPosition}
              y1="184"
              x2={meetingPosition}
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
              x={(meetingPosition + MIDPOINT) / 2}
              y="213"
              textAnchor="middle"
              className="city-offset-label"
            >
              {midpointOffset} km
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
            <span><i className="jia-car-dot" />甲车：{jiaSpeed} km/h ←</span>
            <span><i className="yi-car-dot" />乙车：{yiSpeed} km/h →</span>
          </div>
          <div className="city-meeting-clock" aria-live="polite">
            <span>行驶时间</span>
            <strong>{formatNumber(time)} 小时</strong>
            {hasMet && <em>两车相遇！</em>}
          </div>
          <div className="city-meeting-distances" aria-live="polite">
            <span>甲车已行驶 {formatNumber(jiaSpeed * time)} km</span>
            <span>乙车已行驶 {formatNumber(yiSpeed * time)} km</span>
          </div>
        </div>
        <PlaybackControls className="city-meeting-controls" label="行驶时间"
          duration={meetingHours} durationLabel={`${formatNumber(meetingHours)} 小时`}
          step={Number.isInteger(meetingHours * 10) ? 0.1 : 'any'} playback={playback} />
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
            <strong>{midpointOffset} × 2 = {midpointOffset * 2} km</strong>
            <small>相遇点在中点一侧{midpointOffset} km，路程差是两倍。</small>
            <div
              className="distance-difference-model"
              role="img"
              aria-label={`甲车走相同半程再多${midpointOffset}千米，乙车走相同半程再少${midpointOffset}千米，所以路程差是${midpointOffset}加${midpointOffset}等于${midpointOffset * 2}千米`}
            >
              <div className="distance-model-row">
                <b>甲</b>
                <span className="distance-model-half">相同半程</span>
                <span className="distance-model-plus">+{midpointOffset} km</span>
              </div>
              <div className="distance-model-row">
                <b>乙</b>
                <span className="distance-model-half">相同半程</span>
                <span className="distance-model-minus">−{midpointOffset} km</span>
              </div>
              <div className="distance-model-result">路程差：{midpointOffset} + {midpointOffset} = {midpointOffset * 2} km</div>
            </div>
          </li>
          <li className={visibleSteps >= 2 ? 'is-visible' : ''}>
            <span>相遇时间</span>
            <strong>{midpointOffset * 2} ÷ ({jiaSpeed} − {yiSpeed}) {result(meetingHours)} 小时</strong>
            <small>路程差 ÷ 速度差 = 相遇时间。</small>
            <div
              className="city-equation-flow"
              role="img"
              aria-label={`${midpointOffset * 2}千米路程差除以${jiaSpeed - yiSpeed}千米每小时速度差，得到${Number(formatNumber(meetingHours)) === meetingHours ? '' : '约'}${formatNumber(meetingHours)}小时`}
            >
              <span><b>{midpointOffset * 2} km</b>路程差</span>
              <i>÷ {jiaSpeed - yiSpeed} km/h</i>
              <span><b>{Number(formatNumber(meetingHours)) === meetingHours ? '' : '约'}{formatNumber(meetingHours)} 小时</b>相遇时间</span>
            </div>
          </li>
          <li className={visibleSteps >= 3 ? 'is-visible' : ''}>
            <span>两城距离</span>
            <strong>({jiaSpeed} + {yiSpeed}) × {Number(formatNumber(meetingHours)) === meetingHours ? '' : '约'}{formatNumber(meetingHours)} {result(cityDistance, Number(formatNumber(meetingHours)) !== meetingHours)} km</strong>
            <small>相遇时，两车行驶路程之和就是两城距离。</small>
            <div
              className="city-equation-flow"
              role="img"
              aria-label={`甲车每小时${jiaSpeed}千米加乙车每小时${yiSpeed}千米，合计${jiaSpeed + yiSpeed}千米每小时，乘${Number(formatNumber(meetingHours)) === meetingHours ? '' : '约'}${formatNumber(meetingHours)}小时得到${Number(formatNumber(cityDistance)) === cityDistance ? '' : '约'}${formatNumber(cityDistance)}千米`}
            >
              <span><b>{jiaSpeed} + {yiSpeed}</b>合速度{jiaSpeed + yiSpeed} km/h</span>
              <i>× {Number(formatNumber(meetingHours)) === meetingHours ? '' : '约'}{formatNumber(meetingHours)} 小时</i>
              <span><b>{Number(formatNumber(cityDistance)) === cityDistance ? '' : '约'}{formatNumber(cityDistance)} km</b>两城距离</span>
            </div>
          </li>
        </ol>
        {hasMet && (
          <div className="city-meeting-answer" aria-live="polite">
            <span>答：东西两城相距</span>
            <strong>{Number(formatNumber(cityDistance)) === cityDistance ? '' : '约'}{formatNumber(cityDistance)} 千米</strong>
          </div>
        )}
      </aside>
    </section>
  )
}

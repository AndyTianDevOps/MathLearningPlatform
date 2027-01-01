import './lesson.css'
import type { ReturnMeetingParameters } from '../../types/lesson.types'
import { PlaybackControls } from '../../shared/PlaybackControls'
import { usePlayback } from '../../shared/usePlayback'

const ROAD_START = 60
const ROAD_END = 660
const ROAD_LENGTH = ROAD_END - ROAD_START
const RIDE_DURATION = 5
const STEP_COUNT = 5
const STEP_DURATION = 3
const PLAYBACK_DURATION = RIDE_DURATION + STEP_COUNT * STEP_DURATION

function formatNumber(value: number) {
  const rounded = Number(value.toFixed(4))
  return String(rounded === 0 && value !== 0 ? Number(value.toPrecision(4)) : rounded)
}

function isRounded(value: number) {
  return Number(formatNumber(value)) !== value
}

export function ReturnMeetingLesson({ parameters }: { parameters: ReturnMeetingParameters }) {
  const { cityDistance, returnDistance, speedDifference } = parameters
  if (
    ![cityDistance, returnDistance, speedDifference].every(
      (value) => Number.isSafeInteger(value) && value > 0,
    ) ||
    returnDistance >= cityDistance ||
    !Number.isSafeInteger(cityDistance + returnDistance) ||
    !Number.isSafeInteger(returnDistance * 2)
  ) {
    return <p role="alert">折返相遇配置无效：路程和速度差须为正整数，折返距离须小于两城距离。</p>
  }

  return <ReturnMeetingVisualization key={JSON.stringify(parameters)} parameters={parameters} />
}

function ReturnMeetingVisualization({ parameters }: { parameters: ReturnMeetingParameters }) {
  const { cityDistance, returnDistance, speedDifference } = parameters
  const jiaDistance = cityDistance - returnDistance
  const yiDistance = cityDistance + returnDistance
  const distanceDifference = yiDistance - jiaDistance
  const meetingHours = distanceDifference / speedDifference
  const jiaSpeed = jiaDistance / meetingHours
  const yiSpeed = yiDistance / meetingHours
  const displayedHours = `${isRounded(meetingHours) ? '约' : ''}${formatNumber(meetingHours)}`
  const displayedJiaSpeed = `${isRounded(jiaSpeed) ? '约' : ''}${formatNumber(jiaSpeed)}`
  const meetingPosition = ROAD_START + (jiaDistance / cityDistance) * ROAD_LENGTH
  const playback = usePlayback(PLAYBACK_DURATION, 0.1, 100)
  const rideProgress = Math.min(playback.time / RIDE_DURATION, 1)
  const jiaPosition = ROAD_START + (jiaDistance * rideProgress / cityDistance) * ROAD_LENGTH
  const yiTraveled = yiDistance * rideProgress
  const yiPosition = ROAD_START + (
    (yiTraveled <= cityDistance ? yiTraveled : 2 * cityDistance - yiTraveled) / cityDistance
  ) * ROAD_LENGTH
  const reachedB = yiTraveled >= cityDistance
  const activeStep = playback.time < RIDE_DURATION - 1e-8
    ? -1
    : Math.min(STEP_COUNT - 1, Math.floor((playback.time - RIDE_DURATION + 1e-8) / STEP_DURATION))
  const stepTitles = ['甲骑行的路程', '乙骑行的路程', '乙比甲多骑的路程', '相遇时间', '甲的速度']

  return (
    <section className="return-meeting" aria-label="折返相遇解题过程">
      <div className="return-meeting-map">
        <div className="workspace-heading">
          <div>
            <span className="eyebrow">行程问题 · 动画演示</span>
            <h2>乙到达B城后折返，与甲相遇</h2>
          </div>
          <span className="workspace-tag">四年级</span>
        </div>
        <div className="return-meeting-stage">
          <svg
            className="return-meeting-road"
            viewBox="0 0 720 190"
            role="img"
            data-step={activeStep + 1}
            aria-label={`A城到B城${cityDistance}千米；${rideProgress >= 1 ? `两人相遇，甲骑行${jiaDistance}千米，乙骑行${yiDistance}千米` : reachedB ? '乙到达B城后正在折返' : '甲乙从A城出发，乙前往B城'}`}
          >
            <line x1={ROAD_START} y1="76" x2={ROAD_END} y2="76" className="return-road-line" />
            <line x1={ROAD_START} y1="76" x2={jiaPosition} y2="76" className="return-jia-route" />
            <line x1={ROAD_START} y1="130" x2={reachedB ? ROAD_END : yiPosition} y2="130" className="return-yi-outbound" />
            {reachedB && <line x1={ROAD_END} y1="130" x2={yiPosition} y2="130" className="return-yi-back" />}
            <circle cx={ROAD_START} cy="76" r="7" className="return-city-marker" />
            <circle cx={ROAD_END} cy="76" r="7" className="return-city-marker" />
            <circle cx={meetingPosition} cy="76" r="6" className="return-meeting-marker" />
            <text x={ROAD_START} y="35" textAnchor="middle" className="return-city-label">A城</text>
            <text x={ROAD_END} y="35" textAnchor="middle" className="return-city-label">B城</text>
            <text x={meetingPosition} y="35" textAnchor="middle" className="return-meeting-label">相遇点</text>
            {activeStep >= 0 && (
              <text x={(ROAD_START + meetingPosition) / 2} y="101" textAnchor="middle" className="return-distance-label">
                甲：{jiaDistance}千米
              </text>
            )}
            <text x={(meetingPosition + ROAD_END) / 2} y="101" textAnchor="middle" className="return-distance-label">
              {returnDistance}千米
            </text>
            {activeStep >= 1 && (
              <text x={(ROAD_START + ROAD_END) / 2} y="170" textAnchor="middle" className="return-distance-label">
                乙：到B城{cityDistance}千米，再返回{returnDistance}千米
              </text>
            )}
            <g data-testid="return-jia-marker" transform={`translate(${jiaPosition} 76)`} className="return-rider return-jia-rider">
              <circle r="13" />
              <text textAnchor="middle" y="4">甲</text>
            </g>
            <g data-testid="return-yi-marker" transform={`translate(${yiPosition} 130)`} className="return-rider return-yi-rider">
              <circle r="13" />
              <text textAnchor="middle" y="4">乙</text>
            </g>
          </svg>
          <div className="return-meeting-legend" aria-hidden="true">
            <span><i className="return-jia-dot" />甲：从A城骑到相遇点</span>
            <span><i className="return-yi-dot" />乙：到B城后折返</span>
          </div>
          <div className="return-meeting-phase" aria-live="polite">
            {activeStep < 0 ? (
              <>
                <strong>骑行过程</strong>
                <span>{reachedB ? '乙到达B城后折返，继续向甲靠近。' : '甲乙同时从A城出发，乙骑得更快。'}</span>
              </>
            ) : (
              <>
                <strong>第 {activeStep + 1} 步：{stepTitles[activeStep]}</strong>
                {activeStep === 0 && <span>甲从A城到相遇点：{cityDistance} − {returnDistance} = {jiaDistance} 千米</span>}
                {activeStep === 1 && <span>乙先到B城再折返：{cityDistance} + {returnDistance} = {yiDistance} 千米</span>}
                {activeStep === 2 && <span>乙比甲多骑：{yiDistance} − {jiaDistance} = {distanceDifference} 千米</span>}
                {activeStep === 3 && <span>路程差 ÷ 速度差：{distanceDifference} ÷ {speedDifference} {isRounded(meetingHours) ? '≈' : '='} {formatNumber(meetingHours)} 小时</span>}
                {activeStep === 4 && <span>甲的路程 ÷ 相遇时间：{jiaDistance} ÷ {displayedHours} {isRounded(meetingHours) || isRounded(jiaSpeed) ? '≈' : '='} {formatNumber(jiaSpeed)} 千米/小时</span>}
                {activeStep === 2 && (
                  <div className="return-distance-comparison" role="img" aria-label={`甲骑${jiaDistance}千米，乙骑${yiDistance}千米，乙多骑${distanceDifference}千米`}>
                    <div><b>甲</b><span style={{ width: `${jiaDistance / yiDistance * 100}%` }}>{jiaDistance}千米</span></div>
                    <div><b>乙</b><span style={{ width: `${jiaDistance / yiDistance * 100}%` }}>{jiaDistance}千米</span><em style={{ width: `${distanceDifference / yiDistance * 100}%` }}>多{distanceDifference}</em></div>
                  </div>
                )}
                {activeStep === 3 && (
                  <div className="return-equation-model">
                    <span><b>{distanceDifference} 千米</b>路程差</span><i>÷</i>
                    <span><b>{speedDifference} 千米/小时</b>速度差</span><i>=</i>
                    <span><b>{displayedHours} 小时</b>相遇时间</span>
                  </div>
                )}
                {activeStep === 4 && (
                  <div className="return-equation-model">
                    <span><b>{jiaDistance} 千米</b>甲的路程</span><i>÷</i>
                    <span><b>{displayedHours} 小时</b>相遇时间</span><i>{isRounded(meetingHours) || isRounded(jiaSpeed) ? '≈' : '='}</i>
                    <span><b>{displayedJiaSpeed} 千米/小时</b>甲的速度</span>
                  </div>
                )}
              </>
            )}
          </div>
        </div>
        <PlaybackControls className="return-meeting-controls" label="动画与解题进度"
          duration={PLAYBACK_DURATION} durationLabel="骑行及解题" step="any" playback={playback} />
        <p className="return-meeting-hint">播放或拖动进度条观看骑行和解题过程，也可以点击解题步骤直接查看。</p>
      </div>
      <aside className="return-meeting-reasoning" aria-label="解题思路">
        <span className="eyebrow">解题思路</span>
        <h3>两人骑行时间相同，用路程差和速度差求相遇时间。</h3>
        <ol className="return-meeting-steps">
          <li className={activeStep === 0 ? 'is-active' : ''}>
            <button type="button" onClick={() => playback.seek(RIDE_DURATION)} aria-current={activeStep === 0 ? 'step' : undefined}>
            <span>第 1 步：甲骑行的路程</span>
            <strong>{cityDistance} − {returnDistance} = {jiaDistance} 千米</strong>
            <small>相遇点距B城{ returnDistance }千米，因此甲从A城骑了两城距离减去这一段。</small>
            </button>
          </li>
          <li className={activeStep === 1 ? 'is-active' : ''}>
            <button type="button" onClick={() => playback.seek(RIDE_DURATION + STEP_DURATION)} aria-current={activeStep === 1 ? 'step' : undefined}>
            <span>第 2 步：乙骑行的路程</span>
            <strong>{cityDistance} + {returnDistance} = {yiDistance} 千米</strong>
            <small>乙先骑完A到B的路，再从B折返到相遇点。</small>
            </button>
          </li>
          <li className={activeStep === 2 ? 'is-active' : ''}>
            <button type="button" onClick={() => playback.seek(RIDE_DURATION + 2 * STEP_DURATION)} aria-current={activeStep === 2 ? 'step' : undefined}>
            <span>第 3 步：乙比甲多骑的路程</span>
            <strong>{yiDistance} − {jiaDistance} = {distanceDifference} 千米</strong>
            <small>两人同时出发、同时相遇，乙每小时多骑{speedDifference}千米，累计多骑{distanceDifference}千米。</small>
            </button>
          </li>
          <li className={activeStep === 3 ? 'is-active' : ''}>
            <button type="button" onClick={() => playback.seek(RIDE_DURATION + 3 * STEP_DURATION)} aria-current={activeStep === 3 ? 'step' : undefined}>
            <span>第 4 步：相遇时间</span>
            <strong>{distanceDifference} ÷ {speedDifference} {isRounded(meetingHours) ? '≈' : '='} {formatNumber(meetingHours)} 小时</strong>
            <small>路程差 ÷ 速度差 = 相遇时间。</small>
            </button>
          </li>
          <li className={activeStep === 4 ? 'is-active' : ''}>
            <button type="button" onClick={() => playback.seek(RIDE_DURATION + 4 * STEP_DURATION)} aria-current={activeStep === 4 ? 'step' : undefined}>
            <span>第 5 步：甲的速度</span>
            <strong>{jiaDistance} ÷ {displayedHours} {isRounded(meetingHours) || isRounded(jiaSpeed) ? '≈' : '='} {formatNumber(jiaSpeed)} 千米/小时</strong>
            <small>甲的路程 ÷ 相遇时间 = 甲的速度。</small>
            </button>
          </li>
        </ol>
        <div className="return-meeting-answer" aria-live="polite">
          <span>答：甲的速度是</span>
          <strong>{displayedJiaSpeed} 千米/小时</strong>
          <small>验算：乙的速度{isRounded(yiSpeed) ? '约' : '是'}{formatNumber(yiSpeed)}千米/小时，甲乙的速度差为{speedDifference}千米/小时。</small>
        </div>
      </aside>
    </section>
  )
}

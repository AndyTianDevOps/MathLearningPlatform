import './lesson.css'
import { PlaybackControls } from '../../shared/PlaybackControls'
import { usePlayback } from '../../shared/usePlayback'

const ORIGIN = { x: 50, y: 240 }
const RAY_LENGTH = 280
const RAY_ANGLES = [0, 8, 18, 26, 36]

const ANGLE_EXAMPLES = [
  { label: '∠1', first: 0, last: 1 },
  { label: '∠2', first: 1, last: 2 },
  { label: '∠3', first: 2, last: 3 },
  { label: '∠4', first: 3, last: 4 },
  { label: '∠1 + ∠2', first: 0, last: 2 },
  { label: '∠2 + ∠3', first: 1, last: 3 },
  { label: '∠3 + ∠4', first: 2, last: 4 },
  { label: '∠1 + ∠2 + ∠3', first: 0, last: 3 },
  { label: '∠2 + ∠3 + ∠4', first: 1, last: 4 },
  { label: '∠AOB', first: 0, last: 4 },
]
const FINAL_STEP = 14

function pointAt(angle: number, radius: number) {
  const radians = angle * Math.PI / 180
  return {
    x: ORIGIN.x + radius * Math.cos(radians),
    y: ORIGIN.y - radius * Math.sin(radians),
  }
}

export function AngleSumLesson() {
  const playback = usePlayback(FINAL_STEP, 1, 2200)
  const step = playback.time
  const currentAngle = ANGLE_EXAMPLES[step - 3]
  const groupSize = currentAngle ? currentAngle.last - currentAngle.first : 0
  const reasoningStep = step === 0 ? 0 : step <= 2 ? 1 : step <= 13 ? 2 : 3
  const activeSectors = step === 1 ? [1, 2]
    : step === 2 ? [0, 3]
      : currentAngle ? Array.from({ length: groupSize }, (_, index) => currentAngle.first + index)
        : step >= 13 ? [0, 1, 2, 3] : []
  const currentDescription = step === 0
    ? '准备开始：依次观察角之间的关系，并数出所有角。'
    : step === 1 ? '中间角：∠2 + ∠3。'
      : step === 2 ? '两侧角：∠1 + ∠4。题目已知它等于中间角。'
        : currentAngle ? `第 ${step - 2} / 10 个角：${currentAngle.label}。`
          : step === 13 ? '全部10个角的和 = 4 × ∠AOB + 2 × 中间角 = 5 × ∠AOB。'
            : '180° ÷ 5 = 36°，所以∠AOB = 36°。'

  return (
    <section className="angle-sum" aria-label="锐角AOB解题演示">
      <div className="angle-sum-main">
        <div className="workspace-heading">
          <div>
            <span className="eyebrow">观察 · 分类 · 推理</span>
            <h2>找一找锐角AOB里的角</h2>
          </div>
          <span className="workspace-tag">分步动画</span>
        </div>
        <div className="angle-sum-stage">
          <svg
            className="angle-sum-diagram"
            viewBox="0 0 380 280"
            role="img"
            aria-label={`锐角AOB由五条射线分成四个小角，从下往上依次是角1、角2、角3、角4。${currentDescription}`}
          >
            {RAY_ANGLES.slice(0, -1).map((start, index) => {
              const end = RAY_ANGLES[index + 1]
              const startPoint = pointAt(start, RAY_LENGTH)
              const endPoint = pointAt(end, RAY_LENGTH)
              const label = pointAt((start + end) / 2, 175)
              return (
                <g key={start}>
                  <path
                    className={`angle-sector angle-sector-${index + 1}${activeSectors.includes(index) ? ' is-highlighted' : ''}${activeSectors.length && !activeSectors.includes(index) ? ' is-muted' : ''}`}
                    data-testid={`angle-sector-${index + 1}`}
                    d={`M ${ORIGIN.x} ${ORIGIN.y} L ${startPoint.x} ${startPoint.y} A ${RAY_LENGTH} ${RAY_LENGTH} 0 0 0 ${endPoint.x} ${endPoint.y} Z`}
                  />
                  <text x={label.x} y={label.y + 4} textAnchor="middle" className="angle-sector-label">
                    ∠{index + 1}
                  </text>
                </g>
              )
            })}
            {RAY_ANGLES.map((angle) => {
              const end = pointAt(angle, RAY_LENGTH)
              return <line key={angle} x1={ORIGIN.x} y1={ORIGIN.y} x2={end.x} y2={end.y} className="angle-ray" />
            })}
            <circle cx={ORIGIN.x} cy={ORIGIN.y} r="4" className="angle-origin" />
            <text x="32" y="256" className="angle-point-label">O</text>
            <text x="339" y="249" className="angle-point-label">B</text>
            <text x="282" y="64" className="angle-point-label">A</text>
          </svg>
          <p>示意图：∠1、∠2、∠3、∠4 从下往上排列。</p>
          <p>图中各小角仅为满足题意的一种示例，不表示各小角的大小唯一。</p>
          <div className="angle-sum-progress" aria-live="polite">
            <strong>演示 {step} / {FINAL_STEP}</strong>
            <span>{currentDescription}</span>
          </div>
        </div>
        <PlaybackControls className="angle-sum-controls" label="角度演示进度"
          duration={FINAL_STEP} durationLabel={`${FINAL_STEP} 步`} step={1} playback={playback} />
        <div className="angle-sum-step-controls">
          <button type="button" onClick={() => playback.seek(step - 1)} disabled={step === 0}>上一步</button>
          <button type="button" onClick={() => playback.seek(step + 1)} disabled={step === FINAL_STEP}>下一步</button>
        </div>
        <p className="angle-sum-hint">播放或拖动进度条，也可以点击解题步骤直接查看。</p>
        <div className="angle-groups">
          <h3>按连续小角的个数分类，共10个角</h3>
          <div className="angle-groups-table-wrap">
            <table aria-label="所有锐角的分类">
              <thead><tr><th scope="col">包含小角</th><th scope="col">各个角</th><th scope="col">个数</th></tr></thead>
              <tbody>
                <tr className={groupSize === 1 ? 'is-active' : ''}><th scope="row">1个</th><td>∠1、∠2、∠3、∠4</td><td>4</td></tr>
                <tr className={groupSize === 2 ? 'is-active' : ''}><th scope="row">2个</th><td>∠1+∠2、∠2+∠3、∠3+∠4</td><td>3</td></tr>
                <tr className={groupSize === 3 ? 'is-active' : ''}><th scope="row">3个</th><td>∠1+∠2+∠3、∠2+∠3+∠4</td><td>2</td></tr>
                <tr className={groupSize === 4 ? 'is-active' : ''}><th scope="row">4个</th><td>∠AOB</td><td>1</td></tr>
              </tbody>
            </table>
          </div>
          <p>因为∠AOB本身是锐角，图中五条射线两两组成的10个角都是锐角，包含∠AOB。</p>
        </div>
      </div>
      <aside className="angle-sum-reasoning" aria-label="解题过程">
        <span className="eyebrow">解题过程</span>
        <h3>用中间角和大角的关系，化简所有角的和。</h3>
        <ol>
          <li className={reasoningStep === 1 ? 'is-active' : ''}>
            <button type="button" onClick={() => playback.seek(1)} aria-current={reasoningStep === 1 ? 'step' : undefined}>
            <strong>1. 观察中间角</strong>
            <span>记中间角为 ∠2 + ∠3。它等于两边的 ∠1 + ∠4，所以：</span>
            <b>中间角 = ∠AOB ÷ 2</b>
            </button>
          </li>
          <li className={reasoningStep === 2 ? 'is-active' : ''}>
            <button type="button" onClick={() => playback.seek(3)} aria-current={reasoningStep === 2 ? 'step' : undefined}>
            <strong>2. 分组计算所有角的和</strong>
            <span>4个单独的小角之和是 ∠AOB；3个相邻两角之和是 ∠AOB + 中间角；2个相邻三角之和也是 ∠AOB + 中间角；最后再加 ∠AOB 本身。</span>
            <b>总和 = 4 × ∠AOB + 2 × 中间角</b>
            </button>
          </li>
          <li className={reasoningStep === 3 ? 'is-active' : ''}>
            <button type="button" onClick={() => playback.seek(14)} aria-current={reasoningStep === 3 ? 'step' : undefined}>
            <strong>3. 求出 ∠AOB</strong>
            <span>2个中间角正好等于 ∠AOB，所以总和是5个 ∠AOB。</span>
            <b>180° ÷ 5 = 36°</b>
            </button>
          </li>
        </ol>
        <div className="angle-sum-answer"><span>答：∠AOB 的度数是</span><strong>36°</strong></div>
      </aside>
    </section>
  )
}

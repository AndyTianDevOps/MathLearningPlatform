import './lesson.css'
import { useState } from 'react'

const HOLES = Array.from({ length: 8 }, (_, index) => index + 1)
const holeX = (hole: number) => 45 + (hole - 1) * 67

export function MoleHolesLesson() {
  const [selectedHole, setSelectedHole] = useState(1)
  const laterHoles = HOLES.filter((hole) => hole > selectedHole)
  const description = laterHoles.length
    ? `洞口${selectedHole}与右侧洞口${laterHoles.join('、')}组成${laterHoles.length}条新线路。`
    : '洞口8右侧没有洞口，没有新的线路。'

  return (
    <section className="mole-holes" aria-label="鼹鼠洞口线路计数演示">
      <div className="mole-holes-main">
        <div className="workspace-heading">
          <div>
            <span className="eyebrow">观察 · 连线 · 有序计数</span>
            <h2>两个洞口之间连一条线</h2>
          </div>
          <span className="workspace-tag">数形结合</span>
        </div>
        <p className="mole-holes-assumption">
          本题约定：只看连接的两个洞口，不区分进出方向，往返算同一条线路。
          例如，1号进2号出与2号进1号出只算一条。
        </p>
        <div className="mole-holes-stage">
          <svg
            className="mole-holes-diagram"
            viewBox="0 0 560 255"
            role="img"
            aria-label={`8个洞口排成一排。${description}`}
          >
            {laterHoles.map((hole) => (
              <path
                key={hole}
                className="mole-holes-route"
                d={`M ${holeX(selectedHole)} 190 Q ${(holeX(selectedHole) + holeX(hole)) / 2} ${190 - (hole - selectedHole) * 35} ${holeX(hole)} 190`}
              />
            ))}
            <line x1="20" y1="210" x2="540" y2="210" className="mole-holes-ground" />
            {HOLES.map((hole) => (
              <g key={hole}>
                <circle
                  cx={holeX(hole)}
                  cy="190"
                  r="13"
                  className={hole === selectedHole ? 'mole-hole is-selected' : 'mole-hole'}
                />
                <text x={holeX(hole)} y="239" textAnchor="middle" className="mole-hole-label">{hole}号</text>
              </g>
            ))}
          </svg>
          <p aria-live="polite">{description}</p>
        </div>
        <div className="mole-holes-selector" role="group" aria-label="选择洞口查看新线路">
          {HOLES.map((hole) => (
            <button
              key={hole}
              type="button"
              aria-pressed={selectedHole === hole}
              onClick={() => setSelectedHole(hole)}
            >
              {hole}号洞口
            </button>
          ))}
        </div>
        <p className="mole-holes-hint">
          点击洞口，只数它与右侧洞口的连线；左侧的连线已在之前数过。
        </p>
      </div>
      <aside className="mole-holes-reasoning" aria-label="解题过程">
        <span className="eyebrow">解题过程</span>
        <h3>按从左到右的顺序计数，避免重复。</h3>
        <ol>
          <li>
            <span>试一试8个洞口</span>
            <strong>7 + 6 + 5 + 4 + 3 + 2 + 1 = 28 条</strong>
            <small>1号与右边7个洞口连线，2号只需再与右边6个洞口连线，依此类推。</small>
          </li>
          <li>
            <span>也可以用乘法验证</span>
            <strong>8 × 7 ÷ 2 = 28 条</strong>
            <small>每个洞口都与其他7个洞口相连；每条线被两端各数一次，因此除以2。</small>
          </li>
          <li>
            <span>验证洞口数</span>
            <strong>7个：21条；9个：36条</strong>
            <small>洞口越多，不同连接越多，所以28条对应8个洞口。</small>
          </li>
        </ol>
        <p className="mole-holes-answer">答：共有 <strong>8 个洞口</strong>。</p>
        <p className="mole-holes-note">若区分入口和出口，反向算不同线路，则28条不对应整数个洞口。</p>
      </aside>
    </section>
  )
}

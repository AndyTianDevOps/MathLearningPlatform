import './lesson.css'
export function RectanglePerimeterLesson() {
  return (
    <section className="rectangle-perimeter" aria-label="长方形面积与周长演示">
      <div className="rectangle-perimeter-main">
        <div className="workspace-heading">
          <div>
            <span className="eyebrow">观察 · 分割 · 推理</span>
            <h2>把增加的面积分一分</h2>
          </div>
          <span className="workspace-tag">数形结合</span>
        </div>
        <div className="rectangle-perimeter-stage">
          <svg
            className="rectangle-perimeter-diagram"
            viewBox="0 0 460 330"
            role="img"
            aria-label="原长方形的长和宽各增加7厘米，增加的面积分成两个长条和一个边长为7厘米的小正方形。两个长条的面积分别是原来的长乘7和原来的宽乘7，小正方形的面积是49平方厘米。"
          >
            <rect x="70" y="50" width="240" height="140" className="rectangle-original" />
            <rect x="310" y="50" width="70" height="140" className="rectangle-strip" />
            <rect x="70" y="190" width="240" height="70" className="rectangle-strip" />
            <rect x="310" y="190" width="70" height="70" className="rectangle-square" />
            <text x="190" y="120" textAnchor="middle" className="rectangle-region-label">原长方形</text>
            <text x="345" y="120" textAnchor="middle" className="rectangle-region-label">宽 × 7</text>
            <text x="190" y="230" textAnchor="middle" className="rectangle-region-label">长 × 7</text>
            <text x="345" y="220" textAnchor="middle" className="rectangle-region-label">7 × 7</text>
            <text x="345" y="240" textAnchor="middle" className="rectangle-region-label">= 49</text>
            <text x="190" y="32" textAnchor="middle" className="rectangle-side-label">原来的长</text>
            <text x="345" y="32" textAnchor="middle" className="rectangle-side-label">7 cm</text>
            <text x="43" y="120" textAnchor="middle" className="rectangle-side-label" transform="rotate(-90 43 120)">原来的宽</text>
            <text x="43" y="230" textAnchor="middle" className="rectangle-side-label" transform="rotate(-90 43 230)">7 cm</text>
          </svg>
          <p>着色部分共增加 161 cm²。示意图不按比例绘制，原来的长和宽不必分别求出。</p>
        </div>
        <div className="rectangle-perimeter-equation">
          <strong>增加的面积 = 长 × 7 + 宽 × 7 + 7 × 7</strong>
          <span>两个长条合起来：长 × 7 + 宽 × 7 =（长 + 宽）× 7</span>
        </div>
      </div>
      <aside className="rectangle-perimeter-reasoning" aria-label="解题过程">
        <span className="eyebrow">解题过程</span>
        <h3>先去掉小正方形，再求长与宽的和。</h3>
        <ol>
          <li>
            <span>右下角小正方形的面积</span>
            <strong>7 × 7 = 49 平方厘米</strong>
          </li>
          <li>
            <span>两个长条的面积之和</span>
            <strong>161 − 49 = 112 平方厘米</strong>
          </li>
          <li>
            <span>原来的长与宽的和</span>
            <strong>112 ÷ 7 = 16 厘米</strong>
            <small>两个长条都有一条边是7厘米。</small>
          </li>
          <li>
            <span>原长方形的周长</span>
            <strong>16 × 2 = 32 厘米</strong>
          </li>
        </ol>
        <p className="rectangle-perimeter-answer">答：原来长方形的周长是 <strong>32 厘米</strong>。</p>
      </aside>
    </section>
  )
}

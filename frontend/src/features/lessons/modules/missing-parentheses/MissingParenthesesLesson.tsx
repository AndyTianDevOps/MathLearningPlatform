import './lesson.css'
export function MissingParenthesesLesson() {
  return (
    <section className="missing-parentheses" aria-label="漏掉括号的数形结合演示">
      <div className="missing-parentheses-main">
        <div className="workspace-heading">
          <div>
            <span className="eyebrow">观察 · 比较 · 推理</span>
            <h2>对齐两种结果，找出少了什么</h2>
          </div>
          <span className="workspace-tag">数形结合</span>
        </div>
        <div className="missing-parentheses-diagram">
          <svg
            viewBox="0 0 520 230"
            role="img"
            aria-label="正确结果有4个▲和4个25，错误结果有1个▲和4个25。相同的部分对齐后，错误结果少了3个▲，也就是270。"
          >
            <text x="30" y="25" className="missing-parentheses-label">正确：（▲ + 25）× 4</text>
            {[0, 1, 2, 3].map((index) => (
              <g key={`correct-triangle-${index}`}>
                <rect x={30 + index * 90} y="35" width="90" height="40" className="missing-parentheses-triangle" />
                <text x={75 + index * 90} y="61" textAnchor="middle" className="missing-parentheses-block-label">▲</text>
              </g>
            ))}
            {[0, 1, 2, 3].map((index) => (
              <g key={`correct-25-${index}`}>
                <rect x={390 + index * 25} y="35" width="25" height="40" className="missing-parentheses-twenty-five" />
                <text x={402.5 + index * 25} y="60" textAnchor="middle" className="missing-parentheses-small-label">25</text>
              </g>
            ))}
            <text x="30" y="108" className="missing-parentheses-label">错误：▲ + 25 × 4</text>
            <rect x="30" y="118" width="90" height="40" className="missing-parentheses-triangle" />
            <text x="75" y="144" textAnchor="middle" className="missing-parentheses-block-label">▲</text>
            {[0, 1, 2].map((index) => (
              <rect key={`missing-${index}`} x={120 + index * 90} y="118" width="90" height="40" className="missing-parentheses-missing" />
            ))}
            {[0, 1, 2, 3].map((index) => (
              <g key={`wrong-25-${index}`}>
                <rect x={390 + index * 25} y="118" width="25" height="40" className="missing-parentheses-twenty-five" />
                <text x={402.5 + index * 25} y="143" textAnchor="middle" className="missing-parentheses-small-label">25</text>
              </g>
            ))}
            <path d="M120 169 v10 h270 v-10" className="missing-parentheses-bracket" />
            <text x="255" y="203" textAnchor="middle" className="missing-parentheses-difference">少了 3 个▲ = 270</text>
          </svg>
          <p>相同的 1 个▲和 4 个25对齐比较；虚线框表示错误结果中缺少的部分。</p>
        </div>
        <div className="missing-parentheses-comparison">
          <p><strong>正确：</strong>（▲ + 25）× 4 = 4个▲ + 4个25</p>
          <p><strong>错误：</strong>▲ + 25 × 4 = 1个▲ + 4个25</p>
        </div>
      </div>
      <aside className="missing-parentheses-reasoning" aria-label="解题过程">
        <span className="eyebrow">解题过程</span>
        <h3>相同部分抵消，剩下的就是差。</h3>
        <ol>
          <li><span>求出少了几个▲</span><strong>4 − 1 = 3（个）</strong><small>两种结果都有4个25。</small></li>
          <li><span>求▲</span><strong>270 ÷ 3 = 90</strong></li>
          <li><span>求原来的结果</span><strong>（90 + 25）× 4 = 460</strong></li>
          <li><span>验算两种结果的差</span><strong>90 + 25 × 4 = 190</strong><strong>460 − 190 = 270</strong></li>
        </ol>
        <p className="missing-parentheses-answer">答：▲是 <strong>90</strong>，原来的结果是 <strong>460</strong>。</p>
      </aside>
    </section>
  )
}

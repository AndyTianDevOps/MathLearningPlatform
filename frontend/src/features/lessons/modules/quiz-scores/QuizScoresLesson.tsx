import './lesson.css'
import type { QuizScoresParameters } from '../../types/lesson.types'

export function QuizScoresLesson({ parameters }: { parameters: QuizScoresParameters }) {
  const { totalQuestions, correctPoints, wrongPenalty, students } = parameters
  const fullScore = totalQuestions * correctPoints
  const differencePerWrong = correctPoints + wrongPenalty

  if (
    !Number.isSafeInteger(totalQuestions) || totalQuestions <= 0 ||
    !Number.isSafeInteger(correctPoints) || correctPoints <= 0 ||
    !Number.isSafeInteger(wrongPenalty) || wrongPenalty < 0 ||
    !Number.isSafeInteger(fullScore) || !Number.isSafeInteger(differencePerWrong) ||
    !Array.isArray(students) || students.length === 0 ||
    students.some(({ name, score }) =>
      typeof name !== 'string' || !name.trim() ||
      !Number.isSafeInteger(score) || !Number.isSafeInteger(fullScore - score) ||
      fullScore - score < 0 ||
      (fullScore - score) % differencePerWrong !== 0 ||
      (fullScore - score) / differencePerWrong > totalQuestions
    ) ||
    new Set(students.map(({ name }) => name)).size !== students.length
  ) {
    return <p role="alert">竞赛成绩配置无效：请检查题数、计分规则及各同学的成绩。</p>
  }

  const results = students.map(({ name, score }) => ({
    name,
    score,
    wrong: (fullScore - score) / differencePerWrong,
  }))
  const maxWrong = Math.max(1, ...results.map(({ wrong }) => wrong))
  const chartWidth = Math.max(460, 100 + students.length * 90)
  const top = 25
  const bottom = top + Math.max(180, maxWrong * 24)
  const chartHeight = bottom + 55
  const chartLeft = 52
  const columnWidth = (chartWidth - chartLeft - 20) / students.length

  return (
    <section className="quiz-scores" aria-label="竞赛错题数分析">
      <div className="quiz-scores-main">
        <div className="workspace-heading">
          <div>
            <span className="eyebrow">观察 · 计算 · 比较</span>
            <h2>每位同学错了几题？</h2>
          </div>
          <span className="workspace-tag">柱状图</span>
        </div>
        <p className="quiz-scores-intro">柱子越高，错题越多；纵轴每格表示1题。</p>
        <div className="quiz-chart-wrap">
          <svg
            className="quiz-chart"
            viewBox={`0 0 ${chartWidth} ${chartHeight}`}
            role="img"
            aria-label={`错题数柱状图：${results.map(({ name, wrong }) => `${name}${wrong}题`).join('，')}`}
          >
            {Array.from({ length: maxWrong + 1 }, (_, value) => {
              const y = bottom - value / maxWrong * (bottom - top)
              return (
                <g key={value}>
                  <line x1={chartLeft} x2={chartWidth - 10} y1={y} y2={y} className="quiz-chart-grid" />
                  <text x={chartLeft - 10} y={y + 4} textAnchor="end" className="quiz-chart-axis">
                    {value}
                  </text>
                </g>
              )
            })}
            <text x={chartLeft - 10} y="14" textAnchor="end" className="quiz-chart-axis">题</text>
            {results.map(({ name, wrong }, index) => {
              const x = chartLeft + columnWidth * (index + 0.5)
              const height = wrong / maxWrong * (bottom - top)
              return (
                <g key={name}>
                  <rect
                    x={x - 22}
                    y={bottom - height}
                    width="44"
                    height={height}
                    rx="4"
                    className="quiz-chart-bar"
                    data-testid={`quiz-bar-${name}`}
                  />
                  <text x={x} y={bottom - height - 7} textAnchor="middle" className="quiz-chart-value">
                    {wrong}题
                  </text>
                  <text x={x} y={bottom + 25} textAnchor="middle" className="quiz-chart-name">{name}</text>
                </g>
              )
            })}
          </svg>
        </div>
        <div className="quiz-table-wrap">
          <table className="quiz-table" aria-label="成绩与错题数">
            <thead>
              <tr><th scope="col">同学</th><th scope="col">成绩</th><th scope="col">计算错题数</th><th scope="col">错题数</th></tr>
            </thead>
            <tbody>
              {results.map(({ name, score, wrong }) => (
                <tr key={name}>
                  <th scope="row">{name}</th>
                  <td>{score}分</td>
                  <td>({fullScore} − {score}) ÷ {differencePerWrong}</td>
                  <td>{wrong}题</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
      <aside className="quiz-scores-reasoning" aria-label="解题思路">
        <span className="eyebrow">解题思路</span>
        <h3>先假设全部答对，再看少了多少分。</h3>
        <ol>
          <li>
            <span>全部答对的分数</span>
            <strong>{totalQuestions} × {correctPoints} = {fullScore} 分</strong>
          </li>
          <li>
            <span>答错一题比答对少得</span>
            <strong>{correctPoints} + {wrongPenalty} = {differencePerWrong} 分</strong>
            <small>答错不仅少得{correctPoints}分，还要扣{wrongPenalty}分。</small>
          </li>
          <li>
            <span>计算错题数</span>
            <strong>（满分 − 实际得分）÷ {differencePerWrong}</strong>
            <small>每个人都做完了全部题目，所以少得的分数全部来自错题。</small>
          </li>
        </ol>
      </aside>
    </section>
  )
}

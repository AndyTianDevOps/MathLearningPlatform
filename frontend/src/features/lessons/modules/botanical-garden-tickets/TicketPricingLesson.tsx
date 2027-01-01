import './lesson.css'
import type { TicketPricingParameters } from '../../types/lesson.types'

export function TicketPricingLesson({ parameters }: { parameters: TicketPricingParameters }) {
  const { students, teachers, studentPrice, adultPrice, groupMinimum, groupPrice } = parameters
  const totalPeople = students + teachers
  const individualCost = students * studentPrice + teachers * adultPrice
  if (
    ![students, teachers, studentPrice, adultPrice, groupMinimum, groupPrice].every(
      (value) => Number.isSafeInteger(value) && value >= 0,
    ) ||
    students <= 0 ||
    teachers <= 0 ||
    studentPrice <= 0 ||
    adultPrice <= 0 ||
    groupMinimum <= 0 ||
    groupPrice <= 0 ||
    !Number.isSafeInteger(totalPeople) ||
    groupMinimum > totalPeople ||
    !Number.isSafeInteger(individualCost)
  ) {
    return <p role="alert">门票价格配置无效：请检查人数、票价和团体票人数要求。</p>
  }

  const groupCounts = new Set([groupMinimum, Math.max(groupMinimum, teachers), totalPeople])
  const groupOptions = Array.from(groupCounts, (count) => {
    const teachersInGroup = Math.min(teachers, count)
    const studentsInGroup = count - teachersInGroup
    const cost =
      count * groupPrice +
      (teachers - teachersInGroup) * adultPrice +
      (students - studentsInGroup) * studentPrice
    return { count, teachersInGroup, cost }
  })
  if (groupOptions.some(({ cost }) => !Number.isSafeInteger(cost))) {
    return <p role="alert">门票价格配置无效：请检查人数、票价和团体票人数要求。</p>
  }

  const bestOption = groupOptions.reduce(
    (best, option) => option.cost < best.cost ? option : best,
    { count: 0, teachersInGroup: 0, cost: individualCost },
  )
  const { count: groupPeople, teachersInGroup: groupTeachers, cost: bestCost } = bestOption
  const groupStudents = groupPeople - groupTeachers
  const individualTeachers = teachers - groupTeachers
  const individualStudents = students - groupStudents

  return (
    <section className="ticket-pricing" aria-label="植物园门票价格比较">
      <div className="ticket-pricing-main">
        <div className="workspace-heading">
          <div>
            <span className="eyebrow">生活中的数学 · 选择方案</span>
            <h2>怎样买票最省钱？</h2>
          </div>
          <span className="workspace-tag">票价比较</span>
        </div>
        <p className="ticket-pricing-intro">
          {students}名学生、{teachers}位老师，共{totalPeople}人。团体票至少{groupMinimum}人，
          但学生票更便宜，不必所有人都买团体票。
        </p>
        <section className="ticket-prices" aria-labelledby="ticket-prices-heading">
          <h3 id="ticket-prices-heading">门票价格</h3>
          <dl className="ticket-prices-list">
            <div>
              <dt>成人票</dt>
              <dd><strong>{adultPrice}</strong> 元/人</dd>
            </div>
            <div>
              <dt>学生票</dt>
              <dd><strong>{studentPrice}</strong> 元/人</dd>
            </div>
            <div>
              <dt>团体票</dt>
              <dd><strong>{groupPrice}</strong> 元/人 <small>{groupMinimum}人及以上</small></dd>
            </div>
          </dl>
        </section>
        <div className="ticket-pricing-table-wrap">
          <table className="ticket-pricing-table" aria-label="最省钱的购票方案">
            <thead>
              <tr><th scope="col">购票人数与票种</th><th scope="col">计算</th><th scope="col">金额</th></tr>
            </thead>
            <tbody>
              {groupPeople > 0 && (
                <tr>
                  <th scope="row">团体票（{groupTeachers}位老师、{groupStudents}名学生）</th>
                  <td>{groupPeople} × {groupPrice}</td>
                  <td>{groupPeople * groupPrice}元</td>
                </tr>
              )}
              {individualStudents > 0 && (
                <tr>
                  <th scope="row">其余学生票</th>
                  <td>{individualStudents} × {studentPrice}</td>
                  <td>{individualStudents * studentPrice}元</td>
                </tr>
              )}
              {individualTeachers > 0 && (
                <tr>
                  <th scope="row">其余成人票</th>
                  <td>{individualTeachers} × {adultPrice}</td>
                  <td>{individualTeachers * adultPrice}元</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
        <div className="ticket-pricing-answer" role="status" aria-label={`最省钱的总票价：${bestCost}元`}>
          <span>最省钱的总票价</span>
          <strong>{bestCost}元</strong>
        </div>
      </div>
      <aside className="ticket-pricing-reasoning" aria-label="解题思路">
        <span className="eyebrow">解题思路</span>
        <h3>先满足团体票人数，再让团体票尽量替代贵的成人票。</h3>
        <ol>
          <li>
            <span>如果分开买票</span>
            <strong>{students} × {studentPrice} + {teachers} × {adultPrice} = {individualCost}元</strong>
          </li>
          <li>
            <span>团体票优先安排给老师</span>
            <strong>{groupTeachers}位老师 + {groupStudents}名学生 = {groupPeople}人</strong>
            <small>学生票比团体票便宜，所以只让满足人数要求所需的学生买团体票。</small>
          </li>
          <li>
            <span>合计</span>
            <strong>{bestCost}元</strong>
            <small>剩下的学生买学生票；团体票不用覆盖所有人。</small>
          </li>
        </ol>
      </aside>
    </section>
  )
}

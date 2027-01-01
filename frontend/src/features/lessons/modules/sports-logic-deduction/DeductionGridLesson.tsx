import './lesson.css'
import { Button } from '@mui/material'
import { useVisualization } from '@/engines/visualization/hooks/useVisualization'
import type { DeductionParameters } from '../../types/lesson.types'

export function DeductionGridLesson({ parameters }: { parameters: DeductionParameters }) {
  const { people, activities, clues, steps } = parameters
  const animation = useVisualization(steps.length)
  const currentStep = animation.state.currentStep
  const current = steps[currentStep - 1]
  const marks = steps.slice(0, currentStep).flatMap((step) => step.marks)

  function getStatus(person: string, activity: string) {
    return marks.findLast((mark) => mark.person === person && mark.activity === activity)?.status
  }

  return (
    <section className="deduction-workspace" aria-label="运动项目推理演示">
      <div className="deduction-main">
        <div className="workspace-heading">
          <div>
            <span className="eyebrow">观察 · 排除 · 推理</span>
            <h2>谁在做什么运动？</h2>
          </div>
          <span className="workspace-tag">分步演示</span>
        </div>
        <p className="deduction-intro">
          三个人各做一种不同的运动。点击“下一步”，把线索逐一填入表格。
        </p>
        <div className="deduction-table-wrap">
          <table className="deduction-table" aria-label="人物和运动项目排除表">
            <thead>
              <tr>
                <th scope="col">人物</th>
                {activities.map((activity) => <th scope="col" key={activity}>{activity}</th>)}
              </tr>
            </thead>
            <tbody>
              {people.map((person) => (
                <tr key={person}>
                  <th scope="row">{person}</th>
                  {activities.map((activity) => {
                    const status = getStatus(person, activity)
                    const label = status === 'confirmed' ? '确定' : status === 'excluded' ? '排除' : '待推理'
                    return (
                      <td key={activity} aria-label={`${person}，${activity}：${label}`}>
                        <span className={`deduction-mark ${status ?? 'unknown'}`} aria-hidden="true">
                          {status === 'confirmed' ? '✓' : status === 'excluded' ? '×' : '？'}
                        </span>
                        <span className="deduction-cell-label" aria-hidden="true">{label}</span>
                      </td>
                    )
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="deduction-legend">
          <span><b className="deduction-mark confirmed">✓</b> 确定</span>
          <span><b className="deduction-mark excluded">×</b> 排除</span>
          <span><b className="deduction-mark unknown">？</b> 待推理</span>
        </div>
        <div className="deduction-current" aria-live="polite">
          {current ? (
            <>
              <span>第 {currentStep} / {steps.length} 步</span>
              <h3>{current.title}</h3>
              <p>{current.explanation}</p>
              {current.ageOrder && (
                <div className="deduction-age">
                  <span>年龄从大到小</span>
                  <strong>{current.ageOrder}</strong>
                </div>
              )}
            </>
          ) : (
            <>
              <span>准备开始</span>
              <h3>先读题，再寻找线索</h3>
              <p>从右侧线索出发，看看哪些人不可能做某项运动。</p>
            </>
          )}
        </div>
        <div className="deduction-controls">
          <Button variant="outlined" onClick={animation.previousStep} disabled={currentStep === 0}>上一步</Button>
          <Button variant="contained" onClick={animation.nextStep} disabled={currentStep === steps.length}>下一步</Button>
          <Button onClick={animation.reset}>重新开始</Button>
        </div>
      </div>
      <aside className="deduction-sidebar" aria-label="题目线索与推理步骤">
        <span className="eyebrow">题目线索</span>
        <ol className="deduction-clues">
          {clues.map((clue) => <li key={clue}>{clue}</li>)}
        </ol>
        <h3>推理路线</h3>
        <ol className="deduction-steps">
          {steps.map((step, index) => (
            <li
              key={step.title}
              className={index < currentStep ? 'is-complete' : ''}
              aria-current={index === currentStep - 1 ? 'step' : undefined}
            >
              <span>{index + 1}</span>{step.title}
            </li>
          ))}
        </ol>
        {currentStep === steps.length && (
          <div className="deduction-answer" aria-live="polite">
            <span>最终答案</span>
            {people.map((person) => (
              <strong key={person}>
                {person}：{activities.find((activity) => getStatus(person, activity) === 'confirmed')}
              </strong>
            ))}
          </div>
        )}
      </aside>
    </section>
  )
}

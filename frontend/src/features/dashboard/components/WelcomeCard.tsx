import { Link } from 'react-router-dom'
import ArrowForwardRounded from '@mui/icons-material/ArrowForwardRounded'

export function WelcomeCard() {
  return (
    <section className="welcome-band">
      <div>
        <span className="eyebrow">你好，小小探索家 ✦</span>
        <h1>今天，发现数学的乐趣！</h1>
        <p>从一个好奇的问题开始，动手探索数学世界。</p>
        <Link className="primary-link" to="/lessons/fraction-introduction">
          开始探索 <ArrowForwardRounded fontSize="small" />
        </Link>
      </div>
      <div className="welcome-art" aria-hidden="true">
        <span className="art-plus">＋</span>
        <span className="art-circle">
          <i></i>
        </span>
        <span className="art-triangle">△</span>
        <span className="art-dots">✳</span>
      </div>
    </section>
  )
}

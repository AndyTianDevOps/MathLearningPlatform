import type { LessonCatalogEntry } from './lessonModule'
import { metadata as missingParentheses } from './modules/missing-parentheses/metadata'
import { metadata as fractionIntroduction } from './modules/fraction-introduction/metadata'
import { metadata as moleHoleRoutes } from './modules/mole-hole-routes/metadata'
import { metadata as circularPathMeeting } from './modules/circular-path-meeting/metadata'
import { metadata as returnMeetingSpeed } from './modules/return-meeting-speed/metadata'
import { metadata as quizScores } from './modules/quiz-scores/metadata'
import { metadata as botanicalGardenTickets } from './modules/botanical-garden-tickets/metadata'
import { metadata as twoCitiesMeeting } from './modules/two-cities-meeting/metadata'
import { metadata as rectangleAreaPerimeter } from './modules/rectangle-area-perimeter/metadata'
import { metadata as acuteAngleSum } from './modules/acute-angle-sum/metadata'
import { metadata as countingLineSegments } from './modules/counting-line-segments/metadata'
import { metadata as sportsLogicDeduction } from './modules/sports-logic-deduction/metadata'

export const lessonCatalog: LessonCatalogEntry[] = [
  { ...missingParentheses, load: () => import('./modules/missing-parentheses/lesson') },
  { ...fractionIntroduction, load: () => import('./modules/fraction-introduction/lesson') },
  { ...moleHoleRoutes, load: () => import('./modules/mole-hole-routes/lesson') },
  { ...circularPathMeeting, load: () => import('./modules/circular-path-meeting/lesson') },
  { ...returnMeetingSpeed, load: () => import('./modules/return-meeting-speed/lesson') },
  { ...quizScores, load: () => import('./modules/quiz-scores/lesson') },
  { ...botanicalGardenTickets, load: () => import('./modules/botanical-garden-tickets/lesson') },
  { ...twoCitiesMeeting, load: () => import('./modules/two-cities-meeting/lesson') },
  { ...rectangleAreaPerimeter, load: () => import('./modules/rectangle-area-perimeter/lesson') },
  { ...acuteAngleSum, load: () => import('./modules/acute-angle-sum/lesson') },
  { ...countingLineSegments, load: () => import('./modules/counting-line-segments/lesson') },
  { ...sportsLogicDeduction, load: () => import('./modules/sports-logic-deduction/lesson') },
]

if (new Set(lessonCatalog.map((entry) => entry.id)).size !== lessonCatalog.length) {
  throw new Error('课程目录中存在重复的课程 ID。')
}

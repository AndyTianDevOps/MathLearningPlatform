import type { FractionParameters } from '@/engines/math-logic/fractions/fraction.types'

export interface CircularMeetingParameters {
  firstName: string
  firstMarker: string
  firstSpeed: number
  secondName: string
  secondMarker: string
  secondSpeed: number
  meetingMinutes: number
}

export interface TwoCitiesMeetingParameters {
  jiaSpeed: number
  yiSpeed: number
  midpointOffset: number
}

export interface ReturnMeetingParameters {
  cityDistance: number
  returnDistance: number
  speedDifference: number
}

export interface QuizScoresParameters {
  totalQuestions: number
  correctPoints: number
  wrongPenalty: number
  students: { name: string; score: number }[]
}

export interface TicketPricingParameters {
  students: number
  teachers: number
  studentPrice: number
  adultPrice: number
  groupMinimum: number
  groupPrice: number
}

export interface SegmentPoint {
  id: string
  x: number
  y: number
  labelX: number
  labelY: number
}

export interface SegmentFigure {
  id: string
  title: string
  points: SegmentPoint[]
  strokes: { label: string; points: string[] }[]
}

export interface DeductionParameters {
  people: string[]
  activities: string[]
  clues: string[]
  steps: {
    title: string
    explanation: string
    ageOrder?: string
    marks: {
      person: string
      activity: string
      status: 'excluded' | 'confirmed'
    }[]
  }[]
}

type LessonVisualization =
  | { id: string; type: 'fraction'; parameters: FractionParameters }
  | { id: string; type: 'circular-meeting'; parameters: CircularMeetingParameters }
  | { id: string; type: 'two-cities-meeting'; parameters: TwoCitiesMeetingParameters }
  | { id: string; type: 'return-meeting'; parameters: ReturnMeetingParameters }
  | { id: string; type: 'quiz-scores'; parameters: QuizScoresParameters }
  | { id: string; type: 'ticket-pricing'; parameters: TicketPricingParameters }
  | { id: string; type: 'missing-parentheses'; parameters: Record<string, never> }
  | { id: string; type: 'angle-sum-puzzle'; parameters: Record<string, never> }
  | { id: string; type: 'rectangle-perimeter'; parameters: Record<string, never> }
  | { id: string; type: 'mole-holes'; parameters: Record<string, never> }
  | { id: string; type: 'segment-counting'; parameters: { figures: SegmentFigure[] } }
  | { id: string; type: 'deduction-grid'; parameters: DeductionParameters }

export interface Lesson {
  id: string
  title: string
  grade: number
  subject: string
  description: string
  learningObjectives: string[]
  problem?: string
  explanationTitle: string
  explanation: string
  visualization: LessonVisualization
}

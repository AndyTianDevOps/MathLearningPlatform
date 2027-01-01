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

export interface LessonSummary {
  id: string
  title: string
  grade: number
  subject: string
  description: string
}

export interface Lesson<TParameters = unknown> extends LessonSummary {
  learningObjectives: string[]
  problem?: string
  explanationTitle: string
  explanation: string
  visualization: { id: string; type: string; parameters: TParameters }
}

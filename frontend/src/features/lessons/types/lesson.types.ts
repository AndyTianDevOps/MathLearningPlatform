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

type LessonVisualization =
  | { id: string; type: 'fraction'; parameters: FractionParameters }
  | { id: string; type: 'circular-meeting'; parameters: CircularMeetingParameters }
  | { id: string; type: 'two-cities-meeting'; parameters: TwoCitiesMeetingParameters }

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

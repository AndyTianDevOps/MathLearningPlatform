import { create } from 'zustand'

interface LearningState {
  selectedGrade: number
  selectedSubject: string | null
  setSelectedGrade: (grade: number) => void
  setSelectedSubject: (subject: string) => void
}

export const useLearningStore = create<LearningState>((set) => ({
  selectedGrade: 3,
  selectedSubject: null,
  setSelectedGrade: (grade) => set({ selectedGrade: grade }),
  setSelectedSubject: (subject) => set({ selectedSubject: subject }),
}))

import { create } from 'zustand'
import type { LearningPath } from '../types/learning'
import { learningPaths } from '../data/learningPaths'

interface LearningState {
  paths: LearningPath[]
  updateProgress: (id: string, progress: number) => void
}

export const useLearningStore = create<LearningState>((set) => ({
  paths: learningPaths,
  updateProgress: (id, progress) => set((s) => ({ paths: s.paths.map((p) => (p.id === id ? { ...p, progress } : p)) })),
}))

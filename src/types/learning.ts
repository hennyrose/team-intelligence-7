export interface LearningModule {
  id: string
  title: string
  duration: string
  status: 'completed' | 'current' | 'upcoming'
  category: string
}

export interface LearningPath {
  id: string
  role: string
  progress: number
  modules: LearningModule[]
  icon: string
}

export interface NextModule {
  title: string
  estimatedTime: string
  category: string
}

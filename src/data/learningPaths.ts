import type { LearningPath } from '../types/learning'

export const learningPaths: LearningPath[] = [
  {
    id: 'frontend',
    role: 'Frontend Developer',
    progress: 67,
    icon: '🧩',
    modules: [
      { id: 'm1', title: 'React fundamentals', duration: '30 minutes', status: 'completed', category: 'React' },
      { id: 'm2', title: 'State management with Zustand', duration: '25 minutes', status: 'current', category: 'State' },
      { id: 'm3', title: 'Performance optimization', duration: '30 minutes', status: 'upcoming', category: 'Performance' }
    ]
  },
  {
    id: 'pm',
    role: 'Product Manager',
    progress: 34,
    icon: '📈',
    modules: [
      { id: 'm1', title: 'User research basics', duration: '30 minutes', status: 'completed', category: 'Research' },
      { id: 'm2', title: 'Prioritization frameworks', duration: '25 minutes', status: 'current', category: 'Strategy' },
      { id: 'm3', title: 'Roadmapping', duration: '30 minutes', status: 'upcoming', category: 'Planning' }
    ]
  }
]

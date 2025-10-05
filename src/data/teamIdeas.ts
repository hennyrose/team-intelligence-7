import type { TeamIdea } from '../types/memory'

export const initialTeamIdeas: TeamIdea[] = [
  {
    id: 1,
    content: 'Implement dark mode for accessibility',
    relevanceScore: 89,
    status: 'worth-developing',
    createdDate: new Date().toISOString().split('T')[0],
    tags: ['ux', 'accessibility'],
    author: 'Alex'
  },
  {
    id: 2,
    content: 'Consider GraphQL for API queries',
    relevanceScore: 68,
    status: 'needs-review',
    createdDate: new Date().toISOString().split('T')[0],
    tags: ['backend', 'api'],
    author: 'Sam'
  }
]

import { create } from 'zustand'
import type { TeamIdea } from '../types/memory'
import { initialTeamIdeas } from '../data/teamIdeas'

interface MemoryState {
  ideas: TeamIdea[]
  addIdea: (content: string, tags: string[]) => void
  updateIdea: (id: number, updates: Partial<TeamIdea>) => void
  removeIdea: (id: number) => void
}

export const useMemoryStore = create<MemoryState>((set) => ({
  ideas: initialTeamIdeas,
  addIdea: (content, tags) => {
    const newIdea: TeamIdea = {
      id: Date.now(),
      content,
      relevanceScore: Math.floor(Math.random() * 40) + 60,
      status: Math.random() > 0.3 ? 'worth-developing' : 'needs-review',
      createdDate: new Date().toISOString().split('T')[0],
      tags: tags.length > 0 ? tags : ['general'],
      author: 'Current User',
    }
    set((s) => ({ ideas: [newIdea, ...s.ideas] }))
  },
  updateIdea: (id, updates) => set((s) => ({ ideas: s.ideas.map((i) => (i.id === id ? { ...i, ...updates } : i)) })),
  removeIdea: (id) => set((s) => ({ ideas: s.ideas.filter((i) => i.id !== id) })),
}))

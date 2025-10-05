import { create } from 'zustand'
import type { KnowledgeQuery } from '../types/knowledge'
import { sampleQueries } from '../data/sampleQueries'

interface KnowledgeState {
  queries: KnowledgeQuery[]
  addQuery: (q: KnowledgeQuery) => void
  clear: () => void
}

export const useKnowledgeStore = create<KnowledgeState>((set) => ({
  queries: sampleQueries,
  addQuery: (q) => set((s) => ({ queries: [q, ...s.queries] })),
  clear: () => set({ queries: [] }),
}))

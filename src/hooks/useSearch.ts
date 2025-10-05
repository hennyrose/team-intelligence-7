import { useCallback, useState } from 'react'
import type { SearchResult } from '../types/knowledge'
import { sampleQueries } from '../data/sampleQueries'

export function useSearch() {
  const [isSearching, setIsSearching] = useState(false)
  const [results, setResults] = useState<SearchResult | null>(null)

  const performSearch = useCallback(async (query: string) => {
    setIsSearching(true)
    await new Promise((r) => setTimeout(r, 1000))

    const sampleQuery = sampleQueries.find(
      (q) =>
        (query.toLowerCase().includes('pricing') && q.question.toLowerCase().includes('pricing')) ||
        (query.toLowerCase().includes('privacy') && q.question.toLowerCase().includes('privacy'))
    )

    if (sampleQuery) {
      setResults({
        query,
        results: [sampleQuery],
        processingTime: Math.random() * 2000 + 500,
        suggestions: [],
      })
    } else {
      setResults({
        query,
        results: [],
        suggestions: [
          'Try asking about pricing strategies',
          'Check our privacy compliance documentation',
          'Search for team development processes',
        ],
      })
    }

    setIsSearching(false)
  }, [])

  return {
    performSearch,
    isSearching,
    results,
    clearResults: () => setResults(null),
  }
}

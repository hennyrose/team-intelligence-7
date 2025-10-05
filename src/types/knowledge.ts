export interface Citation {
  title: string
  source: 'Notion' | 'Slack' | 'Manual'
  url: string
  snippet: string
}

export interface KnowledgeQuery {
  id: string
  question: string
  confidence: number
  answer: string
  citations: Citation[]
}

export interface SearchResult {
  query: string
  results: KnowledgeQuery[]
  processingTime?: number
  suggestions?: string[]
}

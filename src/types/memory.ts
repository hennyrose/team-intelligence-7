export interface TeamIdea {
  id: number
  content: string
  relevanceScore: number
  status: 'worth-developing' | 'needs-review' | 'lost-relevance' | 'implemented'
  createdDate: string
  tags: string[]
  author?: string
}

export interface IdeaFormData {
  content: string
  tags: string
}

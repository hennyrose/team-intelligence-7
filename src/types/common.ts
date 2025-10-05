export interface Notification {
  id: string
  message: string
  type: 'info' | 'success' | 'error' | 'warning'
  timestamp: Date
}

export interface DashboardMetrics {
  knowledgeHealth: number
  queriesToday: number
  learningProgress: number
  ideasCaptured: number
}

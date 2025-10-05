export interface Integration {
  name: string
  status: 'connected' | 'pending' | 'available'
  lastSync?: string
  stats?: { documents?: number; frequency?: string }
}

export const integrations: Integration[] = [
  { name: 'Notion', status: 'connected', lastSync: '10m ago', stats: { documents: 247, frequency: 'hourly' } },
  { name: 'Slack', status: 'pending' },
  { name: 'Google Calendar', status: 'available' },
]

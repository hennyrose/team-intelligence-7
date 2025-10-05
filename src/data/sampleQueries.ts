import type { KnowledgeQuery } from '../types/knowledge'

export const sampleQueries: KnowledgeQuery[] = [
  {
    id: 'q1',
    question: "What's our pricing strategy?",
    confidence: 92,
    answer: 'We use value-based pricing with tiered plans aligned to customer segments.',
    citations: [
      {
        title: 'Pricing Strategy Overview',
        source: 'Notion',
        url: 'https://notion.so/pricing-strategy',
        snippet: 'Tiered plans: Starter, Growth, Enterprise with feature gating.'
      }
    ]
  },
  {
    id: 'q2',
    question: 'How do we handle privacy compliance?',
    confidence: 87,
    answer: 'We follow GDPR and SOC2 practices, with DPA templates and data retention policies.',
    citations: [
      {
        title: 'Privacy Compliance Playbook',
        source: 'Notion',
        url: 'https://notion.so/privacy-compliance',
        snippet: 'Data processing agreements and vendor risk assessments.'
      }
    ]
  }
]

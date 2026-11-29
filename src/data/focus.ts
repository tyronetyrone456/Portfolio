import type { FocusArea } from '@/types'

/**
 * Engineering focus areas. Each one restates work that already appears in the projects,
 * skills, and interests data; nothing here claims a proficiency level.
 */
export const focusAreas: FocusArea[] = [
  {
    id: 'mobile',
    title: 'Mobile architecture',
    summary: 'Cross-platform clients where one codebase ships as a web app and a mobile app.',
    items: ['React Native', 'Expo', 'TypeScript', 'NativeWind'],
  },
  {
    id: 'backend',
    title: 'RESTful backend systems',
    summary: 'REST APIs and the server logic behind them, backed by a relational database.',
    items: ['Django', 'Django REST Framework', 'PostgreSQL', 'REST API Development', 'Database Design'],
  },
  {
    id: 'frontend',
    title: 'Interactive frontend engineering',
    summary: 'Responsive, accessible interfaces built with modern tooling.',
    items: ['React', 'JavaScript', 'HTML5', 'CSS3', 'Responsive Web Design'],
  },
]

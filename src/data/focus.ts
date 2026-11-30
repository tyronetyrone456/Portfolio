import type { FocusArea } from '@/types'

/**
 * Three engineering pillars. The descriptions are claims about the work, so keep them in step
 * with what the projects actually do. Tool lists restate the skills data and this site's own stack.
 */
export const focusAreas: FocusArea[] = [
  {
    id: 'mobile',
    title: 'Cross-platform mobile systems',
    summary:
      'Responsive, offline-resilient mobile interfaces in React Native and Expo. Predictable state, clean navigation flows, native-feeling transitions.',
    items: ['React Native', 'Expo', 'TypeScript', 'NativeWind'],
  },
  {
    id: 'backend',
    title: 'RESTful backend & data architecture',
    summary:
      'Normalized schemas, role-based permissions and conflict-free scheduling logic in Django REST Framework, on a relational database.',
    items: ['Django', 'Django REST Framework', 'PostgreSQL', 'REST API Development', 'Database Design'],
  },
  {
    id: 'frontend',
    title: 'Interactive frontend & motion craft',
    summary:
      'High-contrast, accessible web interfaces. Fluid typography, GPU-composited scroll choreography, zero visual bloat.',
    items: ['React', 'GSAP', 'Lenis', 'CSS3', 'Responsive Web Design'],
  },
]

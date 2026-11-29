import type { Project } from '@/types'

/**
 * HOW TO ADD A PROJECT
 *  1. Copy an entry and give it a unique `id`.
 *  2. Set `confirmed: true` once you have really built it. Until then it is
 *     treated as a sample and only appears in `npm run dev`.
 *  3. Add `repoUrl` / `demoUrl` only if they exist. Missing links are hidden.
 *  4. Optional screenshot: drop it in /public/projects and set `image`.
 * Set `visible: false` to hide a project without deleting it.
 */
export const projects: Project[] = [
  {
    id: 'academic-advising-scheduler',
    title: 'AdviSched: Academic Advising and Consultation Scheduling',
    summary: 'A cross-platform app for booking consultations between students and faculty advisers.',
    description:
      'AdviSched lets students schedule consultations with faculty advisers, while advisers manage their availability and appointments. It runs as a web app and a mobile app from one Expo codebase, backed by a Django REST API.',
    category: 'Academic Projects',
    stack: ['React Native', 'Expo', 'TypeScript', 'NativeWind', 'Django', 'Django REST Framework', 'PostgreSQL'],
    features: [
      'Appointment booking',
      'Faculty availability management',
      'Meetings and consultation tracking',
      'Push notifications',
      'Activity logs',
      'PDF and Excel export',
    ],
    platform: 'Web & mobile (Expo)',
    frame: 'browser',
    problem:
      'Students and faculty advisers need a straightforward way to arrange consultations. Students book time with advisers, while advisers manage their availability and appointments.',
    architecture: [
      { layer: 'Client', choice: 'React Native with Expo', note: 'One codebase runs as a web app and as a mobile app.' },
      { layer: 'Language', choice: 'TypeScript' },
      { layer: 'Styling', choice: 'NativeWind' },
      { layer: 'API', choice: 'Django REST Framework', note: 'Backs the client with a REST API.' },
      { layer: 'Server', choice: 'Django' },
      { layer: 'Database', choice: 'PostgreSQL' },
    ],
    tiers: [
      {
        name: 'Mobile client',
        role: 'React Native + Expo',
        items: ['React Native', 'Expo', 'TypeScript', 'NativeWind'],
        note: 'One codebase runs as a web app and as a mobile app.',
      },
      {
        name: 'Backend API',
        role: 'Django REST',
        items: ['Django', 'Django REST Framework', 'PostgreSQL'],
        note: 'A REST API backs the client and stores its data.',
      },
    ],
    screens: [
      { label: 'Navigation', x: 0.085, y: 0.26, zoom: 2.7 },
      { label: 'Dashboard', x: 0.36, y: 0.2, zoom: 2.2 },
      { label: 'Appointment status', x: 0.42, y: 0.64, zoom: 2.2 },
    ],
    image: '/projects/advisched.jpg',
    repoUrl: 'https://github.com/tyronetyrone456/AdviSched',
    demoUrl: 'https://advi-sched.vercel.app/',
    confirmed: true,
  },
]

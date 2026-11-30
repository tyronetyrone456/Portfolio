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
    // Written from the project's own description and screens (roles, availability, appointment
    // statuses); review the wording against the real implementation before relying on it.
    flow: [
      {
        id: 'client',
        tag: 'CLIENT',
        name: 'React Native / Expo',
        link: 'REST · JSON',
        summary: 'The interface students and advisers use: dashboard, booking, schedule, meetings and consultation history.',
        decisions: [
          'One Expo codebase serves both the web app and the mobile app.',
          'TypeScript across the client, so the shapes of appointments and statuses are checked at build time.',
          'NativeWind for styling, so web and mobile share one set of design tokens.',
        ],
        steps: [
          { actor: 'STUDENT', text: 'chooses an adviser and a time, adds a topic, and submits the request' },
          { actor: 'CLIENT', text: 'sends it to the API and shows the appointment as Pending' },
          { actor: 'CLIENT', text: 'refreshes the dashboard counts when the status changes' },
        ],
        challenge: 'Two platforms, one interface: students and advisers get the same product on a phone or in a browser without two codebases to maintain.',
      },
      {
        id: 'api',
        tag: 'API',
        name: 'Django REST & Auth',
        link: 'domain logic',
        summary: 'The Django REST API that the client talks to; it knows who is signed in and what that role may do.',
        decisions: [
          'Django REST Framework exposes the system as a REST API for both clients.',
          'Sessions are tied to a signed-in user, with student and adviser roles seeing different things.',
          'Notifications and activity logs are produced server side, next to the change that caused them.',
        ],
        steps: [
          { actor: 'CLIENT', text: 'sends a request with the signed-in user' },
          { actor: 'API', text: 'identifies the user and role, and rejects what that role may not do' },
          { actor: 'API', text: 'hands the booking to the scheduling logic and returns the stored appointment as JSON' },
        ],
        challenge: 'Two kinds of user on one API: a student and an adviser look at the same appointment, but may only do different things to it.',
      },
      {
        id: 'engine',
        tag: 'ENGINE',
        name: 'Scheduling & Conflict Engine',
        summary: 'The rules around time: adviser availability, booking requests, and the life of an appointment.',
        decisions: [
          'Advisers publish availability; students request time inside it.',
          'An appointment moves through explicit statuses: Pending, Approved, Rejected, Rescheduled, Completed, Cancelled.',
          'PostgreSQL holds appointments, availability and history as relational data.',
        ],
        steps: [
          { actor: 'ENGINE', text: 'checks the requested time against the adviser’s availability' },
          { actor: 'ENGINE', text: 'stores the appointment as Pending and records the activity' },
          { actor: 'ADVISER', text: 'approves, rejects or reschedules; the engine updates the status and notifies the student' },
        ],
        challenge: 'One slot, two people: a request has to land on time the adviser actually offered, and every status change has to leave both sides looking at the same truth.',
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

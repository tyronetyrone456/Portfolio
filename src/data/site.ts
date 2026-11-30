/**
 * Global identity and feature configuration.
 * Edit values here; leave a string empty to switch that feature off.
 */
export const site = {
  name: 'Tyrone B. Fontanilla',
  initials: 'TF',
  title: 'Mobile & full-stack systems',
  /** Positioning line shown beside the title in the hero and in link previews. */
  role: 'Software Developer & Creative Technologist',
  headline: 'Building Digital Solutions Through Code and Creativity.',
  intro:
    'I build mobile and full-stack systems: cross-platform apps with React Native and Expo, backed by Django REST APIs. I like turning real-world problems into working software, and I keep sharpening the craft.',

  /**
   * Small badge in the hero. Only change the label if it is true, e.g.
   * "Open to internships" with tone "open". Tones: neutral | open | busy.
   */
  availability: {
    label: 'Building · Always learning',
    tone: 'neutral' as 'neutral' | 'open' | 'busy',
  },

  /** Status badge in the footer. Change it whenever your availability changes. */
  status: {
    label: 'Available for roles & collaborations',
    open: true,
  },

  /** Sample (unconfirmed) projects/certificates/repos show only in `npm run dev`. */
  showSamples: import.meta.env.DEV,

  /** Put your PDF in /public and point to it here. Buttons hide if it is missing. */
  resume: {
    path: '/resume.pdf',
    downloadName: 'Tyrone-Fontanilla-Resume.pdf',
  },

  contact: {
    /** Public contact email. Leave empty until you want it shown. */
    email: 'tyronetyrone456@gmail.com',
    /**
     * Optional form backend (e.g. a Formspree URL: https://formspree.io/f/xxxx).
     * Empty = the form falls back to opening your email app via mailto.
     */
    formEndpoint: '',
  },

  github: {
    /** Your GitHub username (no URL). Empty hides profile links and the graph. */
    username: 'tyronetyrone456',
    /** Uses a third-party image service; only enabled when a username is set. */
    showContributionGraph: false,
  },
}

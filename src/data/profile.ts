/**
 * Personal facts for the About section.
 * Anything left `undefined` renders as a "To be added" placeholder.
 */
export const profile = {
  /** Path under /public. Leave empty to hide the portrait. */
  photo: '/profile.jpg',
  bio: [
    'I build systems where the API contract, the client state and the motion agree with each other. Django REST on the server, React Native and Expo on the phone, an interface that holds its frame rate. AdviSched is where I put that to work: a consultation scheduler for students and academic advisers, designed end to end.',
    "I'm based in Tayabas, Philippines, studying Information Technology at Manuel S. Enverga University Foundation. The coursework covers databases and systems analysis; the projects and certificates cover the rest. My focus is production-grade mobile and full-stack software.",
  ],
  facts: {
    degree: 'Bachelor of Science in Information Technology (BSIT)',
    /** Short form used in the About metadata. */
    education: 'BS Information Technology',
    focus: 'Mobile & full-stack systems',
    university: 'Manuel S. Enverga University Foundation' as string | undefined,
    yearLevel: undefined as string | undefined,
    location: 'Tayabas City, Quezon' as string | undefined,
    careerInterests: [
      'Cross-platform mobile',
      'REST API design',
      'Relational data modelling',
      'Interactive web',
    ],
    goals: undefined as string | undefined,
  },
}

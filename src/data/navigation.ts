import type { NavItem } from '@/types'

export const navItems: NavItem[] = [
  { id: 'home', label: 'Home' },
  { id: 'projects', label: 'Work' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Stack' },
  { id: 'certificates', label: 'Certificates' },
  { id: 'resume', label: 'Resume' },
  { id: 'contact', label: 'Contact' },
]

/** The header carries four links at most; the rest live in the menu sheet, footer, and palette. */
export const headerNav: NavItem[] = navItems.filter((item) => ['projects', 'about', 'certificates', 'contact'].includes(item.id))

/** Every section on the page, used for scroll-spy (superset of the nav). */
export const sectionIds = [
  'home',
  'projects',
  'focus',
  'about',
  'skills',
  'certificates',
  'journey',
  'interests',
  'github',
  'resume',
  'contact',
]

/** Sections that are not in the navbar highlight the closest preceding nav item. */
export function resolveNavId(sectionId: string): string {
  const navIds = new Set(headerNav.map((item) => item.id))
  const index = sectionIds.indexOf(sectionId)
  for (let i = index; i >= 0; i--) {
    if (navIds.has(sectionIds[i])) return sectionIds[i]
  }
  return headerNav[0].id
}

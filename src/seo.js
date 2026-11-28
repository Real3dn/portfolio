// Per-route metadata. Used at build time (scripts/prerender.mjs) to write
// static HTML, and at runtime (PageMeta) to keep the title right on client navigation.
export const SITE_URL = 'https://adnanalqaba.me'

export const routeMeta = {
  '/': {
    title: 'Adnan Al-Qaba | Full-Stack Web Developer & Computer Engineer',
    description:
      'Portfolio of Adnan Al-Qaba (Real3dn), Computer Engineer and Full-Stack Web Developer specializing in React, Python (Flask & Django), and database systems.',
  },
  '/projects': {
    title: 'Projects | Adnan Al-Qaba',
    description:
      'Web applications and backend projects by Adnan Al-Qaba: React, Flask, Django, Next.js and MySQL, with source code and live demos.',
  },
  '/about': {
    title: 'About | Adnan Al-Qaba',
    description:
      'Background, experience timeline and technical skills of Adnan Al-Qaba, a computer engineer and full-stack web developer based in Iraq.',
  },
  '/contact': {
    title: 'Contact | Adnan Al-Qaba',
    description:
      'Get in touch with Adnan Al-Qaba about software engineering roles, web application contracts or technical questions.',
  },
}

export const notFoundMeta = {
  title: 'Page not found | Adnan Al-Qaba',
  description: 'This page does not exist.',
}

export function getMeta(pathname) {
  const clean = pathname.length > 1 ? pathname.replace(/\/+$/, '') : pathname
  return routeMeta[clean] || notFoundMeta
}

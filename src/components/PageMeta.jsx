import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { getMeta } from '../seo'

// Keeps document.title in sync on client-side navigation.
// (The first load already has the right title from the prerendered HTML.)
export default function PageMeta() {
  const { pathname } = useLocation()

  useEffect(() => {
    document.title = getMeta(pathname).title
  }, [pathname])

  return null
}

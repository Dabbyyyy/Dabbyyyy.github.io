import { useEffect, useRef, useState } from 'react'
import { Outlet, ScrollRestoration, useLocation } from 'react-router'
import Footer from './Footer'
import Header from './Header'

/** Wraps every page: the menu, the notebook paper and the contact strip */
function Layout() {
  const location = useLocation()
  const mainRef = useRef<HTMLElement>(null)
  const lastKey = useRef(location.key)

  // Remembers which visit the menu was opened on, so moving to another page
  // closes it without any extra code
  const [menuOpenOn, setMenuOpenOn] = useState<string | null>(null)
  const menuOpen = menuOpenOn === location.key

  // After a page change, start keyboard and screen reader users on the new page
  useEffect(() => {
    if (lastKey.current === location.key) return
    lastKey.current = location.key
    mainRef.current?.focus({ preventScroll: true })
  }, [location.key])

  return (
    <>
      <Header
        key={location.key}
        open={menuOpen}
        onOpen={() => setMenuOpenOn(location.key)}
        onClose={() => setMenuOpenOn(null)}
      />
      <div className="paper" inert={menuOpen}>
        <main ref={mainRef} tabIndex={-1}>
          <Outlet />
        </main>
        <Footer />
      </div>
      <ScrollRestoration />
    </>
  )
}

export default Layout

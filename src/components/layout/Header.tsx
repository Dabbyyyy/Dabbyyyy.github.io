import { useEffect, useRef } from 'react'
import { Link, NavLink } from 'react-router'
import { resumeLink, site } from '../../data/site'
import ContactLinks from '../ContactLinks/ContactLinks'
import { MenuCircle, MenuUnderline } from '../PenMarks/PenMarks'
import styles from './Header.module.css'

type HeaderProps = {
  open: boolean
  onOpen: () => void
  onClose: () => void
}

const pages = [
  { to: '/', label: 'About me' },
  { to: '/projects', label: 'All Projects' },
]

/** The Menu tab, and the notebook page that flips in when it is clicked */
function Header({ open, onOpen, onClose }: HeaderProps) {
  const menuButton = useRef<HTMLButtonElement>(null)
  const closeButton = useRef<HTMLButtonElement>(null)

  function close() {
    onClose()
    // The Menu tab can't be focused until the menu has closed
    requestAnimationFrame(() => menuButton.current?.focus())
  }

  function goToContact() {
    onClose()
    const contact = document.getElementById('contact')
    contact?.scrollIntoView({ behavior: 'smooth' })
    // Wait until the page behind the menu can be focused again
    requestAnimationFrame(() => contact?.focus({ preventScroll: true }))
  }

  // While the menu is open: focus it, and stop the page behind from scrolling
  useEffect(() => {
    if (!open) return
    closeButton.current?.focus()
    document.documentElement.style.overflow = 'hidden'
    return () => {
      document.documentElement.style.overflow = ''
    }
  }, [open])

  return (
    <header
      onKeyDown={(event) => {
        if (event.key === 'Escape' && open) close()
      }}
    >
      <button
        ref={menuButton}
        type="button"
        className={`${styles.tab} ${styles.menuTab}`}
        aria-expanded={open}
        aria-controls="menu"
        inert={open}
        onClick={onOpen}
      >
        Menu
      </button>

      <div className={`${styles.menu} ${open ? styles.open : ''}`}>
        <div className={styles.greyOut} onClick={close} />
        <div
          id="menu"
          className={styles.sheet}
          role="dialog"
          aria-modal="true"
          aria-label="Menu"
          inert={!open}
        >
          <button
            ref={closeButton}
            type="button"
            className={`${styles.tab} ${styles.closeTab}`}
            onClick={close}
          >
            Close
          </button>
          <div className={styles.scroller}>
            <div className={`paper ${styles.page}`}>
              <Link to="/" className={styles.home} viewTransition>
                <svg
                  className={styles.avatar}
                  viewBox="-1 -1 80 89"
                  aria-hidden="true"
                >
                  <path d="M44.3 8.2C43 6.9 39.4 5.1 34.3 5.7C26.9 6.5 29.1 21.5 29.1 29.3C29.1 33 31.5 36 33.9 37.9C36.3 39.7 39.3 40.3 42.4 39.7C48.8 38.5 53.3 32.5 56.4 26.4C57.8 23.5 58.2 20.4 57.3 17.6C56.4 14.9 54 12.4 51.3 10.9C48.5 9.4 45.5 8.8 38.8 8.2" />
                  <path d="M22.4 64.7C21.8 61.7 27.8 50.7 37.2 43.1C39.7 41.2 43 40.4 45.4 41C47.9 41.6 49.7 44 51.5 47.3C53.3 50.7 55.1 54.9 58.8 57.4" />
                  <path d="M49.7 8.2C49.7 7 47.3 4.5 41.9 1.5C35.9-1.8 27.3 0.9 19.4 4.8C12.2 8.4 7.9 14.2 4.2 20.3C-0.5 28.1-0.7 37.9 0.9 46C4.2 64.4 19.9 80.4 33.3 85.9C40 88.6 47.3 84.7 53 80.7C66.1 71.8 73.4 49.5 77.6 32.5C79.3 25.9 71.6 19.1 64.6 13.1C61.3 10.6 58.3 9.4 55.2 8.8C52.2 8.2 49.2 8.2 38.8 11.8" />
                </svg>
                <span>
                  <span className={styles.hello}>Hi, I am</span>
                  <span className={styles.name}>{site.name}</span>
                </span>
              </Link>

              <nav aria-label="Main">
                <ul className={styles.items}>
                  {pages.map((page) => (
                    <li key={page.to}>
                      <NavLink
                        to={page.to}
                        end={page.to === '/'}
                        className={styles.item}
                        viewTransition
                      >
                        {({ isActive }) => (
                          <>
                            {page.label}
                            {isActive ? <MenuCircle /> : <MenuUnderline />}
                          </>
                        )}
                      </NavLink>
                    </li>
                  ))}
                  <li>
                    <a
                      href={resumeLink.href}
                      target="_blank"
                      rel="noreferrer"
                      className={styles.item}
                    >
                      Resume (PDF)
                      <MenuUnderline />
                    </a>
                  </li>
                  <li>
                    <a
                      href="#contact"
                      className={styles.item}
                      onClick={(event) => {
                        event.preventDefault()
                        goToContact()
                      }}
                    >
                      Contact
                      <MenuUnderline />
                    </a>
                  </li>
                </ul>
              </nav>

              <div className={styles.links}>
                <ContactLinks />
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>
  )
}

export default Header

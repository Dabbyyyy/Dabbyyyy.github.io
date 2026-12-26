import { contactLinks } from '../../data/site'
import styles from './ContactLinks.module.css'

/** Resume, LinkedIn and GitHub. Each opens in a new tab. */
function ContactLinks() {
  return (
    <ul className={styles.links}>
      {contactLinks.map((link) => (
        <li key={link.label}>
          <a href={link.href} target="_blank" rel="noreferrer">
            {link.label}
          </a>
        </li>
      ))}
    </ul>
  )
}

export default ContactLinks

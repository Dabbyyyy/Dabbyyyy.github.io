import ContactLinks from '../ContactLinks/ContactLinks'
import styles from './Footer.module.css'

/** The menu's Contact item jumps here */
function Footer() {
  return (
    <footer id="contact" className={styles.footer} tabIndex={-1}>
      <h2>Contact</h2>
      <div className={styles.links}>
        <ContactLinks />
      </div>
    </footer>
  )
}

export default Footer

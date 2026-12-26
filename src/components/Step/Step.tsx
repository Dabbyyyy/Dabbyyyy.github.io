import type { ReactNode } from 'react'
import styles from './Step.module.css'

type StepProps = {
  /** What happens in this step */
  text: ReactNode
  /** The sticky note: a design decision and the reason for it */
  noteTitle: string
  note: string
  /** Puts the picture on the left on laptops */
  flip?: boolean
  /** The photo or drawing */
  children: ReactNode
}

/** One step of How it works: text, a picture and a sticky note */
function Step({ text, noteTitle, note, flip = false, children }: StepProps) {
  return (
    <div className={`${styles.step} ${flip ? styles.flip : ''}`}>
      <div className={styles.text}>{text}</div>
      <div className={styles.picture}>
        {children}
        <aside className={styles.note}>
          <h3>{noteTitle}</h3>
          <p>{note}</p>
        </aside>
      </div>
    </div>
  )
}

export default Step

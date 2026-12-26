import type { ReactNode } from 'react'
import styles from './TapedFrame.module.css'

/** The grey frame with a piece of tape on top that holds photos and clips */
function TapedFrame({ children }: { children: ReactNode }) {
  return <div className={styles.frame}>{children}</div>
}

export default TapedFrame

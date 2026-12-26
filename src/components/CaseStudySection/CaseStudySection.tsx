import type { ReactNode } from 'react'
import styles from './CaseStudySection.module.css'

type CaseStudySectionProps = { title: string; children: ReactNode }

/** A headed part of a case study, such as The problem or My part */
function CaseStudySection({ title, children }: CaseStudySectionProps) {
  return (
    <section className={styles.section}>
      <h2>{title}</h2>
      {children}
    </section>
  )
}

type TextAndPictureProps = { pictureOnLeft?: boolean; children: ReactNode }

/** Text beside a picture on laptops, text then picture on phones */
export function TextAndPicture({
  pictureOnLeft = false,
  children,
}: TextAndPictureProps) {
  return (
    <div
      className={`${styles.textAndPicture} ${pictureOnLeft ? styles.pictureOnLeft : ''}`}
    >
      {children}
    </div>
  )
}

/** Photos in pairs, one under the other on phones */
export function PhotoPairs({ children }: { children: ReactNode }) {
  return <div className={styles.photoPairs}>{children}</div>
}

/** One photo that shouldn't fill the whole width */
export function SmallerPhoto({ children }: { children: ReactNode }) {
  return <div className={styles.smallerPhoto}>{children}</div>
}

export default CaseStudySection

import type { ReactNode } from 'react'
import styles from './CaseStudyIntro.module.css'

type Fact = { label: string; value: ReactNode }

type CaseStudyIntroProps = {
  /** One line on what the project is */
  tagline: string
  facts: Fact[]
  /** The clip beside the facts */
  children: ReactNode
}

/** Top of a case study: one line, the facts and a clip */
function CaseStudyIntro({ tagline, facts, children }: CaseStudyIntroProps) {
  return (
    <section className={styles.intro} aria-label="Introduction">
      <div>
        <p className={styles.tagline}>{tagline}</p>
        <dl className={styles.facts}>
          {facts.map((fact) => (
            <div key={fact.label}>
              <dt>{fact.label}</dt>
              <dd>{fact.value}</dd>
            </div>
          ))}
        </dl>
      </div>
      {children}
    </section>
  )
}

export default CaseStudyIntro

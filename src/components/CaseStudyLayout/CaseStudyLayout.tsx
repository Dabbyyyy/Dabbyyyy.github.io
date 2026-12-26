import type { ReactNode } from 'react'
import { Link } from 'react-router'
import { projects } from '../../data/projects'
import PageTitle from '../PageTitle/PageTitle'
import styles from './CaseStudyLayout.module.css'

type CaseStudyLayoutProps = {
  /** Which project this is, from src/data/projects.ts */
  slug: string
  /** The case study itself. Left out, the page says it is coming soon. */
  children?: ReactNode
}

/** Everything the case study pages share: title, back tab, previous and next */
function CaseStudyLayout({ slug, children }: CaseStudyLayoutProps) {
  const index = projects.findIndex((project) => project.slug === slug)
  const project = projects[index]
  const previous = projects[index - 1]
  const next = projects[index + 1]

  return (
    <>
      <Link to="/projects" className={styles.back} viewTransition>
        Back to All Projects
      </Link>
      <PageTitle>{project.name}</PageTitle>

      <div className={styles.content}>
        {children ?? <p className={styles.soon}>Case study coming soon.</p>}
      </div>

      <nav className={styles.previousAndNext} aria-label="Projects">
        {previous && (
          <Link to={`/projects/${previous.slug}`} viewTransition>
            Previous: {previous.name}
          </Link>
        )}
        <Link
          to={next ? `/projects/${next.slug}` : '/projects'}
          className={styles.next}
          viewTransition
        >
          Next: {next ? next.name : 'All Projects'}
        </Link>
      </nav>
    </>
  )
}

export default CaseStudyLayout

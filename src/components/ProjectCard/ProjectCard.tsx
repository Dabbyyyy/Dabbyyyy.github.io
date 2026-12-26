import { Link } from 'react-router'
import type { Project } from '../../types/content'
import styles from './ProjectCard.module.css'

type ProjectCardProps = {
  project: Project
  /** Bigger name, used on the All Projects notice board */
  large?: boolean
}

/** A pinned card. The whole card opens the project's case study. */
function ProjectCard({ project, large = false }: ProjectCardProps) {
  return (
    <Link
      to={`/projects/${project.slug}`}
      className={`${styles.card} ${large ? styles.large : ''}`}
      viewTransition
    >
      <span className={styles.pin} />
      <img className={styles.image} src={project.image} alt={project.imageAlt} />
      <span className={styles.nameAndTag}>
        <h3>{project.name}</h3>
        <span className={styles.tag}>{project.tag}</span>
      </span>
      <p>{project.summary}</p>
    </Link>
  )
}

export default ProjectCard

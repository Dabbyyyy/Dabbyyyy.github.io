import PageTitle from '../components/PageTitle/PageTitle'
import ProjectCard from '../components/ProjectCard/ProjectCard'
import { projects } from '../data/projects'
import { githubLink } from '../data/site'
import styles from './AllProjects.module.css'

/** Every project, pinned to a notice board */
function AllProjects() {
  return (
    <>
      <PageTitle>All Projects</PageTitle>

      <div className={styles.board}>
        {projects.map((project) => (
          <ProjectCard key={project.slug} project={project} large />
        ))}
        <aside className={styles.sticky}>
          <h2>Want to read the code?</h2>
          <a href={githubLink.href} target="_blank" rel="noreferrer">
            Open my GitHub
          </a>
        </aside>
      </div>
    </>
  )
}

export default AllProjects

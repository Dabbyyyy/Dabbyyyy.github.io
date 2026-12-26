import { Link } from 'react-router'
import profilePhoto from '../assets/images/profile/profile-photo.jpg'
import ContactLinks from '../components/ContactLinks/ContactLinks'
import PageTitle from '../components/PageTitle/PageTitle'
import ProjectCard from '../components/ProjectCard/ProjectCard'
import { education, experience } from '../data/experience'
import { projects } from '../data/projects'
import { site } from '../data/site'
import { skills } from '../data/skills'
import styles from './About.module.css'

/** The landing page */
function About() {
  return (
    <>
      <PageTitle tabTitle={site.title}>About me</PageTitle>

      <section className={styles.intro} aria-label="Introduction">
        <div className={styles.photo}>
          <img
            src={profilePhoto}
            alt="Aaradheya Sharma in graduation cap and gown"
            width="493"
            height="556"
          />
        </div>
        <p className={styles.hello}>Hi, I’m Aaradheya Sharma.</p>
        <div className={styles.summary}>
          <p className={styles.pitch}>
            I’m a software engineer who works on the part people see and use.
          </p>
          <p className={styles.bio}>
            I'm a University of Queensland software engineering (honours)
            graduate. I began my studies in India, then came to Australia on
            credit transfer. I like designing and building interfaces that are
            easy to navigate for everyone.
          </p>
          <div className={styles.links}>
            <ContactLinks />
          </div>
          <p className={styles.workRights}>
            Work Rights: Valid Australian work visa (subclass 485)
          </p>
        </div>
      </section>

      <section className={styles.featured}>
        <h2>Featured projects</h2>
        <div className={styles.columns}>
          {projects
            .filter((project) => project.featured)
            .map((project) => (
              <ProjectCard key={project.slug} project={project} />
            ))}
        </div>
      </section>

      <div className={`${styles.columns} ${styles.details}`}>
        {[experience, education].map((entry) => (
          <section key={entry.heading}>
            <h2>{entry.heading}</h2>
            <h3>{entry.title}</h3>
            <p>{entry.text}</p>
          </section>
        ))}
        <section>
          <h2>Skills</h2>
          <ul>
            {skills.map((skill) => (
              <li key={skill}>{skill}</li>
            ))}
          </ul>
        </section>
      </div>

      <p className={styles.next}>
        <Link to="/projects" viewTransition>
          Next: All Projects
        </Link>
      </p>
    </>
  )
}

export default About

import { Link } from 'react-router'
import PageTitle from '../components/PageTitle/PageTitle'
import styles from './NotFound.module.css'

function NotFound() {
  return (
    <>
      <PageTitle>Lost page</PageTitle>
      <div className={styles.text}>
        <p>There’s nothing at this address.</p>
        <p>
          <Link to="/" viewTransition>
            Back to About me
          </Link>
        </p>
      </div>
    </>
  )
}

export default NotFound

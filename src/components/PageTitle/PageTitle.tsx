import { useEffect } from 'react'
import { site } from '../../data/site'
import { TitleCircle } from '../PenMarks/PenMarks'
import styles from './PageTitle.module.css'

type PageTitleProps = {
  children: string
  /** Browser tab text. Left out, it is the page title and the site name. */
  tabTitle?: string
}

/** The circled heading at the top of every page. Also names the browser tab. */
function PageTitle({ children, tabTitle }: PageTitleProps) {
  useEffect(() => {
    document.title = tabTitle ?? `${children} | ${site.name}`
  }, [children, tabTitle])

  return (
    <h1 className={styles.title}>
      {children}
      <TitleCircle />
    </h1>
  )
}

export default PageTitle

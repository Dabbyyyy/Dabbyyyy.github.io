import styles from './ShortVersion.module.css'

type ShortVersionProps = { problem: string; myPart: string; result: string }

/** The yellow box that sums up a case study in three lines */
function ShortVersion({ problem, myPart, result }: ShortVersionProps) {
  return (
    <section className={styles.box}>
      <h2>The short version</h2>
      <p>
        <strong>Problem:</strong> {problem}
      </p>
      <p>
        <strong>My part:</strong> {myPart}
      </p>
      <p>
        <strong>Result:</strong> {result}
      </p>
    </section>
  )
}

export default ShortVersion

import styles from './PenMarks.module.css'

type MarkProps = { viewBox: string; path: string; className: string }

/** A pen stroke that stretches to fit whatever it is drawn around */
function Mark({ viewBox, path, className }: MarkProps) {
  return (
    <svg
      className={`${styles.mark} ${className}`}
      viewBox={viewBox}
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <path d={path} vectorEffect="non-scaling-stroke" />
    </svg>
  )
}

/** Red circle around a page title. Its parent needs `position: relative`. */
export function TitleCircle() {
  return (
    <Mark
      className={styles.titleCircle}
      viewBox="0 0 515 146"
      path="M 68.9 41.4 C 66.4 40.2 63.9 39 61.1 38.8 C 55.1 38.4 48.1 42.1 40.9 46.5 C 23.9 56.5 24 76.4 28.4 91 C 33.8 108.9 82.6 124.9 116.9 136 C 155.9 148.7 201.6 145.9 249.5 145.3 C 276.8 145 309.9 142 345.5 137.7 C 381.1 133.4 418 127.1 442.7 122.3 C 479.1 115.3 495.9 108.1 505.4 102.4 C 512 98.4 513.7 93.9 514.6 89.9 C 517.1 79.8 507.4 63.9 502.9 54 C 498.3 43.8 484 35.9 452.4 19.3 C 439.4 12.5 418.3 9.4 375.5 4.9 C 346.1 1.8 300.1 0.8 267.2 0.1 C 215.5 -0.8 181.1 3.1 142.3 9.4 C 118.4 13.2 86.7 20.3 62.1 26.9 C 21.2 39.7 1.9 48.1 0 51.4 C 0.6 52.8 4.3 53.6 12 53.2"
    />
  )
}

/** Red double circle around the current page in the menu */
export function MenuCircle() {
  return (
    <Mark
      className={styles.menuCircle}
      viewBox="0 0 333 112"
      path="M 122.9 22.8 C 122.9 21.9 100.4 22.3 61.9 25.5 C 45.5 26.9 37.3 31.8 29.9 40.2 C 11.7 60.6 14.4 79.8 24 89.3 C 32.6 97.9 46.7 102.8 61.5 107.1 C 83.1 113.4 120.9 112.7 162.8 110.1 C 240.3 105.4 289.8 82.9 325.7 62.6 C 333.8 58.1 333.6 53.1 332.4 48.6 C 329.7 39 309.3 29.3 277.1 18.9 C 235.9 5.7 190.4 2 157.7 0.3 C 126 -1.4 89.9 4.6 57.1 12.1 C 36.1 16.9 30.2 26.6 24.5 34.4 C 12.3 51.1 34.5 73.7 60.7 89.5 C 86.4 105 140.1 100.6 200 95 C 243.5 91 273.2 78.6 289.4 70.4 C 305.3 62.3 311.8 52.2 314.4 44 C 316.8 36.7 304 29.7 290 22.8 C 250.5 3.2 173.9 5 100.8 11.3 C 71.1 13.8 46.9 23.6 24.2 33.3 C 4.6 41.7 0.5 58.1 0 74.8 C 1.3 82 5.6 86.7 13 90.8 C 20.5 95 30.8 98.4 41.5 101.9"
    />
  )
}

/** Line under the other menu items */
export function MenuUnderline() {
  return (
    <Mark
      className={styles.menuUnderline}
      viewBox="0 0 253 9"
      path="M 11.1 8.9 C 9.5 9 7.8 9.1 4.5 9 C 1.2 8.9 -3.7 8.6 4.4 8.1 C 12.5 7.6 33.9 6.9 78.7 5.5 C 123.6 4.1 191.3 1.9 224.6 0.9 C 257.9 -0.2 254.6 -0.1 250.5 0.1 C 241.4 0.4 233.6 0.7 227.8 0.8 C 224.8 0.8 221.5 0.7 218.1 0.6"
    />
  )
}

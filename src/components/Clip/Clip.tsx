import { useRef, useState } from 'react'
import type { Picture } from '../../types/content'
import ExternalLink from '../ExternalLink'
import TapedFrame from '../TapedFrame/TapedFrame'
import styles from './Clip.module.css'

type ClipProps = {
  video: string
  /** Picture shown until the clip is played */
  poster: Picture
  /** What the clip shows, for people who can't see it */
  label: string
  caption: string
  /** The full video, if there is one. The caption links to it. */
  fullVideo?: string
}

/** A short silent clip. It plays on click and goes back to its picture. */
function Clip({ video, poster, label, caption, fullVideo }: ClipProps) {
  const videoRef = useRef<HTMLVideoElement>(null)
  const [playing, setPlaying] = useState(false)

  function play() {
    setPlaying(true)
    videoRef.current?.play().catch(() => setPlaying(false))
    videoRef.current?.focus()
  }

  function backToPoster() {
    setPlaying(false)
    videoRef.current?.load()
  }

  return (
    <figure className={styles.clip}>
      <TapedFrame>
        <div className={styles.screen}>
          <video
            ref={videoRef}
            src={video}
            poster={poster.src}
            width={poster.width}
            height={poster.height}
            style={{ aspectRatio: `${poster.width} / ${poster.height}` }}
            aria-label={label}
            tabIndex={playing ? 0 : -1}
            controls={playing}
            muted
            playsInline
            preload="none"
            onEnded={backToPoster}
          />
          {!playing && (
            <button
              type="button"
              className={styles.play}
              aria-label={`Play clip: ${label}`}
              onClick={play}
            >
              <svg viewBox="0 0 68 68" aria-hidden="true">
                <circle cx="34" cy="34" r="32.5" />
                <path d="M26 21L48 34L26 47Z" />
              </svg>
            </button>
          )}
        </div>
      </TapedFrame>
      <figcaption>
        {fullVideo ? (
          <ExternalLink href={fullVideo}>{caption}</ExternalLink>
        ) : (
          caption
        )}
      </figcaption>
    </figure>
  )
}

export default Clip

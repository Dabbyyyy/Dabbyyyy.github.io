import type { Picture } from '../../types/content'
import TapedFrame from '../TapedFrame/TapedFrame'
import styles from './Photo.module.css'

type PhotoProps = {
  picture: Picture
  /** Closer crops for phones, where the full picture would be too small */
  phonePictures?: Picture[]
  alt: string
  caption?: string
}

/** A photo taped to the page, with an optional caption */
function Photo({ picture, phonePictures, alt, caption }: PhotoProps) {
  return (
    <figure className={styles.photo}>
      <TapedFrame>
        <img
          {...picture}
          alt={alt}
          loading="lazy"
          className={phonePictures && styles.notOnPhone}
        />
        {phonePictures?.map((phonePicture, index) => (
          <img
            key={phonePicture.src}
            {...phonePicture}
            alt={index === 0 ? alt : ''}
            loading="lazy"
            className={styles.onlyOnPhone}
          />
        ))}
      </TapedFrame>
      {caption && <figcaption>{caption}</figcaption>}
    </figure>
  )
}

export default Photo

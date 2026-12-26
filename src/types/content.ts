export type Project = {
  /** Last part of the address, for example /projects/openhire */
  slug: string
  name: string
  tag: string
  summary: string
  image: string
  imageAlt: string
  /** Shown on the About me page */
  featured: boolean
}

export type Entry = {
  heading: string
  title: string
  text: string
}

export type Picture = {
  src: string
  /** Real size in pixels. The browser uses it to save space while loading. */
  width: number
  height: number
}

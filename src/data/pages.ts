import { site } from './site.ts'

type Page = {
  /** Address, matching a route in src/App.tsx */
  path: string
  title: string
  /** Shown under the title in link previews and Google results */
  description: string
  /** Link preview picture in public/previews, 1200 x 630 pixels */
  image: string
  imageAlt: string
}

/**
 * What LinkedIn, Google and chat apps show for each page. The build writes these
 * into the page files (see vite.config.ts). Every route in src/App.tsx needs one.
 */
export const pages: Page[] = [
  {
    path: '/',
    title: site.title,
    description:
      'Portfolio of Aaradheya Sharma, a software engineer who works on the part people see and use.',
    image: 'about-me.jpg',
    imageAlt: 'Notebook page introducing Aaradheya Sharma, with a graduation photo',
  },
  {
    path: '/projects',
    title: `All Projects | ${site.name}`,
    description:
      'Case studies on a VR prototype, an interview app, tower defence game menus and a campus events app.',
    image: 'all-projects.jpg',
    imageAlt: 'Notebook page titled All Projects, with project pictures',
  },
  {
    path: '/projects/vr-and-sound',
    title: `VR and Sound | ${site.name}`,
    description:
      'A VR prototype for comparing warning sounds in a noisy world. Honours thesis project, built in Unity.',
    image: 'vr-and-sound.jpg',
    imageAlt: 'Notebook page titled VR and Sound, with a three-lane road in VR',
  },
  {
    path: '/projects/openhire',
    title: `OpenHire | ${site.name}`,
    description:
      'An app for setting up interviews, writing questions with AI and collecting answers. Solo project.',
    image: 'openhire.jpg',
    imageAlt: 'Notebook page titled OpenHire, with its AI question page',
  },
  {
    path: '/projects/tower-defence',
    title: `Tower Defence | ${site.name}`,
    description:
      'Menus and screens for a 2D tower defence game made by a 35-person university studio.',
    image: 'tower-defence.jpg',
    imageAlt: 'Notebook page titled Tower Defence, with the map selection menu',
  },
  {
    path: '/projects/ticket-tailor',
    title: `Ticket Tailor | ${site.name}`,
    description:
      'Sign-up and account pages for a campus events app, made in a team of 6 software engineers.',
    image: 'ticket-tailor.jpg',
    imageAlt: 'Notebook page titled Ticket Tailor, with its topics page',
  },
  {
    path: '/projects/this-website',
    title: `This website | ${site.name}`,
    description: 'How this notebook-style portfolio was planned and designed.',
    image: 'this-website.jpg',
    imageAlt: 'Notebook page titled This website, with its menu open',
  },
]

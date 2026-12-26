import openHireImage from '../assets/images/projects/openhire/ai-question-wizard.png'
import thisWebsiteImage from '../assets/images/projects/this-website/menu-open.png'
import ticketTailorImage from '../assets/images/projects/ticket-tailor/sign-in.png'
import towerDefenceImage from '../assets/images/projects/tower-defense-ui/map-selection.jpg'
import vrImage from '../assets/images/projects/vr-spatial-audio/pregame-ui-updated.jpg'
import type { Project } from '../types/content'

/** The order here sets the order on All Projects and of Previous and Next */
export const projects: Project[] = [
  {
    slug: 'vr-and-sound',
    name: 'VR and Sound',
    tag: 'Honours thesis',
    summary:
      'Can 3D sound help you dodge hazards faster in noisy VR? I built a Unity prototype to explore it.',
    image: vrImage,
    imageAlt: 'VR start screen above a green road, with two hand controllers',
    featured: true,
  },
  {
    slug: 'openhire',
    name: 'OpenHire',
    tag: 'Solo project',
    summary:
      'Schedule and give interviews, write questions with AI and track applicants. Demo data shown.',
    image: openHireImage,
    imageAlt: 'OpenHire page that writes interview questions with AI',
    featured: true,
  },
  {
    slug: 'tower-defence',
    name: 'Tower Defence',
    tag: 'Team project',
    summary:
      'I designed, built and tested in-game menus for a 2D tower defence game made by a 35-person university studio.',
    image: towerDefenceImage,
    imageAlt: 'Map selection menu in the tower defence game',
    featured: true,
  },
  {
    slug: 'ticket-tailor',
    name: 'Ticket Tailor',
    tag: 'Capstone',
    summary:
      'I designed and built the sign-up and account pages for a campus events app, in a team of 6 software engineers.',
    image: ticketTailorImage,
    imageAlt: 'Ticket Tailor sign in page',
    featured: false,
  },
  {
    slug: 'this-website',
    name: 'This website',
    tag: 'Design + code',
    summary: 'How I planned and designed this very website!',
    image: thisWebsiteImage,
    imageAlt: 'This website with its notebook menu open',
    featured: false,
  },
]

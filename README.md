# Aaradheya Sharma's portfolio

My portfolio site, designed to look and feel like a notebook. The menu flips open like a page, and moving between pages turns one over.

**Live website:** https://dabbyyyy.github.io

## Contents

- **About me:** A short introduction, featured projects, experience, education and skills
- **All Projects:** Every project, pinned to a notice board. Clicking on each project's card leads to the respective Case Study page.

The pages are laid out for both phone and PC displays. The menu works with a keyboard, and the animations switch off for people who have the 'reduced motion' setting enabled on their computers.

## Tech Stack

- React and TypeScript, with React Router for the pages
- Vite
- CSS Modules
- GitHub Actions and GitHub Pages

The design was made as a protoype in Figma first.

## How to run it on your computer

You need [Node.js](https://nodejs.org) 22.22 or newer.

```sh
npm install
npm run dev
```

| Command | Purpose |
| --- | --- |
| `npm run dev` | Runs the site locally and updates as you edit |
| `npm run build` | Checks the types and builds the site into `dist` |
| `npm run preview` | Runs the built site locally |
| `npm run lint` | Checks the code for common mistakes |

## Repo structure

```text
portfolio/
├── .github/workflows/
│   └── deploy.yml           # Builds and publishes the site on every push to main
├── public/
│   ├── previews/            # Link preview pictures, one per page
│   ├── apple-touch-icon.png # iPhone home screen icon
│   ├── favicon.svg          # Tab icon
│   └── robots.txt
├── src/
│   ├── assets/              # Images and videos used on the pages
│   ├── components/          # Shared parts, such as the menu and project cards
│   ├── data/
│   │   ├── experience.ts    # Experience and education
│   │   ├── pages.ts         # Page titles, descriptions and link previews
│   │   ├── projects.ts      # Project cards and their order
│   │   ├── site.ts          # Name, tab title and contact links
│   │   └── skills.ts        # Skills list
│   ├── pages/
│   │   ├── case-studies/    # One file per case study
│   │   ├── About.tsx        # Landing page
│   │   ├── AllProjects.tsx
│   │   └── NotFound.tsx
│   ├── styles/
│   │   ├── global.css       # Base styles and the notebook paper
│   │   └── tokens.css       # Colours, fonts and sizes
│   ├── types/               # Shared TypeScript types
│   ├── App.tsx              # Routes
│   └── main.tsx             # Starts the app
├── index.html
├── package.json
└── vite.config.ts           # Build setup, page files and sitemap
```

To add a page, add its route to `src/App.tsx` and its details to `src/data/pages.ts`. The build stops if either the details or the preview picture is missing.

## Putting it live

Every push to `main` builds the site and publishes it to GitHub Pages. The steps are in the workflow `.github/workflows/deploy.yml`.

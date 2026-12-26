import { createBrowserRouter } from 'react-router'
import { RouterProvider } from 'react-router/dom'
import Layout from './components/layout/Layout'
import About from './pages/About'
import AllProjects from './pages/AllProjects'
import NotFound from './pages/NotFound'
import BuildingThisSite from './pages/case-studies/BuildingThisSite'
import OpenHire from './pages/case-studies/OpenHire'
import TicketTailor from './pages/case-studies/TicketTailor'
import TowerDefenseUi from './pages/case-studies/TowerDefenseUi'
import VrSpatialAudio from './pages/case-studies/VrSpatialAudio'

// Every address on the site. The project addresses match the slugs in
// src/data/projects.ts.
const router = createBrowserRouter([
  {
    element: <Layout />,
    children: [
      { path: '/', element: <About /> },
      { path: '/projects', element: <AllProjects /> },
      { path: '/projects/vr-and-sound', element: <VrSpatialAudio /> },
      { path: '/projects/openhire', element: <OpenHire /> },
      { path: '/projects/tower-defence', element: <TowerDefenseUi /> },
      { path: '/projects/ticket-tailor', element: <TicketTailor /> },
      { path: '/projects/this-website', element: <BuildingThisSite /> },
      { path: '*', element: <NotFound /> },
    ],
  },
])

function App() {
  return <RouterProvider router={router} />
}

export default App

import { Route, Routes } from 'react-router-dom'
import Home from './pages/home'
import Portfolio from './pages/portfolio'
import About from './pages/about'
import Contact from './pages/contact'
import FurryFriends from './pages/projects/furry-friends'
import TinyTriumphs from './pages/projects/tiny-triumphs'
import M4MH from './pages/projects/m4mh'

export default function App() {
  return (
    <>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/portfolio" element={<Portfolio />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/projects/furry-friends" element={<FurryFriends />} />
        <Route path="/projects/tiny-triumphs" element={<TinyTriumphs />} />
        <Route path="/projects/m4mh" element={<M4MH />} />
      </Routes>
    </>
  )
}
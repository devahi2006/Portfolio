import { useTheme } from './hooks/useTheme'
import { useActiveSection } from './hooks/useActiveSection'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Skills from './components/Skills'
import Projects from './components/Projects'
import Education from './components/Education'
import Credentials from './components/Credentials'
import Contact from './components/Contact'
import Footer from './components/Footer'

const SECTION_IDS = ['top', 'about', 'skills', 'projects', 'education', 'credentials', 'contact']

export default function App() {
  const { theme, toggle } = useTheme()
  const active = useActiveSection(SECTION_IDS)

  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-accent focus:px-4 focus:py-2 focus:text-accent-fg"
      >
        Skip to content
      </a>
      <Navbar theme={theme} onToggleTheme={toggle} active={active} />
      <main id="main">
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Education />
        <Credentials />
        <Contact />
      </main>
      <Footer />
    </>
  )
}

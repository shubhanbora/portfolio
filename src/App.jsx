import { Suspense, lazy, useEffect, useState } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Skills from './components/Skills'
import Projects from './components/Projects'
import Gallery from './components/Gallery'
import Contact from './components/Contact'
import Footer from './components/Footer'
import Loader from './components/Loader'
import { useTheme } from './hooks/useTheme'

/* The Sylva background inlines all of Three.js, so it loads as its own
   chunk after first paint instead of blocking the page bundle. */
const SceneBackground = lazy(() => import('./components/SceneBackground'))

export default function App() {
  const { theme, toggleTheme } = useTheme()
  const [loaded, setLoaded] = useState(false)
  const [showScene, setShowScene] = useState(false)

  useEffect(() => {
    /* Respect data-saver: keep the plain dark-green backdrop instead of
       downloading and running the WebGL scene. */
    if (navigator.connection?.saveData) return
    /* Mount once the browser is idle so the loader and hero paint first;
       the scene fades in behind the loader curtain. */
    const idle = window.requestIdleCallback
      ? window.requestIdleCallback(() => setShowScene(true), { timeout: 1500 })
      : window.setTimeout(() => setShowScene(true), 600)
    return () => {
      if (window.cancelIdleCallback) window.cancelIdleCallback(idle)
      else window.clearTimeout(idle)
    }
  }, [])

  return (
    <div className={theme === 'light' ? 'light-theme' : ''}>

      {/* ── Hairline loader — covers page until minTime + assets ready ── */}
      {!loaded && (
        <Loader
          minTime={1.2}
          background="#050e05"
          textColor="#4ade80"
          onComplete={() => setLoaded(true)}
        />
      )}

      {/* ── Live Sylva moss-root background (lazy-loaded) ── */}
      <div className="scene-bg" style={{ pointerEvents: 'auto' }}>
        {showScene && (
          <Suspense fallback={null}>
            <SceneBackground />
          </Suspense>
        )}
      </div>
      <div className="scene-overlay" />

      {/* ── Page content ── */}
      <div className="page">
        <Navbar theme={theme} toggleTheme={toggleTheme} />
        <main>
          <Hero />
          <About />
          <Skills />
          <Projects />
          <Gallery />
          <Contact />
        </main>
        <Footer />
      </div>
    </div>
  )
}

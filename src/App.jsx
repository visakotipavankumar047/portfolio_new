import Hero from './components/Home/Hero'
import About from './components/Home/About'
import Expertise from './components/Home/Expertise'
import Experience from './components/Home/Experience'
import Projects from './components/Home/Projects'
import Preloader from './components/Preloader/Preloader'
import Sidebar from './components/Sidebar'
import Footer from './components/Footer'
import { BrowserRouter, Link, Route, Routes } from 'react-router-dom'
import { navigation } from './constants/navigation'
import { lazy, Suspense } from 'react'

const Character = lazy(() => import('./pages/Character'))
const Skills = lazy(() => import('./pages/Skills'))
const ProjectArchive = lazy(() => import('./pages/Projects'))
const CareerArchive = lazy(() => import('./pages/Experience'))

export default function App() {
  return (
    <BrowserRouter>
      <Preloader>
        <Sidebar />
        <main className="min-h-svh">
          <Routes>
            <Route path="/" element={<><Hero /><About /><Expertise /><Experience /><Projects /></>} />
            <Route path="/about" element={<Suspense fallback={<div role="status" className="flex min-h-svh items-center justify-center bg-vice-dark font-body text-vice-cream">Loading the character…</div>}><Character /></Suspense>} />
            <Route path="/skills" element={<Suspense fallback={<div role="status" className="flex min-h-svh items-center justify-center bg-vice-dark font-body text-vice-cream">Opening the skill atlas…</div>}><Skills /></Suspense>} />
            <Route path="/projects/:slug?" element={<Suspense fallback={<div role="status" className="flex min-h-svh items-center justify-center bg-vice-dark font-body text-vice-cream">Entering the mission archive…</div>}><ProjectArchive /></Suspense>} />
            <Route path="/experience" element={<Suspense fallback={<div role="status" className="flex min-h-svh items-center justify-center bg-vice-nav font-body text-vice-cream">Taking the scenic route…</div>}><CareerArchive /></Suspense>} />
            {navigation.filter(page => !['/', '/about', '/skills', '/projects', '/experience'].includes(page.path)).map(page => (
              <Route key={page.id} path={page.path} element={
                <section className="relative flex min-h-svh items-center overflow-hidden bg-vice-dark px-8 py-28 font-body text-vice-cream sm:px-16">
                  <img src="/images/vice-city/skyline.png" alt="" aria-hidden="true" className="absolute inset-0 h-full w-full object-cover opacity-15" />
                  <div className="relative max-w-xl">
                    <h1 className="m-0 font-[family-name:var(--hero-display)] text-7xl leading-none sm:text-8xl">{page.label}<span className="text-vice-pink">.</span></h1>
                    <p className="mt-5 text-lg">{page.theme}</p>
                    <p className="mt-3 text-sm text-vice-cream/70">This part of the city is still taking shape.</p>
                    <Link to="/" className="mt-8 inline-flex min-h-11 items-center rounded-full border border-vice-cream/25 px-5 text-sm transition-colors hover:bg-vice-cream hover:text-vice-dark focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-vice-blue">Back to the boulevard</Link>
                  </div>
                </section>
              } />
            ))}
            <Route path="*" element={<section className="flex min-h-svh flex-col items-center justify-center gap-5 bg-vice-dark px-8 text-vice-cream"><h1 className="text-3xl">This street doesn't exist.</h1><Link to="/" className="rounded-full border border-vice-cream/25 px-5 py-3 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-vice-blue">Back home</Link></section>} />
          </Routes>
        </main>
        <Footer />
      </Preloader>
    </BrowserRouter>
  )
}

import { useEffect, useState } from 'react'
import { ContactDialogProvider } from './components/ContactDialog.jsx'
import Header from './components/Header.jsx'
import Footer from './components/Footer.jsx'
import Home from './pages/Home.jsx'
import CarPage from './pages/CarPage.jsx'
import CarsPage from './pages/CarsPage.jsx'
import StoryPage from './pages/StoryPage.jsx'
import ServicesPage from './pages/ServicesPage.jsx'
import ServicePage from './pages/ServicePage.jsx'
import ContactsPage from './pages/ContactsPage.jsx'
import SignInPage from './pages/SignInPage.jsx'
import SignUpPage from './pages/SignUpPage.jsx'
import ResetPasswordPage from './pages/ResetPasswordPage.jsx'

const pages = {
  '/': Home,
  '/cars': CarsPage,
  '/car': CarPage,
  '/who-we-are': StoryPage,
  '/services': ServicesPage,
  '/contacts': ContactsPage,
  '/sign-in': SignInPage,
  '/sign-up': SignUpPage,
  '/reset-password': ResetPasswordPage,
}

/** Hash routing: '#/car' picks a page, '#/#services' picks a page and a section. */
function readHash() {
  const [route, anchor] = window.location.hash.replace(/^#/, '').split('#')
  return { route: route || '/', anchor }
}

export default function App() {
  const [{ route, anchor }, setLocation] = useState(readHash)

  useEffect(() => {
    const onHashChange = () => setLocation(readHash())
    window.addEventListener('hashchange', onHashChange)
    return () => window.removeEventListener('hashchange', onHashChange)
  }, [])

  useEffect(() => {
    const target = anchor && document.getElementById(anchor)
    if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' })
    else window.scrollTo({ top: 0 })
  }, [route, anchor])

  const service = route.startsWith('/services/') ? route.slice('/services/'.length) : null
  const Page = service ? () => <ServicePage id={service} /> : pages[route] || Home

  return (
    <ContactDialogProvider>
    <div className="min-h-screen bg-paper">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[60]
          focus:rounded-full focus:bg-ink focus:px-4 focus:py-2 focus:text-sm focus:text-paper"
      >
        Skip to content
      </a>

      <Header />
      {/* Keyed so each route plays a short fade-up instead of snapping in. */}
      <main id="main" key={route} className="animate-page">
        <Page />
      </main>
      <Footer />
    </div>
    </ContactDialogProvider>
  )
}

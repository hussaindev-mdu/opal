import type { ReactNode } from 'react'
import { useLocation } from 'react-router-dom'
import Navbar from './Navbar'
import Footer from './Footer'
import WhatsAppFab from './WhatsAppFab'

export default function Layout({ children }: { children: ReactNode }) {
  // The home page opens with a full-bleed hero, so the nav floats over it.
  // Other pages get the nav's height as top padding instead.
  const { pathname } = useLocation()
  const overHero = pathname === '/'

  return (
    <div className="flex min-h-dvh flex-col overflow-x-hidden">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-md focus:bg-white focus:px-4 focus:py-2 focus:text-royal-800 focus:shadow-lift"
      >
        Skip to content
      </a>
      <Navbar overHero={overHero} />
      <main id="main" className={`flex-1 ${overHero ? '' : 'pt-16'}`}>
        {children}
      </main>
      <Footer />
      <WhatsAppFab />
    </div>
  )
}

import { MotionConfig } from 'framer-motion'
import { CommandPalette } from '@/components/CommandPalette/CommandPalette'
import { Cursor } from '@/components/Cursor/Cursor'
import { Footer } from '@/components/Footer/Footer'
import { Grain } from '@/components/Grain/Grain'
import { Nav } from '@/components/Nav/Nav'
import { Preloader } from '@/components/Preloader/Preloader'
import { ScrollIndicator } from '@/components/ScrollIndicator/ScrollIndicator'
import { ThemeProvider } from '@/hooks/useTheme'
import { ToastProvider } from '@/hooks/useToast'
import { SmoothScroll } from '@/lib/scroll'
import { About } from '@/sections/About/About'
import { Certificates } from '@/sections/Certificates/Certificates'
import { Contact } from '@/sections/Contact/Contact'
import { GitHub } from '@/sections/GitHub/GitHub'
import { Focus } from '@/sections/Focus/Focus'
import { Hero } from '@/sections/Hero/Hero'
import { Interests } from '@/sections/Interests/Interests'
import { Journey } from '@/sections/Journey/Journey'
import { Projects } from '@/sections/Projects/Projects'
import { Resume } from '@/sections/Resume/Resume'
import { Skills } from '@/sections/Skills/Skills'

export default function App() {
  return (
    <ThemeProvider>
      <ToastProvider>
        {/* "user" disables transform/layout animation for people who prefer reduced motion. */}
        <MotionConfig reducedMotion="user">
          <SmoothScroll>
            <a
              href="#main"
              className="sr-only z-[500] bg-accent px-5 py-2.5 font-mono text-xs text-ink uppercase focus:not-sr-only focus:fixed focus:top-4 focus:left-4"
            >
              Skip to content
            </a>
            <Preloader />
            <Cursor />
            <Grain />
            <ScrollIndicator />
            <Nav />
            <CommandPalette />
            <main id="main">
              <Hero />
              <Projects />
              <Focus />
              <About />
              <Skills />
              <Certificates />
              <Journey />
              <Interests />
              <GitHub />
              <Resume />
              <Contact />
            </main>
            <Footer />
          </SmoothScroll>
        </MotionConfig>
      </ToastProvider>
    </ThemeProvider>
  )
}

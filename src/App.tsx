import ClickSpark from './components/react-bits/ClickSpark'
import Header from './components/Header'
import Hero from './components/Hero'
import MarqueeBand from './components/MarqueeBand'
import Practice from './components/Practice'
import Method from './components/Method'
import Work from './components/Work'
import Contact from './components/Contact'
import Footer from './components/Footer'

export default function App() {
  return (
    <ClickSpark
      sparkColor="#e23a1a"
      sparkSize={11}
      sparkRadius={18}
      sparkCount={9}
      duration={450}
      easing="ease-out"
      className="min-h-screen"
      style={{ minHeight: '100%' }}
    >
      <div className="relative bg-paper">
        <Header />
        <main>
          <Hero />
          <MarqueeBand />
          <Practice />
          <Method />
          <Work />
          <Contact />
        </main>
        <Footer />
      </div>
    </ClickSpark>
  )
}

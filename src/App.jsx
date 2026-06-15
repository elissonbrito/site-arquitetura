import Cursor   from './components/Cursor'
import Header   from './components/Header'
import Hero     from './components/Hero'
import Featured from './components/Featured'
import Projects from './components/Projects'
import About    from './components/About'
import Contact  from './components/Contact'
import Footer   from './components/Footer'

export default function App() {
  return (
    <>
      <Cursor />
      <Header />
      <main>
        <Hero />
        <Featured />
        <Projects />
        <About />
        <Contact />
      </main>
      <Footer />
    </>
  )
}

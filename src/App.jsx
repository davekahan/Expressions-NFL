import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Registration from './components/Registration'
import EventDetails from './components/EventDetails'
import Rules from './components/Rules'
import Contact from './components/Contact'
import Footer from './components/Footer'

function App() {

  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <About />
        <Registration />
        <EventDetails />
        <Rules />
        <Contact />
      </main>
      <Footer />
    </>
  )
}

export default App

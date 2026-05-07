import Navbar        from './components/Navbar'
import Hero          from './components/Hero'
import Problem       from './components/Problem'
import MapSection    from './components/MapSection'
import Dashboard     from './components/Dashboard'
import Beneficiaries from './components/Beneficiaries'
import TechStack     from './components/TechStack'
import Footer        from './components/Footer'

export default function App() {
  return (
    <div className="bg-[#060b12] text-white min-h-screen overflow-x-hidden">
      <Navbar />
      <main>
        <Hero />
        <Problem />
        <MapSection />
        <Dashboard />
        <Beneficiaries />
        <TechStack />
      </main>
      <Footer />
    </div>
  )
}
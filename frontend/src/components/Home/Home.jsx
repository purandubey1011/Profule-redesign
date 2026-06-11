import Hero from './Hero'
import Navbar from '../common/Navbar.jsx'
import ProteinExperience from './ProteinExperience.jsx'
import Proteinfeel from './Proteinfeel.jsx'
import HowitWorks from './HowitWorks.jsx'
import SmarterProtein from './SmarterProtein.jsx'
import EnergyMatters from './EnergyMatters.jsx'
import MachineMovement from './MachineMovement.jsx'
import WhyProfuel from './WhyProfuel.jsx'
import FranchiseSection from './FranchiseSection.jsx'
import Footer from '../common/Footer.jsx'

const Home = () => {
  return (
    <div className="relative">
      <Navbar />
      <Hero />
      <ProteinExperience />
      <Proteinfeel />
      <HowitWorks />
      <SmarterProtein />
      <EnergyMatters />
      <MachineMovement />
      <WhyProfuel />
      <FranchiseSection />
      <Footer />
    </div>
  )
}

export default Home

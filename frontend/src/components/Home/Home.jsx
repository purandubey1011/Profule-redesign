import Hero from './Hero'
import Navbar from '../common/Navbar.jsx'
import ProteinExperience from './ProteinExperience.jsx'

const Home = () => {
  return (
    <div className="relative">
      <Navbar />
      <Hero />
      <ProteinExperience />
    </div>
  )
}

export default Home

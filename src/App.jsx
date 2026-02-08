import Header from './components/Header'
import Hero from './components/Hero'
import CoursesSection from './components/CoursesSection'
import StatsSection from './components/StatsSection'
import ComparisonSection from './components/ComparisonSection'
import PlacementSection from './components/PlacementSection'
import SuccessStories from './components/SuccessStories'
import LearningModel from './components/LearningModel'
import MentorshipSection from './components/MentorshipSection'
import LearnByDoing from './components/LearnByDoing'
import FacultySection from './components/FacultySection'
import TrustSection from './components/TrustSection'
import FeaturedSection from './components/FeaturedSection'
import Footer from './components/Footer'

function App() {
  return (
    <div className="min-h-screen bg-white text-gray-900">
      <Header />
      <main>
        <Hero />
        <CoursesSection />
        <StatsSection />
        <ComparisonSection />
        <PlacementSection />
        <SuccessStories />
        <LearningModel />
        <MentorshipSection />
        <LearnByDoing />
        <FacultySection />
        <TrustSection />
        <FeaturedSection />
        <Footer />
      </main>
    </div>
  )
}

export default App

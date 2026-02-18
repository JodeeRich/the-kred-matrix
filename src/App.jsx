import { ToggleProvider } from './hooks/useToggle'
import Header from './components/Header'
import Hero from './components/Hero'
import SocialProof from './components/SocialProof'
import AgentFeed from './components/AgentFeed'
import SkillFiles from './components/SkillFiles'
import Features from './components/Features'
import AgentIdentity from './components/AgentIdentity'
import AgentPayments from './components/AgentPayments'
import HowItWorks from './components/HowItWorks'
import ComparisonTable from './components/ComparisonTable'
import TierProgression from './components/TierProgression'
import WhyYourOwnMatrix from './components/WhyYourOwnMatrix'
import SubAgents from './components/SubAgents'
import MatrixDashboard from './components/MatrixDashboard'
import WaitlistCTA from './components/WaitlistCTA'
import Footer from './components/Footer'

export default function App() {
  return (
    <ToggleProvider>
      <div className="font-sans text-text-primary bg-white">
        <Header />
        <Hero />
        <SocialProof />
        <AgentFeed />
        <SkillFiles />
        <Features />
        <AgentIdentity />
        <AgentPayments />
        <HowItWorks />
        <ComparisonTable />
        <TierProgression />
        <WhyYourOwnMatrix />
        <SubAgents />
        <MatrixDashboard />
        <WaitlistCTA />
        <Footer />
      </div>
    </ToggleProvider>
  )
}

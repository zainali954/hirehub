import { useEffect } from 'react'
import toast from 'react-hot-toast'
import api from '../services/apiClient'
import Hero from '../components/Hero'
import Logos from '../components/Logos'
import Features from '../components/Features'
import HowItWorks from '../components/HowItWorks'
import ForSeekers from '../components/ForSeekers'
import ForCompanies from '../components/ForCompanies'
import Testimonials from '../components/Testimonials'
import CTA from '../components/CTA'
import { useReveal, revealChildren } from '../hooks/useReveal'

export default function Home() {
  useEffect(() => {
    api.get('/api/v1/health')
      .then(res => toast.success(res.data?.message || 'Server connected'))
      .catch(() => {})
  }, [])

  useReveal()

  return (
    <div>
      <Hero />
      <Logos />
      <Features />
      <HowItWorks />
      <ForSeekers />
      <ForCompanies />
      <Testimonials />
      <CTA />
    </div>
  )
}




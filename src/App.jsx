import React from 'react'

import Navbar from './components/Navbar.jsx'
import Hero from './components/hero.jsx'
import HomeCards from './components/HomeCards.jsx'

// Reverted: removed JobListings & ViewAllJobs (added after Navbar error fix)

const App = () => {
  return (
    <>
      <Navbar />
      <Hero />
      <HomeCards />
    </>
  )
}

export default App

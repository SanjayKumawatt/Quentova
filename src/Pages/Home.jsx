import React from 'react'
// import HeroSlider from '../Components/HeroSlidder'
import Hero from '../Components/HeroSlidder'
import AboutSection from '../Components/AboutSection'
import Process from '../Components/Process'
import Services from '../Components/Services'
import Contact from '../Components/Contact'

const Home = () => {
  return (
    <div>
        <Hero/>
        <AboutSection/>
        <Process/>
        <Services/>
        <Contact/>
    </div>
  )
}

export default Home
import React from 'react'
import './home.scss'
import { aboutUs } from '../../data/data'
import OurAchievements from '../../components/achievements/achievements'
import AboutSection from '../aboutpage/About-section/aboutpage'
import OurServices from '../services/services'
import OurWorkSection from '../our-work/index'



function HomePage() {
  return (
    <>
    <div className='hero-container'>
      <h1>Your Brand Name</h1>
      <p>{aboutUs.description}</p>
      <button className='button-contact'>Contact Us</button>
    </div>
    <AboutSection/>
    <OurAchievements />
    <OurServices/>
    <OurWorkSection/>
    </>
  )
}

export default HomePage 
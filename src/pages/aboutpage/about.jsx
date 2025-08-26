import React from 'react'
import './about.scss'
import { aboutUs } from '../../data/data'
import AboutSection from './About-section/aboutpage'
import Footer from '../footer/footer'


function AboutPage() {
  return (
    <>
    <div className='hero-container'>
      <h1>{aboutUs.heading}</h1>  
      <p>{aboutUs.description}</p>
      <button className='button-contact'>Contact Us</button>
    </div>
    <AboutSection/>
    <Footer/>
    </>
  )
  

}

export default AboutPage
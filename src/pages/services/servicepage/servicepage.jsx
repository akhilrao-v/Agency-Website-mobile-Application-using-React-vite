import React from 'react'
import { services} from '../../../data/data'
import OurServices from '../services'
import Footer from '../../footer/footer'

function ServicePage() {
  return (
    <>
    <div className='hero-container'>
      <h1>Services</h1>
      <p>{services.description}</p>
      <button className='button-contact'>Contact Us</button>
    </div>
    <OurServices/>
    <br/>
      <br/>
    <Footer/>
    </>
  )
}

export default ServicePage
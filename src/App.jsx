// import Navbar from './components/navbar'
import {Routes, Route, BrowserRouter } from 'react-router-dom'
import HomePage from './pages/homepage/home'
import AboutPage from './pages/aboutpage/about'
import TopNavBar from './components/topnav/topnavbar'
import ServicePage from './pages/services/servicepage/servicepage'
import OurWorkSection from './pages/our-work/index'
import ContactUs from './pages/Contact Us/contact'
function App() {
  return (
    <BrowserRouter>
      {/* <Navbar /> */}
      <TopNavBar/>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path='/service' element={<ServicePage/>} />
        <Route path='/work' element={<OurWorkSection/>} />
        <Route path='/contact' element={<ContactUs/>} />
      </Routes>
      
    </BrowserRouter>
  )
}

export default App

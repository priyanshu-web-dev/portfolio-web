import React from 'react'
import Navbar from '../../components/adminComponents/Navbar'
import Footer from '../../components/adminComponents/Footer'
import Sidebar from '../../components/adminComponents/Sidebar'

const Home = () => {
  return (
    <div>
      <Navbar/>
      <div>
        <Sidebar/>
        <main>main page</main>
      </div>
      <Footer/>
    </div>
  )
}

export default Home

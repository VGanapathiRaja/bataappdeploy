import React from 'react'
import Menubar from './Components/Header/Menubar'
import Footer from './Components/Footer/Footer'
import Mainpage from './Components/Pages/Mainpage'
import Mens from './Components/Pages/Mens'
import Womens from './Components/Pages/Womens'
import Kids from './Components/Pages/Kids'
import Newcollection from './Components/Pages/Newcollection'
import Brand from './Components/Pages/Brand'
import Connect from './Components/Pages/Connect'
import { Routes, Route } from 'react-router-dom'
export default function App() {
  return (
    <>
      <Menubar />
      <Routes>
        <Route path='/' element={<Mainpage />} />
        <Route path='/mens' element={<Mens />} />
        <Route path='/womens' element={<Womens />} />
        <Route path='/kids' element={<Kids />} />
        <Route path='/newcollections' element={<Newcollection />} />
        <Route path='/brands' element={<Brand />} />
        <Route path='/connect' element={<Connect />} />
      </Routes>
      <Footer />
    </>
  )
}

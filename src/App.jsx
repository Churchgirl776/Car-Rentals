import React from 'react'
import Home from './Pages/Home' 
import About from './Pages/About'
import Service from './Pages/ServiceSection'
import Fleet from './pages/Fleet'
import Chauffeur from './pages/Chauffeur'
import Search from  './Component/Search'
import {BrowserRouter, Routes, Route,} from 'react-router-dom'


function App() {

    return (
    <>
    <BrowserRouter>
    <Routes>
      <Route path='/'element={<Home/>}/>
      <Route path='/About'element={<About/>}/>
      <Route path='/ServiceSection'element={<Service/>}/>
      <Route path='/Fleet'element={<Fleet/>}/>
       <Route path='/Chauffeur'element={<Chauffeur/>}/>
      <Route path='/Search'element={<Search/>}/>
    </Routes>
    </BrowserRouter>
    </>
  )
}

export default App

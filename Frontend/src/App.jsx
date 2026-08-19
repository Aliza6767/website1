
import React from 'react'
import './App.css'
import Navbar from './website/Navbar'
import Home from './website/Home'
import About from './website/About'
import  Gallery  from './website/Gallery'
import {BrowserRouter, Route, Routes} from 'react-router-dom'
import Services from './website/Services'
import Team from './website/Team'
import Contact from './website/Contact'


function App() {
 

  return (
    // fregments
    <>
     
     <BrowserRouter>
     <Navbar/>
     <Routes>
      <Route path='/' element={<Home/>}/>
      <Route path='/' element={<Home/>}/>
      <Route path='/about' element={<About/>}/>
      <Route path='/gallery' element={<Gallery/>}/>
      <Route path='/service' element={<Services/>}/>
      <Route path='/team' element={<Team/>}/>
      <Route path='/contact' element={<Contact/>}/>

     </Routes>
     </BrowserRouter>
     
     

    </>

  ) 
}

export default App

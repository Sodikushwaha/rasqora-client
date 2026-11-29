import React from 'react'
import './App.css'
import LandingPage from './rasqura/pages/LandingPage'
import {Routes, Route} from 'react-router-dom'
import ProductMenu from './rasqura/components/ProductMenu'

function App() {
  return (
    <div>
      <Routes>
        
        <Route path="/" element={<LandingPage />} />
        <Route path='/products/:firmId' element={<ProductMenu />} />
      </Routes>
    </div>
  )
}

export default App;
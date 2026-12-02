import React from 'react'
import './App.css'
import LandingPage from './rasqura/pages/LandingPage'
import {Routes, Route} from 'react-router-dom'
import ProductMenu from './rasqura/components/ProductMenu'
import CustomerAuth from './rasqura/components/CustomerAuth'

function App() {
  return (
    <div>
      <Routes>
        
        <Route path="/" element={<LandingPage />} />
        <Route path="/login" element={<CustomerAuth mode="login" />} />
        <Route path="/signup" element={<CustomerAuth mode="signup" />} />
        <Route path='/products/:firmId' element={<ProductMenu />} />
      </Routes>
    </div>
  )
}

export default App;
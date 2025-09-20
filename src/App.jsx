import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { Route, Routes } from 'react-router-dom'

import Landingpage from './pages/Landingpage'
import History from './pages/History'
import Pagenotfound from './pages/Pagenotfound'

import Header from './components/Header'
import Footer from './components/Footer'
import Form from './pages/Form'
import Resumegenerator from './pages/Resumegenerator'
import { ToastContainer } from 'react-toastify'


function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    <Header/>
      <Routes>
        <Route path='/' element={<Landingpage/>}/>
        <Route path='/history' element={<History/>}/>
        <Route path='/resumegenerator' element={<Resumegenerator/>}/>
        <Route path='/form' element={<Form/>}/>
        <Route path='*' element={<Pagenotfound/>}/>
      </Routes>
              <ToastContainer position="top-center" autoClose={3000} />

    <Footer/>
    </>
  )
}

export default App

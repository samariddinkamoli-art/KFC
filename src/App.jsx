import React from 'react'
import Header from './components/Header'
import Footer from './components/Footer'
import Menu from './components/Menu'
import Combo from './components/Combo'
import Info from './components/Info'
import About from './components/About'
import Any from './components/Any'

const App = () => {
  return (
    <div className='w-full m-auto'>

      <Header />

      <Menu />
      
      <Combo />

      <About />

      <Any />

      <Info />

      <Footer />
    </div>
  )
}

export default App

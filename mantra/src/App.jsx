import React from 'react'
import Header from './Components/Header'
import Bhagwans from './Components/Bhagwans'
import Testing1 from './Components/Testing1'

const App = () => {
  return (
    <div className="min-h-screen w-screen flex flex-col bg-gradient-to-br from-amber-50 via-orange-50 to-stone-100 overflow-x-hidden">
      <Header/>
      <Bhagwans/>
      <Testing1/>
    </div>
  )
}

export default App

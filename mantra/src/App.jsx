import React, { useState } from 'react'
import Header from './Components/Header'
import Bhagwans from './Components/Bhagwans'
import Testing1 from './Components/Testing1'
import Tridevis from './Components/Tridevis'

const App = () => {
  const[activeSection,setActiveSection]=useState(null);

  const toggleSection = (section => {
    setActiveSection(prev=>prev===section?null:section);
  })

  return (
    <div className="min-h-screen w-screen flex flex-col bg-gradient-to-br from-amber-50 via-orange-50 to-stone-100 overflow-x-hidden">
      <Header/>
      <Bhagwans
        isActive={activeSection === 'bhagwans'}
        onToggle={()=>toggleSection('bhagwans')}
      />
      <Tridevis
        isActive={activeSection === 'tridevis'}
        onToggle={()=>toggleSection('tridevis')}
      />
      <Testing1/>
    </div>
  )
}

export default App

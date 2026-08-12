import React, { createContext, useState } from 'react'
import Header from './Components/Header'
import Bhagwans from './Components/Bhagwans'
import Tridevis from './Components/Tridevis'
import Devas33 from './Components/Devas33'
import Bauddha from './Components/Bauddha'
import Avataras from './Components/Avataras'
import Devis from './Components/Devis'
import DivyaShakti from './Components/DivyaShakti'
import FeedbackSection from './Components/FeedbackSection'
import Navbar from './Components/Navbar'
import { AuthProvider } from './Components/AuthContext'
import Footer from './Components/Footer'
import RulesReg from './Components/RulesReg'

export const ClickedContext = createContext();

const App = () => {
  const[activeSection,setActiveSection]=useState(null);

  const toggleSection = (section) => {
    setActiveSection(prev=>prev===section?null:section);
  };

  return (
    <ClickedContext.Provider value={{activeSection,toggleSection}}>
      <AuthProvider>
        <div className='min-h-screen w-screen flex flex-col bg-gradient-to-br from-amber-50 via-orange-50 to-stone-100 overflow-x-hidden mb-2'>
          <Header/>
          <Navbar/>
          <Bhagwans/>
          <Tridevis/>
          <Devas33/>
          <Bauddha/>
          <Avataras/>
          <Devis/>
          <DivyaShakti/>
          <RulesReg/>
          <Footer/>
        </div>
      </AuthProvider>
    </ClickedContext.Provider>
  )
}

export default App

import React, { useContext, useEffect, useState } from 'react'
import { ClickedContext } from '../App'
import { divyShakti } from './Data';
import DivyasSaadhana from './DivyasSaadhana';

const DivyaShakti = () => {
    const{activeSection,toggleSection}=useContext(ClickedContext);
    const[clickedShaktis,setClickedShaktis]=useState(null);
    const[clickedDivyaShaktis,setClickedDivyaShaktis]=useState(null);

    const isActive = activeSection === 'divyaShaktis';

    const onToggle = () => {
        toggleSection('divyaShaktis')
    }

    const handleClickedShaktis=(shaktis)=>{
        setClickedShaktis(prev=>prev===shaktis?null:shaktis)
        setClickedDivyaShaktis(null);
    }

    const handleClickedDivyaShaktis = (divyashakti) =>{
        setClickedDivyaShaktis(prev=>prev===divyashakti?null:divyashakti);
    }

    useEffect(()=>{
      if(!isActive && clickedShaktis !== null){
        setClickedShaktis(null);
        setClickedDivyaShaktis(null);
      }
    },[isActive,clickedShaktis])

  return (
    <div style={{ fontFamily: "'Yatra One', serif" }} 
         className='w-full max-w-4xl mx-auto flex flex-col items-center mt-2'
    >
      <button
        className={`px-6 -mt-4 py-1 rounded-xl text-lg shadow-sm active:scale-95 transition-all duration-150 tap-highlight-transparent border
                        ${isActive 
                        ? 'bg-amber-600 text-white border-amber-600 shadow-amber-200' 
                        : 'text-amber-800 bg-amber-50/50 border-amber-200 active:bg-amber-100 md:hover:bg-amber-50'
                  }`}
        onClick={onToggle}
      >
        दिव्य शक्ति
      </button>
        {isActive && (
            <div className='w-full border-stone-100 rounded-lg mt-1 p-4 sm:p-6 text-center flex flex-wrap justify-center gap-2'>
                {divyShakti.map(shaktis=>(
                    <button key={shaktis.id}
                            className={`px-2 py-1 rounded-xl text-sm sm:text-lg transition-all duration-200 border border-amber-300/60
                                ${(clickedShaktis?.id === shaktis.id)
                                  ? 'bg-amber-600 text-white shadow-md shadow-amber-200' 
                                  : 'bg-white/90 text-amber-900/80'
                                }`}
                            onClick={()=>handleClickedShaktis(shaktis)}
                    >
                        {shaktis.displayName}
                    </button>
                ))}
            </div>
        )}
      <div>
        {isActive && clickedShaktis && (
            <div className='flex flex-wrap justify-center gap-1 w-full max-w-sm mx-auto mt-2'>
                {clickedShaktis['mantras'].map(divyashakti=>(
                    <button key={divyashakti.key}
                            className = {`px-2 rounded-full text-sm font-medium border border-amber-300/60
                                      ${(clickedDivyaShaktis?.key === divyashakti.key)
                                      ?'bg-amber-600/80 text-white border-amber-700 shadow-md shadow-amber-600/20 shadow-lg'
                                      :'text-amber-800/70 bg-white border-amber-200 shadow-sm active:bg-stone-100 md:hover:bg-stone-50'
                                      }`}
                            onClick={()=>handleClickedDivyaShaktis(divyashakti)}
                    >
                        {divyashakti.key}
                    </button>
                ))}
            </div>
        )}
      </div>
      {isActive && clickedShaktis && clickedDivyaShaktis && (
        <div className='max-w-sm mx-auto'>
          <DivyasSaadhana
            clickedDivyaShaktis={clickedDivyaShaktis}
          />
        </div>
      )}
    </div>
  )
}

export default DivyaShakti

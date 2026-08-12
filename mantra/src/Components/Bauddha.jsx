import React, { useContext, useEffect, useState } from 'react'
import { ClickedContext } from '../App'
import { buddhaMantras } from './Data';
import BauddhaSaadhana from './BauddhaSaadhana';

const Bauddha = () => {
  const{activeSection,toggleSection}=useContext(ClickedContext);
  const[clickedBud,setClickedBud]=useState(null);
  const[clickedBudd,setClickedBudd]=useState(null);

  const isActive = activeSection === 'buddhas';

  const handleClickedBuddha = (bud) => {
    setClickedBud(prev=>prev===bud?null:bud)
    setClickedBudd(null);
  }

  const handleClickedBuddhas = (budd) => {
    setClickedBudd(prev=> prev===budd?null:budd);
}

  const onToggle = () => {
    toggleSection('buddhas')
  }

  useEffect(()=>{
    if(!isActive){
      setClickedBud(null);
      setClickedBudd(null);
    }
  },[isActive]);

  return (
    <div style={{ fontFamily: "'Yatra One', serif" }} 
         className='w-full max-w-4xl mx-auto flex flex-col items-center mt-2'
    >
        <button className={`px-6 py-1 rounded-xl text-lg shadow-sm active:scale-95 transition-all duration-150 tap-highlight-transparent border
                        ${isActive 
                        ? 'bg-amber-600 text-white border-amber-600 shadow-amber-200' 
                        : 'text-amber-800 bg-amber-50/50 border-amber-200 active:bg-amber-100 md:hover:bg-amber-50'
                        }`}
                onClick={onToggle}
        >
            बुद्ध मार्ग 
        </button>
        <div className='w-full'>
          {isActive && (
            <div className='w-full border-stone-100 rounded-lg p-4 sm:p-6 text-center'>
              <div className='flex flex-wrap justify-center gap-1'>
                {buddhaMantras.map(bud=>(
                  <button key={bud.id}
                      className={`px-2 rounded-xl text-sm sm:text-lg transition-all duration-200 border border-amber-300/60
                                ${(clickedBud?.id === bud.id)
                                  ? 'bg-amber-600 text-white shadow-md shadow-amber-200' 
                                  : 'bg-white/90 text-amber-900/80'
                                }`}
                      onClick={()=>handleClickedBuddha(bud)}
                  >
                    {bud.displayName}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
        <div>
          {isActive && clickedBud &&(
              <div className='flex flex-wrap justify-center gap-1 w-full max-w-sm mx-auto mt-2'>
                {clickedBud['mantras'].map(budd=>(
                  <button key={budd.key}
                          onClick={()=>handleClickedBuddhas(budd)}
                          className={`px-2 rounded-full text-xs border border-amber-300/60
                                    ${(clickedBudd?.key === budd.key)
                                      ?'bg-amber-600/80 text-white border-amber-700 shadow-md shadow-amber-600/20 shadow-lg'
                                      :'text-amber-800 bg-white border-amber-200 shadow-sm active:bg-stone-100 md:hover:bg-stone-50'
                                    }`}
                  >
                    {budd.key}
                  </button>
                ))}
              </div>
          )}
        </div>
        {isActive && clickedBud && clickedBudd && (
          <div className='max-w-sm mx-auto'>
            <BauddhaSaadhana 
              clickedBudd={clickedBudd}
            />
          </div>
        )}
    </div>
  )
}

export default Bauddha

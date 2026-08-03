import React, { use, useContext, useEffect, useState } from 'react'
import { ClickedContext } from '../App'
import { avataras } from './Data';
import AvatarSaadhana from './AvatarSaadhana';

const Avataras = () => {
  const{activeSection,toggleSection}=useContext(ClickedContext);
  const[clickedAvtarLabel,setClickedAvtarLabel]=useState(null);
  const[clickedAvtarName,setclickedAvtarName]=useState(null);

  const isActive = activeSection === 'avatars';

  const handleClick = (avtarLabel) => {
    if(!isActive) toggleSection('avatars');
    setClickedAvtarLabel(prev=>prev===avtarLabel?null:avtarLabel);
    setclickedAvtarName(null);
  }

  const handleClickedLabel = (avtarName) => {
    setclickedAvtarName(prev=>prev===avtarName?null:avtarName);
  }

  useEffect(()=>{
    if(!isActive) {
      setClickedAvtarLabel(null);
      setclickedAvtarName(null);
    }
  },[isActive]);

  return (
    <div style={{ fontFamily: "'Yatra One', serif" }}
         className='w-full max-w-sm mx-auto px-4 py-6 selection:bg-amber-200'
    >
      <div className='flex flex-wrap justify-center gap-2'>
        {avataras.map((avtarLabel=>(
          <button key={avtarLabel.id}
                  onClick={()=>handleClick(avtarLabel)}
                  className={`px-6 py-1 rounded-xl text-lg shadow-md active:scale-95 transition-all duration-150 tap-highlight-transparent border
                      ${clickedAvtarLabel?.id === avtarLabel.id
                      ?'bg-amber-600 text-white border-amber-600 shadow-amber-200'
                      :'text-amber-800 bg-amber-50/50 border-amber-200 active:bg-amber-100 md:hover:bg-amber-50'
                    }`}
          >
            {avtarLabel.displayName}
          </button>
        )))}
      </div>
      <div className='transition-all duration-500 ease-in-out'>
        {isActive && clickedAvtarLabel && (
          <div className='flex flex-wrap justify-center gap-1 w-full max-w-sm mx-auto mt-2'>
            {clickedAvtarLabel['mantras'].map(avtarName=>(
              <button key={avtarName.key}
                      onClick={()=>handleClickedLabel(avtarName)}
                      className={`px-2 rounded-full text-sm font-medium border border-amber-300/60
                                ${clickedAvtarName?.key === avtarName.key
                                  ?'bg-amber-600/80 text-white border-amber-700 shadow-md shadow-amber-600/20 shadow-lg'
                                  :'text-amber-900/80 bg-white border-amber-200 shadow-sm active:bg-stone-100 md:hover:bg-stone-50'
                                }
                      `}
              >
                {avtarName.key}
              </button>
            ))}
          </div>
        )}
      </div>
      <div>
        {isActive && clickedAvtarLabel && clickedAvtarName && (
            <AvatarSaadhana 
                clickedAvtarName = {clickedAvtarName}
            />
        )}
      </div>
    </div>
  )
}

export default Avataras

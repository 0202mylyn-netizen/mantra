import React, { useContext, useState } from 'react'
import { devas } from './Data';
import { ClickedContext } from '../App';
import Devas33Saadhana from './Devas33Saadhana';

const Devas33 = () => {
    const[clickedDevas,setClickedDevas]=useState(null);
    const[clickedDeva,setClickedDeva]=useState(null);
    const{activeSection,toggleSection} = useContext(ClickedContext);

    const isActive = activeSection === 'devas';

    const onToggle = () => {
        toggleSection('devas');
    }

    if (!isActive && clickedDevas !== null) {
        setClickedDevas(null);
        setClickedDeva(null);
    }
    
    const handleClickedDevas = (dev) => {
        setClickedDevas(prev => prev?.id === dev.id ?null:dev);
        setClickedDeva(null);
    }

    const handleClickedDeva = (deva) => {
        setClickedDeva(prev=>prev === deva?null:deva)
    }

  return (
    <div style={{ fontFamily: "'Yatra One', serif" }} 
         className='w-full max-w-sm mx-auto flex flex-col items-center -mt-2'
    >
        <button className={`px-6 py-1 rounded-xl text-lg shadow-sm active:scale-95 transition-all duration-150 tap-highlight-transparent border
                        ${isActive 
                        ? 'bg-amber-600 text-white border-amber-600 shadow-amber-200' 
                        : 'text-amber-800 bg-amber-50/50 border-amber-200 active:bg-amber-100 md:hover:bg-amber-50'
                        }`}
                onClick={onToggle}
        >
            ३३ कोटी दिव्य देव
        </button>
        {isActive && (
            <div className='w-full border-stone-100 rounded-lg p-4 sm:p-6'>
                <div className='flex gap-1.5 justify-center'>
                    {devas.map(dev=>(
                        <button key={dev.id}
                                className={`px-1 py-1 text-sm rounded-xl whitespace-nowrap border text-center transition-all border border-amber-300/60
                                    duration-100 tracking-wide active:scale-95
                                    ${(isActive && clickedDevas?.id === dev.id)
                                        ? 'bg-amber-700/80 text-white shadow-md' 
                                        : 'bg-white/90 text-amber-900/80 active:bg-amber-100 md:hover:bg-amber-50'}
                                    `}
                                onClick={()=>handleClickedDevas(dev)}
                        >
                            {dev.displayName}
                        </button>
                    ))}
                </div>
            </div>
        )}
        {isActive && clickedDevas && (
            <div className='flex flex-wrap justify-center gap-1 w-full max-w-sm mx-auto mt-2'>
              {clickedDevas['mantras'].map(deva=>(
                <button key={deva.key}
                        onClick={()=>handleClickedDeva(deva)}
                        className={`px-2 rounded-full text-sm font-medium border border-amber-300/60
                        ${clickedDeva?.key===deva.key
                            ?'bg-amber-600/80 text-white border-amber-700 shadow-md shadow-amber-600/20 shadow-lg'
                            :'text-amber-900/80 bg-white border-amber-200 shadow-sm active:bg-stone-100 md:hover:bg-stone-50'
                        }`}
                >
                    {deva.key}
                </button>
              ))}
            </div>
        )}
        {isActive && clickedDevas && clickedDeva && (
            <div>
                <Devas33Saadhana clickedDeva = {clickedDeva}/>
            </div>
        )}
    </div>
  )
}

export default Devas33

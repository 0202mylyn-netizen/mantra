import React, { useContext, useEffect, useState } from 'react'
import { ClickedContext } from '../App'
import { durga } from './Data';
import DeveeSaadhana from './DeveeSaadhana';

const Devis = () => {
    const{activeSection,toggleSection}=useContext(ClickedContext);
    const[clickedDevee,setClickedDevee]=useState(null);
    const[clickedDeve,setClickedDeve]=useState(null);

    const isActive = activeSection === 'devis';

    const handleClickedDevee = (devee) => {
        setClickedDevee(prev=>prev===devee?null:devee);
        setClickedDeve(null);
    }

    const handleClickedDeve = (deve) => {
        setClickedDeve(prev=>prev===deve?null:deve);
    }

    const onToggle = ()=>{
        toggleSection('devis');
    }

    useEffect(()=>{
        if(!isActive){
            setClickedDevee(null);
            setClickedDeve(null);
        }
    },[isActive]);

  return (
    <div style={{ fontFamily: "'Yatra One', serif" }}
         className='w-full max-w-sm mx-auto px-4 py-6 -mt-9 selection:bg-amber-200'
    >   
        <button className={`block mx-auto px-4 items-center py-1 rounded-xl text-lg shadow-sm active:scale-95 transition-all duration-150 tap-highlight-transparent border
                        ${isActive 
                        ? 'bg-amber-600 text-white border-amber-600 shadow-amber-200' 
                        : 'text-amber-800 bg-amber-50/50 border-amber-200 active:bg-amber-100 md:hover:bg-amber-50'
                        }`}
                onClick={onToggle}
        >
            आदि पराशक्ति 
        </button>
      {isActive &&( 
      <div className='flex flex-wrap justify-center gap-2 sm:gap-3 mt-2'>
        {durga.map((devee=>(
            <button key={devee.id}
                    onClick={()=>handleClickedDevee(devee)}
                    className={`px-4 sm:px-6 py-1 rounded-xl text-sm sm:text-lg shadow-md active:scale-95 transition-all duration-150 tap-highlight-transparent border whitespace-nowrap
                        ${clickedDevee?.id === devee?.id
                        ? 'bg-amber-700/80 text-white border-amber-600 shadow-amber-200'
                        : 'bg-white/90 text-amber-900/80 border-amber-200 active:bg-amber-100 md:hover:bg-amber-50'
                        }`}
            >
                {devee.displayName}
            </button>
        )))}
      </div>
      )}
      <div className='transition-all duration-500 ease-in-out'>
        {isActive && clickedDevee && (
            <div className='flex flex-wrap justify-center gap-1 w-full max-w-sm mx-auto mt-2'>
                {clickedDevee['mantras'].map(deve=>(
                    <button key={deve.key}
                            onClick={()=>handleClickedDeve(deve)}
                            className={`px-2 rounded-full text-sm font-medium border border-amber-300/60
                                ${clickedDeve?.key===deve.key
                                    ?'bg-amber-600/80 text-white border-amber-700 shadow-md shadow-amber-600/20 shadow-lg'
                                    :'text-amber-900/80 bg-white border-amber-200 shadow-sm active:bg-stone-100 md:hover:bg-stone-50'
                                }`}
                    >
                        {deve.key}
                    </button>
                ))}
            </div>
        )}
      </div>
      <div>
        {isActive && clickedDevee && clickedDeve && (
            <DeveeSaadhana clickedDeve = {clickedDeve}
            />
        )}
      </div>
    </div>
  )
}

export default Devis

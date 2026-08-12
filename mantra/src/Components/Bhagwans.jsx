import React, { useContext, useEffect, useState } from 'react'
import { saadhana } from './Data';
import { ClickedContext } from '../App';
import BhagwanSaadhana from './BhagwanSaadhana';

const Bhagwans = () => {
    const[clickedBhagwan,setClickedBhagwan]=useState(null);
    const{activeSection,toggleSection}=useContext(ClickedContext);

    const isActive = activeSection === 'bhagwans';

    useEffect(()=>{
      if(!isActive){
        setClickedBhagwan(null);
      }
    },[isActive]);

    const onToggle = () => {
      toggleSection('bhagwans');
    }

    const handleClick = (bhagwan) => {
        if(!isActive) onToggle();   
        setClickedBhagwan(prev => prev === bhagwan ? null : bhagwan);
    } 

  return (
    <div style={{ fontFamily: "'Yatra One', serif" }} 
         className='w-full max-w-4xl mx-auto px-4 py-6  selection:bg-amber-200'>
            <div className='flex flex-wrap justify-center gap-3 sm:gap-6 mb-6'>
              {saadhana.map(bhagwan=>(
                <button className={`px-6 py-1 rounded-xl text-lg shadow-md active:scale-95 transition-all duration-150 tap-highlight-transparent border
                        ${isActive && clickedBhagwan?.id === bhagwan.id
                            ?'bg-amber-600 text-white border-amber-600 shadow-amber-200'
                            :'text-amber-800 bg-amber-50/50 border-amber-200 active:bg-amber-100 md:hover:bg-amber-50'
                        }`}
                        onClick={()=>handleClick(bhagwan)}
                        key={bhagwan.id}
                >
                            {bhagwan.displayName}
                </button>
              ))}
            </div>
      <div className='transition-all duration-500 ease-in-out'>
        {isActive && clickedBhagwan && (
            <div className='space-y-4 animate-fadeIn'>
                    <h1 className='text-center text-lg sm:text-2xl text-amber-750 font-medium tracking-wide border-b border-amber-100 pb-2'>
                        --- {clickedBhagwan.displayName} मंत्र --- 
                    </h1>
            </div>
        )}
      </div>
      {isActive && clickedBhagwan && (
        <div className='mt-2 animate-fadeIn max-w-sm mx-auto'>
          <BhagwanSaadhana clickedBhagwan={clickedBhagwan}
        />
        </div>
      )}
    </div>
  )
}

export default Bhagwans


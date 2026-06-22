import React, { useState } from 'react'
import { labels, saadhana } from './Data';
import Saadhana from './Saadhana';

const Bhagwans = ({isActive, onToggle}) => {
    const[clickedBhagwan,setClickedBhagwan]=useState(null);
    const[clickedLabel,setClickedLabel]=useState(null);

    const handleClick = (bhagwan) => {
        if(!isActive) onToggle();   
        setClickedBhagwan(prev => prev === bhagwan ? null : bhagwan);
        setClickedLabel(null);
    } 

    const handleClickedLabel = (labelId) => {
        setClickedLabel(prev => prev === labelId ? null: labelId)
    }

  return (
    <div style={{ fontFamily: "'Yatra One', serif" }} 
         className='w-full max-w-4xl mx-auto px-4 py-6  selection:bg-amber-200'>
            <div className='flex flex-wrap justify-center gap-3 sm:gap-6 mb-6'>
              {saadhana.map(bhagwan=>(
                <button className={`px-4 py-3 sm:py-2 font-bold rounded-lg border mt-1 text-lg sm:text-xl 
                        tracking-wider transition-all duration-300
                        ${clickedBhagwan?.id === bhagwan.id
                            ?'bg-amber-700 text-white border-amber-800 shadow-xl shadow-amber-800/40 scale-105 sm:scale-100'
                            :'text-amber-800/70 bg-white border-amber-200 shadow-xl shadow-amber-900/10'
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
                    <h1 className='text-center text-lg sm:text-2xl text-amber-700 font-medium tracking-wide border-b border-amber-100 pb-2'>
                        --- {clickedBhagwan.displayName} मार्ग --- 
                    </h1>
                <div className='flex flex-wrap justify-center gap-3 sm:gap-6'>
                    {labels.map(label=>(
                        <button key={label.key}
                                className={`flex-1 sm:flex-none text-center px-4 py-2 rounded-lg border text-base sm:text-xl font-bold 
                                            tracking-wider transition-all duration-300 active:scale-95
                                          ${clickedLabel === label.key
                                          ? 'bg-amber-600 text-white border-amber-700 shadow-md shadow-amber-600/20' 
                                          : 'text-amber-800/70 bg-white border-amber-200 shadow-sm hover:border-amber-300'
                                          }`}
                                onClick={()=>handleClickedLabel(label.key)}
                        >
                            {label.defaultDisplay}
                        </button>
                    ))}
                </div>
            </div>
        )}
      </div>
      {isActive && clickedBhagwan && clickedLabel && (
        <div className='mt-6 animate-fadeIn'>
          <Saadhana clickedBhagwan={clickedBhagwan}
                    clickedLabel={clickedLabel}
        />
        </div>
      )}
    </div>
  )
}

export default Bhagwans


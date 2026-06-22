import React, { useEffect, useState } from 'react'
import ShuvaMantra from './ShuvaMantra';

const Header = () => {
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    const interval = setInterval(() => {
      setIsVisible(prev => !prev);
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className='w-full flex justify-center p-4 `bg-gradient-to-br` from-amber-50 via-orange-50 to-stone-100'>
      <div className='relative w-full max-w-sm bg-white/40 backdrop-blur-md rounded-2xl border border-amber-100/50 
           shadow-xl shadow-amber-900/10 overflow-hidden'>
        
        {/* Top Border Symbols: Uses opacity for a smooth fade instead of snapping in/out of existence */}
        <div 
          style={{ fontFamily: "'Yatra One', serif" }}
          className={`absolute top-2 left-0 w-full text-center text-xs font-bold text-amber-800/70 tracking-widest leading-none transition-opacity duration-500 whitespace-nowrap overflow-hidden px-4 ${
            isVisible ? 'opacity-100' : 'opacity-0'
          }`}
        >
          ॐ ॐ ॐ ॐ ॐ ॐ ॐ ॐ ॐ ॐ ॐ ॐ ॐ ॐ ॐ
        </div>

        {/* Added pt-8 to prevent the ॐ symbols from overlapping your h1 */}
        <header className='px-6 pb-6 pt-8 text-center'>
          <h1 
            style={{ fontFamily: "'Yatra One', serif" }}
            className='text-4xl sm:text-5xl md:text-6xl tracking-wider text-amber-800/70 font-bold drop-shadow-sm'
          >
            मंत्र
          </h1>
          
          <p 
            style={{ fontFamily: "'Yatra One', serif" }}
            className='text-lg sm:text-xl font-bold tracking-wider text-amber-800/70 mt-1'
          >
            प्रार्थना, साधना, भक्तिभावना
          </p>
          <ShuvaMantra/>

          {/* Decorative Divider */}
          <div className="flex justify-center items-center gap-2 mt-4">
            <div className="w-12 h-px bg-amber-300/50"></div>
            <div className="w-1 h-1 rounded-full bg-amber-400/50"></div>
            <div className="w-12 h-px bg-amber-300/50"></div>
          </div>
        </header>

      </div>
    </div>
  )
}

export default Header
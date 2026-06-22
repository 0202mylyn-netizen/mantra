import React, { useEffect, useRef, useState } from 'react'
import { labels } from './Data';

const Saadhana = ({ clickedBhagwan, clickedLabel }) => {
  const [clickedMantra, setClickedMantra] = useState(null);
  const [chantMantraCount, setChantMantrCount] = useState(1);
  const timerRef = useRef(null);
  const scrollContainerRef = useRef(null);

  // Auto-scroll to bottom when a new count is added
  useEffect(() => {
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollTo({
        top: scrollContainerRef.current.scrollHeight,
        behavior: 'smooth'
      });
    }
  }, [chantMantraCount]);

  const handleClickedMantra = (item) => {
    if (timerRef.current) {
      clearInterval(timerRef.current);
    }
    setClickedMantra(item);
    setChantMantrCount(1);

    timerRef.current = setInterval(() => {
      setChantMantrCount(prev => {
        if (prev >= 108) {
          clearInterval(timerRef.current);
          timerRef.current = null;
          return prev;
        }
        return prev + 1;
      });
    }, 3000);
  };

  useEffect(() => {
    return () => {
      if (timerRef.current) {
        clearInterval(timerRef.current);
      }
    }
  }, []);

  const stopMantra = () => {
    if (timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }
    setClickedMantra(null);
  }

  if (!clickedBhagwan || !clickedLabel) {
    if (timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }
    return null;
  }
  
  const active = labels.find(label => label.key === clickedLabel);

  return (
    <div className="relative p-4">
      {/* Main UI List Section */}
      <div className="max-w-md mx-auto">
        <p className="text-xl font-semibold mb-4 text-gray-800">{active?.defaultDisplay}</p>
        
        <div className="space-y-2">
          {clickedBhagwan[clickedLabel]?.map((item, index) => (
            <div key={index} className="p-1">
              {clickedLabel === 'mantras' ? (
                <button 
                  className="w-full text-left p-3 rounded-lg border border-gray-200 bg-orange-50 hover:bg-orange-100 text-gray-700 font-medium shadow-sm transition-colors duration-200"
                  onClick={() => handleClickedMantra(item)}
                >
                  ✨ {item}
                </button>
              ) : (
                <div className="p-3 bg-gray-50 rounded-lg text-gray-700">{item}</div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Full-Page Overlay Section */}
      {clickedMantra && (
        <div className="fixed inset-0 w-screen h-screen bg-white z-50 flex flex-col p-6 overflow-hidden">
          
          {/* Sticky Counter Header */}
          <div className="text-center py-4 border-b border-gray-100 flex-shrink-0">
            <h4 className="text-2xl font-bold text-gray-800 tracking-wide">
              Mantra Counter
            </h4>
            <div className="mt-2 text-4xl font-black text-orange-600 animate-pulse">
              {chantMantraCount} <span className="text-lg font-normal text-gray-400">/ 108</span>
            </div>
          </div>
          
          {/* Scrollable Mantras List */}
          <div 
            ref={scrollContainerRef}
            className="flex-1 my-6 overflow-y-auto max-w-xl w-full mx-auto space-y-3 px-4 py-2"
          >
            {[...Array(chantMantraCount)].map((_, indx) => (
              <div 
                key={indx} 
                className={`p-3 rounded-xl border transition-all duration-300 flex items-start gap-3 ${
                  indx === chantMantraCount - 1 
                    ? 'bg-orange-50 border-orange-200 shadow-md scale-[1.01]' 
                    : 'bg-gray-50 border-gray-100 opacity-60'
                }`}
              >
                <span className="font-bold text-gray-400 min-w-[28px]">{indx + 1}.</span>
                <p className="text-lg text-gray-800 font-medium leading-relaxed">
                  {clickedMantra}
                </p>
              </div>
            ))}
          </div>
          
          {/* Sticky Action Footer */}
          <div className="text-center py-4 border-t border-gray-100 flex-shrink-0">
            <button 
              onClick={stopMantra}
              className="px-8 py-3 bg-red-600 hover:bg-red-700 text-white font-bold text-lg rounded-full shadow-lg hover:shadow-xl transform active:scale-95 transition-all duration-200"
            >
              रोक्नुहोस्
            </button>
          </div>
          
        </div>
      )}
    </div>
  )
}

export default Saadhana;
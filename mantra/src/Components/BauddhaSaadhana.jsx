import React, { useEffect, useRef, useState } from 'react'
import { AiOutlineClose } from 'react-icons/ai';
import { FaPause, FaPlay, FaUndo } from 'react-icons/fa';
import { useAuth } from './AuthContext';

const BauddhaSaadhana = ({clickedBudd}) => {
    const {authFetch} = useAuth();
    const[clickedMantra,setClickedMantra]=useState(null);
    const[text,setText]=useState([]);
    const[isPaused,setIsPaused]=useState(false);
    const[restartKey,setRestartKey]=useState(0);
    const countRef = useRef(0);
    const containerRef = useRef(null);
    const[toast,setToast]=useState(null);

    const showToast = (type,message)=>{
      setToast({type,message});
      setTimeout(()=>setToast(null),3500);
    };

    const saveMantraCountToBackend = async (mantraName, countValue) => {
      const token = localStorage.getItem('token');
      if(!token) {console.log('no user, not saved'); return;}
      try {
        const response = await authFetch('http://localhost:5000/api/mantra/increment',{
          method:'POST',
          headers: {'Content-Type':'application/json'},
          body: JSON.stringify({mantraName,count:countValue})
        });
        const data = await response.json();
        if(response.ok){
          showToast('success','साधना सुरक्षित भयो! १०८ जप सम्पन्न');
        } else {
          showToast('error', 'साधना सुरक्षित हुन सकेन, फेरि प्रयास गर्नुहोस्।')
        }
      } catch (error) {
        showToast('error', 'नेटवर्क समस्याले मंत्रलाई सुरक्षित गर्न सकिएन।')
      }
    }

    useEffect(()=>{
        if(!clickedMantra || isPaused || countRef.current>=108) return;
        const interval = setInterval(()=>{
            countRef.current++;
            setText(prev=>[...prev,`${countRef.current} - ${clickedMantra}`
            ])
            if(countRef.current >=108) {
              clearInterval(interval);
              saveMantraCountToBackend(clickedBudd.key,108);
            }
        },1000);
        return () => clearInterval(interval);
    },[isPaused,clickedMantra,restartKey]);

    useEffect(()=>{
        if(clickedMantra && text && containerRef.current && !isPaused){
            containerRef.current.scrollTo({
                top:containerRef.current.scrollHeight,
                behavior:'auto'
            })
        }
    },[text,isPaused,clickedMantra]);

    useEffect(()=>{
      setClickedMantra(null);
      setText([]);
      countRef.current=0;
    },[clickedBudd]);

    const handleClickedMantra = (item) => {
        countRef.current=0;
        setText([]);
        setClickedMantra(item);
        setIsPaused(false);
    } 

    const handleRestart = () => {
      countRef.current=0;
      setText([]);
      setIsPaused(false);
      setRestartKey(prev=>prev+1);
    }
    
    const handleClose = () =>{
      countRef.current=0;
      setText([]);
      setIsPaused(false);
      setClickedMantra(null);
    }

    const handleToggle=()=>{
        setIsPaused(prev=>!prev);
    }

     const isClose = countRef.current >=108 && text.length >=108;

  return (
    <div style={{ fontFamily: "'Yatra One', serif" }}
         className='w-full max-w-4xl mx-auto p-4 md:p-6'
    >
          {clickedBudd && (
            <h4 className='w-fit mx-auto text-amber-750'>
              --- {clickedBudd.key} मंत्र ---
          </h4>
          )}
      <div className='flex flex-col gap-2 md:gap-3'>
        {clickedBudd?.['slok']?.map((item,index)=>(
            <button key={index}
                    className='w-full text-center p-3 md:p-4 rounded-lg border border-orange-200 bg-orange-50 
                hover:bg-orange-100 text-amber-700 shadow-sm transition-all duration-200 
                active:scale-[0.98] focus:outline-none focus:ring-2 focus:ring-amber-500'
                    onClick={()=>handleClickedMantra(item)}
            >
                ✨ {item}
            </button>
        ))}
      </div>
      {clickedBudd && clickedMantra && (
        <div className='fixed inset-0 w-screen h-screen bg-white z-50 flex flex-col p-6 overflow-hidden'>
            <div className='text-center py-6 border-b border-gray-100 flex-shrink-0'>
                <h4 className='w-fit mx-auto text-2xl font-bold text-amber-800 tracking-wide border-b border-amber-600'>
                    --- {clickedBudd.key} मंत्र ---
                </h4>
            </div>
            <div ref={containerRef}
                 className='flex-1 my-6 overflow-y-auto max-w-xl w-full mx-auto space-y-3 px-4 py-2'>
                    {text.map((item,index)=>(
                        <p key={index}
                           className='text-lg md:text-xl text-center p-3 rounded-xl border border-orange-100 
                                bg-white font-medium text-amber-700 shadow-sm animate-fade-in'>
                            {item}
                        </p>
                    ))}
                 </div>
                 {isClose &&(
                    <p className='text-center text-sm max-w-4xl text-amber-800 my-4 animate-bounce'>
                       आफ्नो मंत्रको अभिलेखलाई सुरक्षित राख्न साइन अप गर्नुहोला |
                    </p>
                 )}
                 <div className='flex gap-4 justify-center text-center py-6 border-t border-gray-100 flex-shrink-0'>
                     {isClose?(
                       <button className='p-4 bg-amber-800 hover:bg-slate-600 
                               text-white rounded-md transition-colors focus:outline-none'
                               onClick={handleRestart}
                       >
                         <FaUndo size={20}/>
                       </button>
                     ):(
                     <button className={`p-4 text-sm font-bold tracking-wider rounded-md shadow-md transition-all duration-200 active:scale-105
                       ${isPaused
                         ?'bg-amber-800 hover:bg-slate-700 text-white'
                         :'bg-amber-600 hover:bg-slate-700 text-white'}`}
                         aria-label={isPaused?'Play':'Pause'}
                         disabled={countRef.current >=108}
                         onClick={handleToggle}
                     >
                       {isPaused?<FaPlay size={20}/>:<FaPause size={20}/>}
                     </button>
                     )}
                     <button className='p-4 bg-amber-800 hover:bg-slate-600 
                           text-white rounded-md transition-colors focus:outline-none'
                       onClick={handleClose}
                     >
                       <AiOutlineClose size={20}/>
                     </button>
                </div>
        </div>
      )}  
      {toast && (
        <div style={{ fontFamily: "'Yatra One', serif" }}
             className={`fixed bottom-12 sm:bottom-9 text-center left-1/2 -translate-x-1/2 z-[70] px-5 py-2.5 rounded-full shadow-lg text-xs sm:text-sm text-white pointer-events-none
              ${toast.type === 'success' ? 'bg-green-600' : toast.type === 'warning' ? 'bg-amber-600' : 'bg-red-600'}`}
        >
          {toast.message}
        </div>
      )}
    </div>
  )
}

export default BauddhaSaadhana

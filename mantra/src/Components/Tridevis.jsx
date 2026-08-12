import React, { useContext, useEffect, useState } from 'react'
import { devis } from './Data'
import Devisaadhana from './Devisaadhana';
import { ClickedContext } from '../App';

const Tridevis = () => {
    const [clickedDevis, setClickedDevis] = useState(null);
    const{activeSection,toggleSection} = useContext(ClickedContext);

    const isActive = activeSection === 'tridevis';

    const onToggle = () => {
        toggleSection('tridevis');
    }

    useEffect(()=>{
        if(!isActive && clickedDevis !== null) {
        setClickedDevis(null);
    }
    },[isActive,clickedDevis]);

    const handleClickedDevis = (devi) => {
        setClickedDevis(prev=>prev?.id===devi.id?null:devi)
    }

    return (
        <div style={{ fontFamily: "'Yatra One', serif" }} 
             className=' flex flex-col w-full items-center p-4 -mt-8'>
            <div className='flex justify-center w-full mb-6'>
                <button 
                    className={`px-6 py-1 rounded-xl text-lg shadow-sm active:scale-95 transition-all duration-150 tap-highlight-transparent border
                        ${isActive 
                        ? 'bg-amber-600 text-white border-amber-600 shadow-amber-200' 
                        : 'text-amber-800 bg-amber-50/50 border-amber-200 active:bg-amber-100 md:hover:bg-amber-50'
                        }`}
                    onClick={onToggle}
                >
                    त्रिदेवी
                </button>
            </div>

            <div className='w-full max-w-sm flex flex-col gap-4 -mt-6'>
                {isActive && (
                    <div className='grid grid-cols-3 gap-2 p-2 backdrop-blur-md rounded-2xl'>
                        {devis.map(devi => {
                            return (
                                <button 
                                    key={devi.id}
                                    onClick={()=>handleClickedDevis(devi)}
                                    className={`px-2 py-1 rounded-xl font-medium transition-all duration-200 border border-amber-300/60
                                        ${(clickedDevis?.id === devi.id)
                                            ? 'bg-amber-700/80 text-white shadow-md shadow-amber-200' 
                                            : 'bg-white/90 text-amber-900/80'}`}
                                >
                                    {devi.displayName}
                                </button>
                            );
                        })}
                    </div>
                )}

                {isActive && clickedDevis && (
                    <div className='text-center'>
                            <h3 className=' text-amber-750s'>--- {clickedDevis.displayName} {clickedDevis.label} ---</h3>
                        <div className='text-amber-900/90'>
                            <Devisaadhana clickedDevis={clickedDevis}
                            />
                        </div>
                    </div>
                )}
            </div>
        </div>
    )
}

export default Tridevis
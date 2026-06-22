import React, { useState } from 'react'
import { devis } from './Data'
import Devisaadhana from './Devisaadhana';

const Tridevis = ({ isActive, onToggle }) => {
    const [clickedDevis, setClickedDevis] = useState(null);

    return (
        <div style={{ fontFamily: "'Yatra One', serif" }} className='flex flex-col w-full items-center p-4 -mt-8'>
            <div className='flex justify-center w-full mb-6'>
                <button 
                    className={`px-6 py-1 rounded-xl text-lg transition-all duration-300 border
                        ${isActive ? 'bg-amber-600 text-white' : 'text-amber-800/70 bg-white'}`}
                    onClick={onToggle}
                >
                    त्रिदेवी
                </button>
            </div>

            <div className='w-full max-w-sm flex flex-col gap-4'>
                {isActive && (
                    <div className='grid grid-cols-3 gap-2 p-2 bg-stone-100/50 backdrop-blur-md rounded-2xl border border-amber-100/30'>
                        {devis.map(devi => {
                            const isDeviActive = clickedDevis?.id === devi.id;
                            return (
                                <button 
                                    key={devi.id}
                                    onClick={() => setClickedDevis(prev => prev?.id === devi.id ? null : devi)}
                                    className={`px-2 py-3 rounded-xl font-bold text-sm transition-all duration-200
                                        ${isDeviActive ? 'bg-amber-700/80 text-white' : 'bg-white/90 text-amber-900/80'}`}
                                >
                                    {devi.displayName}
                                </button>
                            );
                        })}
                    </div>
                )}

                {isActive && clickedDevis && (
                    <div className='w-full bg-white/60 backdrop-blur-md rounded-2xl border p-5 animate-fade-in'>
                        <div className='text-center mb-3'>
                            <h3 className='text-xl font-bold text-amber-800/90'>{clickedDevis.label}</h3>
                        </div>
                        <div className='text-amber-900/90'>
                            <Devisaadhana clickedDevis={clickedDevis}/>
                        </div>
                    </div>
                )}
            </div>
        </div>
    )
}

export default Tridevis
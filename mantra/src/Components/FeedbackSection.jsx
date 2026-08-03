import React, { useContext } from 'react'
import { ClickedContext } from '../App'
import Form from './Form';

const FeedbackSection = () => {
    const{activeSection,toggleSection}=useContext(ClickedContext);

    const isActive = activeSection === 'feedback';

    const onToggle = () => {
        toggleSection('feedback');
    }

  return (
    <div style={{ fontFamily: "'Yatra One', serif" }}>
      <div className="flex justify-center items-center gap-2 mt-4">
            <div className="w-30 h-px bg-amber-500"></div>
            <div className="w-1 h-1 rounded-full bg-amber-900"></div>
            <div className="w-30 h-px bg-amber-500"></div>
          </div>
        <div className='flex flex-col justify-center items-center mt-2'>
            <h4 className='text-amber-600 text-sm'>सदा भगवानको मार्गमा रहन </h4>
            <button className='px-2 shadow-sm shadow-amber-400 rounded-lg bg-orange-400 text-white hover:bg-orange-100'
                onClick={onToggle}
            >
                सदस्य बन्नुहोस्
            </button>
        </div>
        {isActive && (
            <Form
                onClose={onToggle}
            />
        )}
    </div>
  )
}

export default FeedbackSection

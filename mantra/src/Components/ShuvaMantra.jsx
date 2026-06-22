import React from 'react'

const ShuvaMantra = () => {
    const currentTime =  new Date().getHours();
    
  return (
    <div style={{ fontFamily: "'Yatra One', serif" }} className='text-sm'>
      {currentTime >= 4 && currentTime <= 7?(<p className="text-amber-600/90 text-center tracking-wide">ॐ श्रीं गं सौभाग्य गणपतये बरबर्द सर्व जनम में बाशमान्य नमः|</p>)
      :currentTime >= 8 && currentTime <=12?(<p className="text-amber-600/90 text-center tracking-wide">ॐ माने पद्मे हुं|</p>)
      :currentTime >= 13 && currentTime <=17?(<p className="text-amber-600/90 text-center tracking-wide">ॐ ग्रहणी सूर्याय नमः|</p>)
      :currentTime >= 18 && currentTime <= 22?(<p className="text-amber-600/90 text-center tracking-wide">ॐ नमः शिवाय|</p>)
      :(<p className="text-amber-600/90 text-center tracking-wide animate-fade-in-slow">ॐ हं हनुमते रुद्रातमकाय हुं फट|</p>)}
    </div>
  )
}

export default ShuvaMantra

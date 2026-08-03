import React, { useState, useEffect } from 'react';
import { AiOutlineUser, AiOutlineLogout, AiOutlineLogin } from 'react-icons/ai';
import Form from './Form';
import Dashboard from './Dashboard';
import { useAuth } from './AuthContext';

const Navbar = () => {
  const{
    user,token,showAuthForm,
    openAuthForm,closeAuthForm,
    handleLoginSuccess, handleLogout
  } = useAuth();

  const[showDashboard, setShowDashboard]=useState(false);
  const[welcomeMessage,setWelcomeMessage]=useState('');

  const onLoginSuccess = (userData,newToken) => {
    handleLoginSuccess(userData,newToken);
    setWelcomeMessage(`स्वागत छ, ${userData?.name || 'साधक'}!`);
    setTimeout(()=>setWelcomeMessage(''),4000);
  };

  return (
    <>
      <div 
        style={{ fontFamily: "'Yatra One', serif" }} 
        className="w-full flex justify-center items-center mt-3"
      >
        {user ? (
          <div className="flex items-center gap-1.5 sm:gap-2 bg-white/80 backdrop-blur-sm py-1 px-2.5 rounded-full border border-amber-200/60 shadow-sm transition-all">
            <button
              onClick={() => {
                setShowDashboard(prev=>!prev);
              }}
              className="flex items-center gap-1 cursor-pointer"
              title="मेरो साधना ड्यासबोर्ड"
            >
              <span className="text-[11px] sm:text-xs font-bold text-amber-950 max-w-[60px] sm:max-w-[100px] truncate">
                {user.name || 'साधक'}
              </span>
            </button>

            <div className="w-px h-3 bg-amber-200"></div>

            <button
              onClick={handleLogout}
              className="p-1 rounded-full text-red-500 hover:text-red-600 hover:bg-red-50 transition-colors active:scale-90 flex items-center justify-center"
              title="बाहिरिनुहोस्"
            >
              <AiOutlineLogout size={12} className="sm:size-[14px]" />
            </button>
          </div>
        ) : (
          <button
            onClick={openAuthForm}
            className='flex items-center gap-1 bg-amber-600/80  hover:bg-amber-500 active:scale-95 text-white sm:text-sm 
                      px-3 sm:px-4 rounded-xl shadow-md transition-all border border-orange-400/10 whitespace-nowrap'
          >
            <AiOutlineLogin size={12} className="sm:size-[14px]" />
            <span>साधनामा जोडिनुहोस्</span>
          </button>
        )}
      </div>
      {welcomeMessage && (
        <div
          style={{fontFamily:"'Yatra One', serif"}}
          className='fixed text-center top-38 left-1/2 -translate-x-1/2 z-[60] bg-gradient-to-r from-amber-600 to-orange-600 text-white 
                    px-3 py-2 rounded-full shadow-lg text-xs sm:text-sm animate-fadeIn pointer-events-none' 
        >
          {welcomeMessage}
        </div>
      )}
      {showAuthForm && (
        <div className="fixed inset-0 z-50 bg-slate/60 backdrop-blur-sm flex items-center justify-center p-2 sm:p-4 animate-fadeIn">
          <Form 
            onClose={closeAuthForm} 
            onLoginSuccess={onLoginSuccess} 
          />
        </div>
      )}
      {showDashboard && user && <Dashboard token={token} onClose={()=>setShowDashboard(false)}/>}
    </>
  );
};

export default Navbar;
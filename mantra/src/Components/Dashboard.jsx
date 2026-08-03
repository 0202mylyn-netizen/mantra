import React, { useEffect, useState } from 'react';
import { AiOutlineClose } from 'react-icons/ai';
import { useAuth } from './AuthContext';

const API_URL = 'http://localhost:5000';

const Dashboard = ({ onClose }) => {
  const {token,authFetch}=useAuth();
  const [progress, setProgress] = useState({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!token) {
      setLoading(false);
      return;
    }

    let isMounted = true;

    const fetchProgress = async () => {
      setLoading(true);
      setError(null);
      try {
        const response = await authFetch(`${API_URL}/api/mantra/progress`);
        const data = await response.json();
        if(!isMounted) return;
        if(response.ok){
          setProgress(data.mantraProgress || {});
        } else if (response.status !== 401) {
          setError(data.message || 'साधना विवरण लोड गर्न सकिएन।');
        }
      } catch (error) {
        if(isMounted) {
          setError('साधना विवरण लोड हुन सकेन।')
        }
      } finally {
        if(isMounted) setLoading(false);
      }
    };

    fetchProgress();

    return () => {
      isMounted = false;
    };
  }, [token]);

  if (!token) return null;
  const mantraEntries = Object.entries(progress);
  
  return (
    <div className='fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center p-2 sm:p-4 z-50'>
      <div
        style={{ fontFamily: "'Yatra One', serif" }}
        className='bg-white/95 backdrop-blur-md rounded-2xl border border-amber-100/60 shadow-2xl w-full max-w-2xl h-[90vh] sm:h-[85vh] flex flex-col relative'
      >
        <button
            onClick={onClose}
            className='absolute top-4 right-4 text-amber-800 hover:text-red-600 transition-colors p-1 z-10'
        >
          <AiOutlineClose size={20}/>
        </button>
        <div className="flex items-center justify-center gap-2 border-b border-amber-200/40 m-4">
          <h2 className="text-base font-bold text-amber-900 tracking-wide">मंत्र गणनाको प्रतिलेख</h2>
        </div>

        <div className="w-max mx-auto bg-gradient-to-r from-amber-600 to-orange-600 text-white rounded-xl p-3 flex items-center justify-between shadow-inner mb-4">
          <span className="text-xs font-medium">कुल सम्पन्न जप संख्याको अभिलेख</span>
        </div>

        <div className="space-y-3 max-h-60 overflow-y-auto pr-1">
          {mantraEntries.length === 0 ? (
            <p className="text-center text-xs text-amber-800/60 py-4">अहिलेसम्म कुनै मन्त्र जप गरिएको छैन।</p>
          ) : (
            mantraEntries.map(([mantraName,count])=>(
              <div key={mantraName}
                   className='flex items-center justify-center text-[11px] text-amber-950 py-2 border-b border-amber-100/50'>
                <span className="truncate max-w-[180px]">✨ {mantraName}</span>
                <span className="text-orange-700 font-bold">{count} पटक</span>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
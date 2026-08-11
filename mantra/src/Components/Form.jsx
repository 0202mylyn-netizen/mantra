import React, { use, useState } from 'react'
import { AiOutlineClose, AiOutlineMail } from 'react-icons/ai'

const Form = ({ onClose, onLoginSuccess }) => { 
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        password: '',
        confirmPassword: '',
    });
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const [success, setSuccess] = useState(false);
    const [isLogin, setIsLogin] = useState(false);

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        })
    }

    const handleClick = () => {
        setIsLogin(prev => !prev);
        setError('');
        setSuccess(false);
        setFormData({ name: '', email: '', password: '', confirmPassword: '' });
    }

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setLoading(true);
        if (!isLogin && formData.password !== formData.confirmPassword) {
            setError('पासवर्डहरू मिलेनन्। कृपया पुनः जाँच्नुहोस्।');
            setLoading(false);
            return;
        }

        const apiUrl = isLogin 
            ? `${import.meta.env.VITE_API_URL}/api/auth/login` 
            : `${import.meta.env.VITE_API_URL}/api/auth/signup`;

        const requestBody = isLogin
            ? { email: formData.email, password: formData.password }
            : { name: formData.name, email: formData.email, password: formData.password };

        try {
            const response = await fetch(apiUrl, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(requestBody),
            });
            
            const data = await response.json();
            
            if (!response.ok) {
                throw new Error(data.message || 'प्रक्रियामा समस्या आयो।')
            }

            if (data.token) {
                localStorage.setItem('token', data.token);
            }

            setSuccess(true);
            setFormData({ name: '', email: '', password: '', confirmPassword: '' });

            setTimeout(() => {
                if (onLoginSuccess) onLoginSuccess(data.user, data.token);
                if (onClose) onClose();
            }, 2000);

        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    }

    return (
        <div style={{ fontFamily: "'Yatra One', serif" }}
             className='fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center p-2 sm:p-4 z-50 overflow-y-auto'
        >
          <div className='bg-white p-5 sm:p-8 rounded-2xl shadow-2xl border border-orange-100 w-[95%] sm:w-full max-w-md relative max-h-[95vh] overflow-y-auto'>
            <button className='absolute top-4 right-4 text-amber-800 hover:text-red-600 transition-colors p-1'
                    onClick={onClose}
            >
                <AiOutlineClose size={20}/>
            </button>
            
            <div className='text-center mb-5 sm:mb-6 mt-2 sm:mt-0'>
                <span className='text-2xl sm:text-3xl text-orange-600 block mb-1'>
                    ॐ 
                </span>
                <h2 className='text-xl sm:text-2xl font-bold text-amber-900'>
                    {isLogin ? 'साधनामा लग-इन' : 'साधनामा जोडिनुहोस्'}
                </h2>
                <p className='text-xs sm:text-sm text-amber-700 mt-1'>
                    {isLogin 
                        ? 'आफ्नो साधनाको अभिलेख निरन्तर राख्न साइन इन गर्नुहोस्।' 
                        : 'आफ्नो साधनाको स्थायी अभिलेख राख्न साइन अप गर्नुहोस्।'}
                </p>
            </div>

            {error && <div className='bg-red-50 text-red-600 p-2.5 sm:p-3 rounded-lg text-xs sm:text-sm mb-4 border border-red-100 text-center'>{error}</div>}
            {success && <div className='bg-green-50 text-green-600 p-2.5 sm:p-3 rounded-lg text-xs sm:text-sm mb-4 border border-green-100 text-center'>
                {isLogin ? '🎉 लग-इन सफल भयो! स्वागत छ।' : '🎉 पञ्जीकरण सफल भयो! स्वागत छ।'}
            </div>}

            <form onSubmit={handleSubmit} className='space-y-3 sm:space-y-4'>
                {!isLogin && (
                    <div>
                        <label className='block text-[11px] sm:text-xs font-semibold text-amber-800 mb-1'>
                            पूरा नाम / FULL NAME
                        </label>
                        <input
                            type='text' name='name' required value={formData.name} onChange={handleChange}
                            className='w-full px-3 py-2 sm:px-4 sm:py-2.5 rounded-lg border border-orange-200 focus:outline-none focus:ring-2 focus:ring-orange-500 bg-orange-50/30 text-amber-900 text-xs sm:text-sm'
                            placeholder='शुभ नाम / name' 
                        />
                    </div>
                )}
                
                <div>
                    <label className='block text-[11px] sm:text-xs font-semibold text-amber-800 mb-1'>
                        इमेल / EMAIL
                    </label>
                    <input
                        type='email' name='email' required value={formData.email} onChange={handleChange}
                        className='w-full px-3 py-2 sm:px-4 sm:py-2.5 rounded-lg border border-orange-200 focus:outline-none focus:ring-2 focus:ring-orange-500 bg-orange-50/30 text-amber-900 text-xs sm:text-sm'
                        placeholder='example@mail.com'
                    />
                </div>
                <div>
                    <label className='block text-[11px] sm:text-xs font-semibold text-amber-800 mb-1'>
                        पासवर्ड / PASSWORD
                    </label>
                    <input
                        type='password' name='password' required value={formData.password} onChange={handleChange}
                        className='w-full px-3 py-2 sm:px-4 sm:py-2.5 rounded-lg border border-orange-200 focus:outline-none focus:ring-2 focus:ring-orange-500 bg-orange-50/30 text-amber-900 text-xs sm:text-sm'
                        placeholder='.........'
                    />
                </div>
                {!isLogin && (
                    <div>
                        <label className='block text-[11px] sm:text-xs font-semibold text-amber-800 mb-1'>
                            पासवर्ड पुष्टि गर्नुहोस् / REENTER PASSWORD
                        </label>
                        <input
                            type='password' name='confirmPassword' required value={formData.confirmPassword} onChange={handleChange}
                            className='w-full px-3 py-2 sm:px-4 sm:py-2.5 rounded-lg border border-orange-200 focus:outline-none focus:ring-2 focus:ring-orange-500 bg-orange-50/30 text-amber-900 text-xs sm:text-sm'
                            placeholder='.........'
                        />
                    </div>
                )}
                <button 
                    type='submit' 
                    disabled={loading}
                    className='w-full bg-amber-600 hover:bg-amber-700 text-white py-2.5 sm:py-3 px-4 rounded-lg 
                    shadow-md transition-all transform active:scale-[0.99] focus:outline-none focus:ring-2 
                    focus:ring-amber-500 disabled:bg-amber-400 text-xs sm:text-sm mt-2'
                >
                    {loading ? 'प्रक्रिया चल्दैछ...' : (isLogin ? 'लग-इन गर्नुहोस्' : 'साधनामा जोडिनुहोस्')}
                </button>
            </form>
            <div className='flex flex-col items-center mt-4 text-[11px] sm:text-xs text-amber-800'>
                {isLogin ? 'नयाँ खाता बनाउनुहोस्? ' : 'पहिले नै खाता छ? '} 
                <button className='text-orange-600 px-2 hover:underline bg-transparent border rounded-lg p-0 cursor-pointer ml-1'
                        onClick={handleClick}
                        type='button'
                >
                    {isLogin ? 'दर्ता गर्नुहोस् / Signup' : 'लग-इन/ Login'}
                </button>
            </div>

            <div className='mt-5 pt-3.5 border-t border-orange-100 flex flex-col items-center justify-center text-center'>
                <p className='text-[10px] sm:text-xs text-amber-700/80 mb-1.5 max-w-[90%]'>
                    सल्लाह र सुझाबको लागी हामीलाई सिधै ईमेल गर्नुहोस:  
                </p>
                <a 
                    href='mailto:support@yourdivyaSaadhan.com'
                    className='flex items-center gap-1.5 text-[11px] sm:text-xs text-orange-600 hover:text-orange-700 font-semibold transition-colors bg-orange-50 px-2.5 py-1.5 sm:px-3 rounded-full border border-orange-100 break-all'
                >
                    <AiOutlineMail size={14} className='flex-shrink-0'/> milbirrand@gmail.com
                </a>
            </div>
          </div>
        </div>
    )
}

export default Form
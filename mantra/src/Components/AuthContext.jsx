import React, { createContext, useContext, useEffect, useState } from 'react'

const AuthContext = createContext(); 

const API_URL = import.meta.env.VITE_API_URL;

export const AuthProvider = ({children}) => {
    const[token,setToken]=useState(null);
    const[user,setUser]=useState(null);
    const[showAuthForm,setShowAuthForm]=useState(false);

    useEffect(()=>{
        const savedToken = localStorage.getItem('token');
        if(!savedToken) return;

        const fetchUser = async () => {
            setToken(savedToken);
            try {
                const response = await fetch(`${API_URL}/api/auth/me`,{
                    headers: {Authorization: `Bearer ${savedToken}`}
                });
                const data = await response.json();
                if(data.success){
                    setUser(data.user);
                } else {
                    localStorage.removeItem('token');
                    setToken(null);
                    setUser(null);
                }
            } catch (error) {
                console.error('Fetch user error:', error);
                localStorage.removeItem('token');
                setToken(null);
                setUser(null);
            }
        };
        fetchUser();
    },[]);

    const openAuthForm = () => setShowAuthForm(true);
    const closeAuthForm = () => setShowAuthForm(false);

    const handleLoginSuccess = (userData,newToken) => {
        setUser(userData || {name:'साधक जी'});
        setToken(newToken);
        localStorage.setItem('token', newToken);
        setShowAuthForm(false);
    }
    const handleLogout = () => {
        localStorage.removeItem('token');
        setToken(null);
        setUser(null);
    };
    const authFetch = async (path, options = {}) => {
        const currentToken = localStorage.getItem('token');
        const response = await fetch(`${API_URL}${path}`,{
            ...options,
            headers: {
                ...(options.headers || {}),
                Authorization: `Bearer ${currentToken}`,
            },
        });
        if(response.status === 401) {
            handleLogout();
        }
        return response;
    };
    
  return (
    <AuthContext.Provider value={{
        user,token,showAuthForm, openAuthForm,
        closeAuthForm, handleLoginSuccess, handleLogout, authFetch
    }}>
        {children}
    </AuthContext.Provider>
  )
}

export const useAuth = () => useContext(AuthContext);

import React, { useEffect, useState } from "react";

function Testing1({userId}) {
  const[user,setUser]=useState(null);
  const[loading,setLoading]=useState(true);

  useEffect(()=>{
    setLoading(true);
    fetch(`https://jsonplaceholder.typicode.com/users/${userId}`)
      .then(response => response.json())
      .then(data=>{
        if(isActive) {
         setUser(data); 
        }
        setLoading(false);
      });
      return () => {
        isActive = false;
        console.log(`${userId} is running cleanup.`);
      };
  },[userId])

  
  return (
    <div className="text-center">
      <h2>User name: {user.name}</h2>
      <p>Email: {user.email}</p>
    </div>
  );
}



export default Testing1

import React from 'react'

const Devisaadhana = ({clickedDevis}) => {
  return (
    <div>
      {clickedDevis['mantras'].map((item,index)=>(
        <button key={index}>{item}</button>
      ))}
    </div>
  )
}

export default Devisaadhana
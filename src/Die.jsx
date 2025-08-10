import React from 'react'
// import './die.css'

function Die() {
    const roll = Math.floor(Math.random() * 6) + 1;
  return (
    <div>
      <h2 className='die'>die roll: {roll}</h2>
    </div>
  )
}

export default Die

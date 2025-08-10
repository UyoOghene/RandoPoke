import React from 'react'
import './App.css'
import './index.css'



function RandomPoke() {
    const rand = Math.floor(Math.random() * 151) + 1; 
  return (
    <div className='  flex flex-col items-center justify-center shadow-2xl rounded-lg p-4 bg-purple-100 w-1/2  '>
        <h1 className='text-2xl font-bold text-center'>Random Pokemon</h1>
        <h2 className='text-xl text-center'>#{rand}</h2>
        <img src={`https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${rand}.png`} className='w-[200px]' />
        <p className='text-center'>This is a random Pokemon from the first 151 Pokemon.</p>
        <button className='mt-4 bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 transition-colors duration-300' onClick={() => window.location.reload()}>Next Pokemon</button>
        <p className='text-sm text-gray-500 mt-2'>Click the button to get a new random Pokemon!</p>
    </div>
  )
}

export default RandomPoke

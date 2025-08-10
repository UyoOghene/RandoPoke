import './App.css'
import React from 'react'
// import ' ./index.css'
// import Die from './Die'
import RandomPoke from './RandomPoke'


import Diceroll from './Diceroll'


function App() {

  return (
    <>
      <div className='flex flex-col items-center justify-center h-screen bg-gradient-to-r from-purple-300 to-blue-300'>
        <RandomPoke />
        {/* <Diceroll />
        <Diceroll /> */}
      </div>
    </>
  )
}

export default App

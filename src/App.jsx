import { useState } from 'react'
import './App.css'
import Input from './components/Input'
import Output from './components/Output'

function App() {


  return (
    <div className='panel'>
      <div className='panel__title'>
        <p>SPLI</p>
        <p>TTER</p>
      </div>
    
      <div className='panel__content'>    
        <Input></Input>
        <Output></Output>
      </div>
    </div>
  )
}

export default App

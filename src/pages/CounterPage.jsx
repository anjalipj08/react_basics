import React from 'react'
import Button from 'react-bootstrap/esm/Button'
import { useState } from "react";
import './CounterPage.css'
import CounterDisplay from '../components/CounterDisplay';
function CounterPage() {

    const[batch,setBatch]=useState(["MEARN","PYTHON","JAVA",])

    const[counter,setCounter]=useState(0)

    const increment=()=>{
        setCounter(counter+1)
    }

    const decrement=()=>{
      if(counter>0){
        setCounter(counter-1)
      }
      else{
        setCounter(0)
      }
        
    }
    const reset=()=>{
      setCounter(0)
    }

  return (
    <div className='d1'>
        <h1 >Counter</h1>
        <h2>{counter}</h2>
        <Button className='btn' onClick={increment}>Increment</Button>
        <Button className='btn' onClick={decrement}>Decrement</Button>
        <Button className='btn' onClick={reset}>Reset</Button>
        
        <CounterDisplay count={counter} batch={batch}/>
    </div>
  )
}

export default CounterPage


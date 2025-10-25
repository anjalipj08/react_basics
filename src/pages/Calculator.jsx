import React from 'react'
import { useState } from 'react'
import './Calculator.css'

function Calculator() {
    const[display,setDisplay]=useState('')

    const displayNum=(num)=>{
        setDisplay(display+num)
    }
    
    const equal=()=>{
        console.log(eval(display));
        setDisplay(eval(display))
    }

    const allClear=()=>{
        setDisplay("")
    }
  
    const del=()=>{
        setDisplay(display.slice(0,-1))
    }

    return (
        <div>
            <h1 style={{textAlign:'center', margin:40}}>Calculator</h1>
            <div style={{backgroundColor:'lightpink', width:400, height:430, margin:'10px 450px' } }>
                <input  type="text" value={display} style={{width:300, height:60, margin:'30px 50px'}} />
                <div style={{margin:'5px 69px'}}>
                    <div>
                        <button onClick={()=>displayNum(7)}>7</button>
                        <button onClick={()=>displayNum(8)}>8</button>
                        <button onClick={()=>displayNum(9)}>9</button>
                        <button onClick={()=>displayNum('*')}>*</button>
                    </div>
                    <div>
                        <button onClick={()=>displayNum(4)}>4</button>
                        <button onClick={()=>displayNum(5)}>5</button>
                        <button onClick={()=>displayNum(6)}>6</button>
                        <button onClick={()=>displayNum('-')}>-</button>
                    </div>
                    <div>
                        <button onClick={()=>displayNum(1)}>1</button>
                        <button onClick={()=>displayNum(2)}>2</button>
                        <button onClick={()=>displayNum(3)}>3</button>
                        <button onClick={()=>displayNum('+')}>+</button>
                    </div>
                    <div>
                        <button onClick={allClear}>AC</button>
                        <button onClick={()=>displayNum(0)}>0</button>
                        <button onClick={()=>displayNum("/")}>/</button>
                        <button onClick={equal}>=</button>
                    </div>
                    <div>
                        <button onClick={del}>Del</button>
                    </div>
                </div>
                
            </div>
        </div>
    )
}

export default Calculator
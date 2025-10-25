import React, { useState } from 'react'

function DecimalConvertion() {
    const[num,setNum]=useState("")
    const[converted,setConverted]=useState("")

    const binary=()=>{
        const n= Number(num)
        console.log(n.toString(2));    
        setConverted(n.toString(2))
    }

    const octal=()=>{
        const n= Number(num)
        console.log(n.toString(8));  
        setConverted(n.toString(8))  
    }

    const hexa=()=>{
        const n= Number(num)
        console.log(n.toString(16));   
        setConverted(n.toString(16)) 
    }

    console.log(converted);
    

  return (
    <div style={{ border:'1px solid black', width:'500px', height:'300px', textAlign:'center', padding:'60px 2px', margin:'70px 350px'}}>
        <input onChange={(e)=>setNum(e.target.value)} type="text" placeholder='Enter a decimal number' style={{padding:'10px', width:'300px'}}/> <br /> <br />
        <p>Convert to:</p>
        <button onClick={binary}>Binary</button>
        <button onClick={octal}>Octal</button>
        <button onClick={hexa}>Hexadecimal</button> <br /><br />
        <h4>{converted}</h4>
    </div>
  )
}

export default DecimalConvertion
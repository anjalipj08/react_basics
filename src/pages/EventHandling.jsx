import React, { useState } from 'react'

function EventHandling() {

    const getAlert=()=>{
        alert("hello")
    }

    const getName=(name)=>{
        alert("hello "+ name)
    }

    const getEvent=(name,event)=>{
        console.log(event);
    }

    const [age,setAge]=useState(0)
    const getAge=(event)=>{
        console.log(event.target.value);
        setAge(event.target.value)
    }

    const[course,setCourse]=useState("")
    const getCourse=(event)=>{
        setCourse(event.target.value)
    }

  return (
    <div style={{textAlign:'center', height:450}}>
        <h2>EventHandling</h2>
        {/* Event HAndlers Without Parameter  */}
        <button onClick={getAlert}>ClickMe</button>

        {/* Event Handlers with parameters */}
        <button onClick={()=>getName("Anjali")}>ClickMe</button>

        {/* passing parameter+ acessing event object */}
        <button onClick={(e)=>getEvent("Anjali",e)}>ClickMe</button> <br/><br/>

        <input onChange={(e)=>getAge(e)} type="text" placeholder='Enter Your age'/>
        {age}   <br/><br/>

        <label>Select Your Course:</label>
        <select  onChange={(e)=>getCourse(e)} value={course} name="" id="" >
            <option value="" hidden>Select</option>
            <option value="PYTHON">PYTHON</option>
            <option value="MEARN">MEARN</option>
            <option value="JAVA">JAVA</option>
        </select>
        <p>Your Selected Course:{course}</p>
        
    </div>
  )
}

export default EventHandling
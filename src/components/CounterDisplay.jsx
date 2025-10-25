import React from 'react'

function CounterDisplay({count,batch}) {
    console.log(batch);
    
  return (
    <div>
        CounterDisplay:{count}
        {
            batch.map((item,index)=>(
                <p>{index} {item}</p>
            ))
        }
        
    </div>
  )
}

export default CounterDisplay
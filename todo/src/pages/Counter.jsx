import React, { useMemo, useState } from 'react'
import Button from './Button'

const Counter = () => {
    const [counter,setCounter]=useState(0)
    const [counterTwo,setCounterTwo]=useState(0)

    const inccounter=()=>{
        setCounter(counter +1)

    }
    const inccounterTwo=()=>{
        setCounterTwo(counterTwo+1)
    }

    const isEven =useMemo(()=>{
        let i=0;
        while(i<900000000){
            i++;
        }
        return counter%2===0
    },[counter])
  return (
    <div>
        <div>
            <h2>CounterOne:{counter}{" "} 
                <span>{isEven ? "Even":"odd"}</span>
            </h2>
         <button onClick={inccounter}>CounterOne</button>
        </div>
      <div>
        <h3>CounterTwo:{counterTwo}</h3>
        <button onClick={inccounterTwo}>CounterTwo</button>

      </div>
    </div>
  )
}

export default Counter


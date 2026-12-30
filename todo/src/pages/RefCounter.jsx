import React, { useRef, useState } from 'react'

const RefCounter = () => {
    const [counter,setCounter]=useState(0)
    const countref=useRef(0)
    // console.log(countref)

    function handle(){
        setCounter(counter+1)
    }

    const refCounter=()=>{
        countref.current++
        console.log(countref.current)

    }

  return (
    <div>
      <h1>counter:{counter}</h1>
      <h1>RefCounter:{countref.current}</h1>
<button onClick={handle}>Counter</button>
<button onClick={refCounter}>increase by ref</button>
    </div>
  )
}

export default RefCounter

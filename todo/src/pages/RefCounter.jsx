import React, { useRef, useState } from "react";
import { use } from "react";

const RefCounter = () => {
  const [time, setTimer] = useState(0);
  // const [counter,setCounter]=useState(0)
  // const countref=useRef(0)
  // // console.log(countref)

  // const inputref=useRef(null)
  // function inputHandler(){
  //   inputref.current.focus();
  // }
  // function handle(){
  //     setCounter(counter+1)
  // }

  // const refCounter=()=>{
  //     countref.current++
  //     console.log(countref.current)

  // }
let timeref=useRef(0)
  
  let interval;
  function start() {
    timeref.current = setInterval(() => {
      setTimer((prev=>prev+1));
    }, 1000);
  }

  function stop(){
    clearInterval(timeref.current)
    console.log("it worked")
  }

  return (
    <div className="container">
      {/* <h1>counter:{counter}</h1>
      // <h1>RefCounter:{countref.current}</h1>
<button onClick={handle}>Counter</button>
<button onClick={refCounter}>increase by ref</button> */}
      <h1>useRef Hook:</h1>
      {/* <input type='text' placeholder='type your name'
style={{padding:"11px",marginRight:"12px"}}
ref={inputref}/>
<button onClick={inputHandler}>Click me</button> */}

      <h1>Time:{time}s</h1>
      <div style={{ display: "flex", justifyContent: "center", gap: "10px" }}>
        <button onClick={start}>Start</button>
        <button onClick={stop}>Stop</button>
      </div>
    </div>
  );
};

export default RefCounter;

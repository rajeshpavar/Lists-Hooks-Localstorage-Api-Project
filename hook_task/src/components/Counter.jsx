import React, { useState } from 'react'
import 'bootstrap/dist/css/bootstrap.min.css';



function Counter() {
    const[num,setNum]=useState(0);
    const increment=()=>{
        setNum(num+1)
    }
    const decrement=()=>{
        setNum(num-1)
    }
  return (
    <>
      <div className="container text-center mt-5">
      <h1 className="mb-4">Counter: {num}</h1>
      <div className="d-flex justify-content-center gap-3">
        <button className="btn btn-success px-4" onClick={increment}>
          +
        </button>
        <button className="btn btn-danger px-4" onClick={decrement}>
          -
        </button>
      </div>
    </div>

    </>
   
  )
}

export default Counter
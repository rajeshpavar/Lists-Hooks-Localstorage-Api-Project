import React from 'react'
import { useSelector, useDispatch } from 'react-redux';
import { add,remove } from './CountSlicer';
import 'bootstrap/dist/css/bootstrap.min.css';



function Counter_redux() {
      const num = useSelector((state) => state.counter.num);
  const dispatch = useDispatch();

  return (
    <>
     <div className="container text-center mt-5">
        <h1>Redux-counter</h1>
      <h2 className="mb-4">Counter: {num}</h2>
      <div className="d-flex justify-content-center gap-3">
        <button className="btn btn-success px-4" onClick={() => dispatch(add())}>
          +
        </button>
        <button className="btn btn-danger px-4" onClick={() => dispatch(remove())}>
          -
        </button>
      </div>
    </div>

    </>
  )
}

export default Counter_redux
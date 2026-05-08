import React, { useState } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { increment, decrement, incrementByAmount } from './store/counterSlice'
import './App.css'

function App() {
//   const count = useSelector((state) => state.counter.value)
  const dispatch = useDispatch()
  const [amount, setAmount] = useState(0)

  return (
    <div className="app">
      <div className="container">
        <h1>Redux Practice App</h1>
        <div className="counter">
          {/* <h2>Counter: {count}</h2> */}
          <div className="buttons">
            {/* <button onClick={() => dispatch(increment())}>Increment</button>
            <button onClick={() => dispatch(decrement())}>Decrement</button> */}
          </div>
          <div className="custom-increment">
            {/* <input
              type="number"
              value={amount}
              onChange={(e) => setAmount(Number(e.target.value))}
              placeholder="Enter amount"
            />
            <button onClick={() => dispatch(incrementByAmount(amount))}>
              Add Amount
            </button> */}
          </div>
        </div>
      </div>
    </div>
  )
}

export default App


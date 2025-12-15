//  Create a simple counter application using Redux for state management. Implement 
// actions to increment and decrement the counter. 

import React from "react";
import { createStore } from "redux";
import { Provider, useDispatch, useSelector } from "react-redux";

const INCREMENT = "INCREMENT";
const DECREMENT = "DECREMENT";

const increment = () => ({ type: INCREMENT });
const decrement = () => ({ type: DECREMENT });


const initialState = { count: 0 };

const counterReducer = (state = initialState, action) => {
  switch (action.type) {
    case INCREMENT:
      return { ...state, count: state.count + 1 };
    case DECREMENT:
      return { ...state, count: state.count - 1 };
    default:
      return state;
  }
};


const store = createStore(counterReducer);

function Counter() {
  const count = useSelector((state) => state.count);
  const dispatch = useDispatch();

  return (
    <div style={{ padding: "20px" }}>
      <h2>Redux Counter: {count}</h2>

      <button onClick={() => dispatch(increment())}>
        + Increment
      </button>

      <button 
        onClick={() => dispatch(decrement())}
        style={{ marginLeft: "10px" }}
      >
        - Decrement
      </button>
    </div>
  );
}


export default function App() {
  return (
    <Provider store={store}>
      <Counter />
    </Provider>
  );
}
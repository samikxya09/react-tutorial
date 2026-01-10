import { useState } from 'react';
import User from '/User';
import './App.css';

function App() {
  const [count, setCount] = useState(0);

  return (
    <>
      <h1>Count </h1>
      <User />
      <button onClick={() => setCount(count + 1)}>Increment</button>
      <button onClick={() => setCount(count - 1)}>decrement</button>
      <button onClick={() => setCount(0)}>Reset</button>    
    </>
  );
}

export default App;

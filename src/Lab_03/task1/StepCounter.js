import React, { useState } from 'react';

const StepCounter = ({ initialValue = 0, step = 1 }) => {
  const [count, setCount] = useState(initialValue);
  const [history, setHistory] = useState([]);
  const [operationCount, setOperationCount] = useState(0);

  const handleUpdate = (isIncrement) => {
    const newValue = isIncrement ? count + step : count - step;
    setCount(newValue);
    setOperationCount(prev => prev + 1);
    setHistory(prev => [newValue, ...prev].slice(0, 5));
  };

  const reset = () => {
    setCount(initialValue);
    setHistory([]);
    setOperationCount(0); 
  };

  return (
    <div style={{ border: '1px solid black', padding: '10px', margin: '10px' }}>
      <h2>Count: {count}</h2>
      <p>Operations: {operationCount}</p>
      <button onClick={() => handleUpdate(true)}>Increment</button>
      <button onClick={() => handleUpdate(false)}>Decrement</button>
      <button onClick={reset}>Reset</button>
      
      <h4>History (Last 5):</h4>
      <ul>
        {history.map((val, idx) => <li key={idx}>{val}</li>)}
      </ul>
    </div>
  );
};

export default StepCounter;

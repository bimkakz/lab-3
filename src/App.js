import CounterApp from './Lab_03/task1/CounterApp';
import UserProfile from './Lab_03/task2/UserProfile';
import React, { useState } from 'react';

function App() {
  const [userId, setUserId] = useState(1);

  return (
    <div className="App">
      <CounterApp />
      <hr />
      <h1>Lab 3.2: User Profile</h1>
      <button onClick={() => setUserId(1)}>User 1</button>
      <button onClick={() => setUserId(2)}>User 2</button>
      <UserProfile userId={userId} />
    </div>
  );
}

export default App;
import React, { useState } from 'react';
import { Link } from 'react-router-dom';

function HomePage() {
  // const [count, setCount] = useState(0);
  // const startTimer = () => {
  //   setInterval(() => {
  //     setCount(count + 1);
  //   }, 500);
  // };
  return (
    <div>
      Home
      <Link to="user">User</Link>
      {/* <p>{count}</p>
      <button onClick={startTimer}>Start Timer</button> */}
    </div>
  );
}

export default HomePage;

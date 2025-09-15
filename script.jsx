import React from "react";
import ReactDOOM, { createRoot } from "react-dom/client";

// Wrong approch old way, not optimized

function Counter() {
  let count = 0;

  // Increment
  function Increment() {
     count = count+1;
    // console.log(`Count increase by:${count}`);
     document.querySelector('h1').innerText = `Count is ${count}`;
  }

  // Decrement
  function Decrement() {
     count = count-1;
    //console.log(`Count decreases by:${count}`);
    document.querySelector('h1').innerText = `Count is ${count}`;
  }

  return(
  <div className="container">
    <h1>Count is:{count}</h1>
    <button onClick={Increment}>Increment {count}</button>
    <button onClick={Decrement}>Decrement {count}</button>
  </div>
  )
}

// Render
const Reactroot = createRoot(document.getElementById("root"));
Reactroot.render(<Counter />);

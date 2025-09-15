import React, {useState} from 'react';
import ReactDOM, { createRoot } from 'react-dom/client';

// Counter fn component
function Counter(){

    // useState Hook
    let [count,setCount] = useState(0);

    // Increment fn
    function Increment(){
            count=count+1;
            setCount(count);  // "useState hook" kheta h jese hi count++ ho "setCount" call krein aur wo value bhi pass kr dein usme.
    }

    // Decrement fn
    function Decrement(){
        count=count-1;
        setCount(count);
    }

    return(
        <div className='container'>
            <h1>Count is: {count} </h1>
            <button onClick={Increment}>Increment {count}</button>
            <button onClick={Decrement}>Decrement {count}</button>
        </div>
    )
}

// Render
const Reactroot = createRoot(document.getElementById('root'));
Reactroot.render(<Counter/>);

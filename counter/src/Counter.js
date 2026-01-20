import React,{useState} from "react";

function Counter(){
    //var count = 0;
    const[count, setCount] = useState(0);

    return(
        <div>
            <h1>{count}</h1>
            <div>
                <button onClick={() => setCount(count + 1)}>INC</button>
                <button onClick={() => setCount(count - 1)}>DEC</button>
                <button onClick={() => setCount(0)}>RESET</button>
            </div>
        </div>
    );
} 

export default Counter;
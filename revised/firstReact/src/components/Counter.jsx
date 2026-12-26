import {React, useState} from 'react'

function Counter() {

    let [count, setCount]= useState(0)

    let increament =()=>{
        console.log("++")
        setCount(count+1)
    }
    let decreament =()=>{
        console.log("--")
        setCount(count-1)
    }

    return (
        <div>
            <h1>Conter: {count}</h1>
            <button onClick={increament}>Increament</button>
            <button onClick={decreament}>Decreament</button>
        </div>
    )
}

export default Counter

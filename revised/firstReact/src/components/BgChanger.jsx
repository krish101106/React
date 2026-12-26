import {React, useState} from 'react'



function Bg() {

    let [color, setColor]= useState("olive")

    let change=()=>{
        setColor("#" + Math.floor(Math.random() * 16777216)
                    .toString(16)
                    .padStart(6, "0"));
    }

    return (
        <div className="w-full h-screen duration-200" style={{backgroundColor: color}}>
            <button className="rounded-xl p-5 m-2 bg-black text-gray-500" onClick={change}>Change Colour</button>
        </div>


    )
    }

export default Bg

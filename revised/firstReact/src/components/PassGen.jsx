import { React, useCallback, useEffect, useRef, useState } from 'react'

function PassGen() {
    let [length, setLength] = useState(8)
    let [chAllowed, setChAllowed] = useState(false)
    let [numAllowed, setNumAllowed] = useState(false)
    let [pass, setPass] = useState("")

    let copyPass = useRef(null)

    let passwordGen = useCallback(() => {

        let str = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ"
        let ch = "!@#$%^&*()_+=-`~"
        let num = "0123456789"
        let p=""

        if (chAllowed) str += ch
        if (numAllowed) str += num

        for (let index = 0; index < length; index++) {
            let r = Math.floor(Math.random() * (str.length));
            p += str[r]
        }
        pass=p
        setPass(pass)
    } , [length, chAllowed, numAllowed, setPass])

    const copyPassToClip = useCallback(()=>{
        copyPass.current?.select()
        window.navigator.clipboard.writeText(pass)}, [pass])

    useEffect(()=>{passwordGen()}, [length, chAllowed, numAllowed, setPass])


    
return (
    <div className="min-h-screen bg-slate-900 flex items-center justify-center px-4">

        <div className="w-full max-w-lg">

            <h1 className="text-3xl font-bold text-white text-center mb-2">
                Password Generator
            </h1>

            <p className="text-slate-400 text-center mb-6">
                Generate a random password
            </p>

            <div className="bg-slate-800 rounded-2xl p-6 shadow-xl space-y-6">

                {/* Password and Copy Button */}
                <div className="flex gap-2">
                    <input
                        type="text"
                        value={pass}
                        placeholder="Password"
                        readOnly
                        className="w-full min-w-0 bg-slate-900 text-cyan-300 
                        font-mono text-lg px-4 py-3 rounded-lg 
                        border border-slate-700 outline-none"
                        ref={copyPass}
                    />

                    <button
                        //onClick={() => navigator.clipboard.writeText(pass)}
                        onClick={copyPassToClip }
                        className="bg-cyan-600 hover:bg-cyan-500 text-white 
                        font-medium px-5 py-3 rounded-lg 
                        transition-colors cursor-pointer"
                    >
                        Copy
                    </button>
                </div>

                {/* Password Length */}
                <div className="space-y-3">
                    <div className="flex justify-between items-center">
                        <label
                            htmlFor="length"
                            className="text-slate-300 font-medium"
                        >
                            Password length
                        </label>

                        <span className="text-cyan-300 font-bold text-lg">
                            {length}
                        </span>
                    </div>

                    <input
                        id="length"
                        type="range"
                        min={6}
                        max={100}
                        value={length}
                        onChange={(e) => setLength(Number(e.target.value))}
                        className="w-full h-2 bg-slate-700 rounded-lg 
                        accent-cyan-500 cursor-pointer"
                    />
                </div>

                <hr className="border-slate-700" />

                {/* Numbers */}
                <div className="flex items-center gap-3">
                    <input
                        id="number"
                        type="checkbox"
                        checked={numAllowed}
                        onChange={() => setNumAllowed(prev => !prev)}
                        className="w-5 h-5 accent-cyan-500 cursor-pointer"
                    />

                    <label
                        htmlFor="number"
                        className="text-slate-300 cursor-pointer"
                    >
                        Include numbers
                    </label>
                </div>

                {/* Special Characters */}
                <div className="flex items-center gap-3">
                    <input
                        id="character"
                        type="checkbox"
                        checked={chAllowed}
                        onChange={() => setChAllowed(prev => !prev)}
                        className="w-5 h-5 accent-cyan-500 cursor-pointer"
                    />

                    <label
                        htmlFor="character"
                        className="text-slate-300 cursor-pointer"
                    >
                        Include special characters
                    </label>
                </div>

            </div>
        </div>
    </div>
)

}

export default PassGen

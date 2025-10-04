import React, { useState } from 'react'
import search from "/icons/search.svg"
import { useStateContext } from '../context'

const Navbar = () => {
    const [input, setInput] = useState('')
    const {weather, location, setPlace} = useStateContext()
    
    const submitcity = () => {
        if (input.trim()) {
            setPlace(input)
            setInput('')
        }
    }

    return (
        <nav className='w-full p-4 sm:p-5 md:p-6 flex flex-col sm:flex-row justify-between items-center gap-4 sm:gap-6 backdrop-blur-md bg-white/10 rounded-lg sm:rounded-xl shadow-lg border border-white/20'>

            <div className='flex items-center gap-3'>
                
                <div className='w-10 h-10 sm:w-12 sm:h-12 bg-gradient-to-br from-blue-400 to-purple-500 rounded-full flex items-center justify-center shadow-lg'>
                    
                    <span className='text-xl sm:text-2xl'>🌤️</span>
                
                </div>

                <h1 className='font-black tracking-tight text-3xl sm:text-4xl lg:text-6xl bg-gradient-to-r from-gray-100 via-slate-300 to-gray-100 bg-clip-text text-transparent drop-shadow-[0_0_8px_rgba(255,255,255,0.4)]'>Weather App</h1>

            </div>

            <div className='relative w-full sm:w-auto'>
                
                <div className='bg-white/95 backdrop-blur-sm w-full sm:w-[16rem] md:w-[18rem] lg:w-[20rem] overflow-hidden shadow-xl rounded-full flex items-center p-3 gap-3 border-2 border-transparent hover:border-blue-400 focus-within:border-blue-500 transition-all duration-300 hover:shadow-2xl'>
                    
                    <div onClick={submitcity} className='cursor-pointer hover:scale-110 transition-transform duration-200 active:scale-95'>

                        <img src={search} alt="search" className='w-[1.3rem] h-[1.3rem] sm:w-[1.5rem] sm:h-[1.5rem]'/>
                    
                    </div>
                    
                    <input 
                        onKeyUp={(e) => {
                            if(e.key === 'Enter'){
                                submitcity()
                            }
                        }} 
                        type="text" placeholder='Search City...' className='focus:outline-none w-full text-[#212121] text-base sm:text-lg bg-transparent placeholder:text-gray-500' value={input} onChange={e => setInput(e.target.value)}/>

                    {input && (

                        <button onClick={() => setInput('')} className='text-gray-400 hover:text-gray-600 transition-colors duration-200 text-xl font-bold'>×</button>

                    )}
                </div>
            </div>
        </nav>
    )
}

export default Navbar
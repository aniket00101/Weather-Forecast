import React, { useEffect, useState } from 'react'
import sun from '/icons/sun.png'
import cloud from '/icons/cloud.png'
import fog from '/icons/fog.png'
import rain from '/icons/rain.png'
import snow from '/icons/snow.png'
import storm from '/icons/storm.png'
import wind from '/icons/windy.png'

const MiniCard = ({ time, temp, iconString }) => {
  const [icon, setIcon] = useState()
  
  useEffect(() => {
    if (iconString) {
      if (iconString.toLowerCase().includes('cloud')) setIcon(cloud)
      else if (iconString.toLowerCase().includes('rain')) setIcon(rain)
      else if (iconString.toLowerCase().includes('clear')) setIcon(sun)
      else if (iconString.toLowerCase().includes('thunder')) setIcon(storm)
      else if (iconString.toLowerCase().includes('fog')) setIcon(fog)
      else if (iconString.toLowerCase().includes('snow')) setIcon(snow)
      else if (iconString.toLowerCase().includes('wind')) setIcon(wind)
    }
  }, [iconString])

  return (
    <div className='backdrop-blur-xl bg-white/10 w-[8rem] sm:w-[9rem] md:w-[10rem] lg:w-[11rem] h-[8rem] sm:h-[9rem] md:h-[10rem] lg:h-[11rem] p-3 sm:p-4 flex flex-col rounded-xl shadow-lg border border-white/20 hover:shadow-2xl hover:scale-105 hover:bg-white/15 transition-all duration-300'>
      
      <p className='text-center text-xs sm:text-sm md:text-base font-semibold mb-1 truncate'>
        {new Date(time).toLocaleDateString('en', {weekday: 'long'}).split(" ")[0]}
      </p>
      
      <hr className='border-white/30 mb-2'/>
      
      <div className='w-full flex justify-center items-center flex-1'>
        
        <img src={icon} alt="weather" className='w-12 h-12 sm:w-14 sm:h-14 md:w-16 md:h-16 object-contain drop-shadow-lg hover:scale-110 transition-transform duration-300'/>
        
      </div>
      
      <p className='text-center font-bold text-base sm:text-lg md:text-xl mt-1'>{temp}&deg;C</p>
      
    </div>
  )
}

export default MiniCard
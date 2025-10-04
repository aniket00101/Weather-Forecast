import React, { useEffect, useState } from 'react'
import sun from '/icons/sun.png'
import cloud from '/icons/cloud.png'
import fog from '/icons/fog.png'
import rain from '/icons/rain.png'
import snow from '/icons/snow.png'
import storm from '/icons/storm.png'
import wind from '/icons/windy.png'

const WeatherCard = ({
  temperature,
  windspeed,
  humidity,
  place,
  heatIndex,
  iconString,
  conditions,
  datetime,
}) => {
  const [icon, setIcon] = useState(sun)
  const [currentTime, setCurrentTime] = useState(new Date())
  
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

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date())
    }, 60 * 1000)
    
    return () => clearInterval(timer)
  }, [])

  const formatDateTime = () => {
    const now = new Date()
    return {
      date: now.toDateString(),
      time: now.toLocaleTimeString('en-US', { 
        hour: '2-digit', 
        minute: '2-digit',
        hour12: true 
      })
    }
  }

  const { date, time } = formatDateTime()

  return (
    <div className='w-full max-w-[22rem] sm:w-[20rem] md:w-[22rem] lg:w-[24rem] h-auto backdrop-blur-xl bg-white/10 p-4 sm:p-5 md:p-6 rounded-2xl shadow-2xl border border-white/20 hover:shadow-3xl hover:border-white/30 transition-all duration-300 overflow-hidden'>
 
      <div className='flex w-full justify-center items-center gap-2 sm:gap-3 md:gap-4 mt-4 sm:mt-6 md:mt-8 mb-3 sm:mb-4'>
        
        <img src={icon} alt="weather_icon" className='w-14 h-14 sm:w-16 sm:h-16 md:w-20 md:h-20 lg:w-24 lg:h-24 drop-shadow-2xl hover:scale-110 transition-transform duration-300'/>

        <p className='font-bold text-3xl sm:text-4xl md:text-5xl lg:text-6xl flex justify-center items-center bg-gradient-to-br from-yellow-200 to-orange-300 bg-clip-text text-transparent'>{temperature}&deg;C</p>

      </div>

      <div className='font-bold text-center text-base sm:text-lg md:text-xl lg:text-2xl mb-3 sm:mb-4 px-2 truncate'>{place}</div>

      <div className='w-full flex flex-col sm:flex-row justify-between items-center gap-1 sm:gap-0 mt-3 sm:mt-4 bg-white/5 rounded-lg p-2 sm:p-3'>
        
        <p className='flex-1 text-center text-xs sm:text-sm md:text-base font-medium truncate px-1'>{date}</p>
        
        <div className='hidden sm:block w-px h-6 bg-white/30'></div>
        
        <p className='flex-1 text-center text-xs sm:text-sm md:text-base font-medium truncate px-1'>{time}</p>
      
      </div>

      <div className='w-full flex flex-col sm:flex-row justify-between items-center mt-3 sm:mt-4 md:mt-5 gap-2 sm:gap-3'>
        
        <div className='w-full sm:flex-1 text-center p-2 sm:p-3 md:p-4 font-bold bg-gradient-to-br from-blue-500 to-blue-700 shadow-lg rounded-xl hover:shadow-xl hover:scale-105 transition-all duration-300'>
          
          <p className='text-xs sm:text-sm md:text-base mb-1'>💨 Wind Speed</p>
          
          <p className='font-normal text-base sm:text-lg md:text-xl lg:text-2xl'>{windspeed} km/h</p>
        
        </div>
        
        <div className='w-full sm:flex-1 text-center p-2 sm:p-3 md:p-4 font-bold bg-gradient-to-br from-green-500 to-green-700 shadow-lg rounded-xl hover:shadow-xl hover:scale-105 transition-all duration-300'>
        
          <p className='text-xs sm:text-sm md:text-base mb-1'>💧 Humidity</p>
        
          <p className='font-normal text-base sm:text-lg md:text-xl lg:text-2xl'>{humidity} gm/m&#179;</p>
        
        </div>
      </div>

      <div className='w-full p-2 sm:p-3 md:p-4 mt-3 sm:mt-4 md:mt-5 flex justify-between items-center bg-white/5 rounded-lg hover:bg-white/10 transition-colors duration-300'>

        <p className='font-semibold text-sm sm:text-base md:text-lg lg:text-xl flex items-center gap-2'>🌡️ Heat Index</p>

        <p className='text-sm sm:text-base md:text-lg lg:text-xl font-bold'>{heatIndex ? `${heatIndex}°C` : 'N/A'}</p>

      </div>

      <hr className='bg-white/30 border-white/30 my-2 sm:my-3'/>

      <div className='w-full p-2 sm:p-3 flex justify-center items-center sm:text-2xl md:text-2xl lg:text-4xl font-semibold text-center text-white text-3xl bg-clip-text break-words'>{conditions}</div>
    
    </div>
  )
}

export default WeatherCard
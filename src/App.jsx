import React from 'react'
import Navbar from './components/Navbar'
import { BackgroundLayout, MiniCard, WeatherCard } from './components'
import { useStateContext } from './context'

const App = () => {
  const {weather, location, values, place} = useStateContext();
  
  return (
    <div className="w-full min-h-screen text-white px-4 sm:px-6 md:px-8">
        <Navbar />
        <BackgroundLayout />
        
        <main className='w-full flex flex-col xl:flex-row flex-wrap gap-4 sm:gap-6 lg:gap-8 py-4 sm:py-6 px-[5%] sm:px-[8%] lg:px-[10%] items-center justify-center'>
        
          <div className='w-full sm:w-auto flex justify-center'>

            <WeatherCard place={location || place} windspeed={weather.wspd} humidity={weather.humidity} temperature={weather.temp} heatIndex={weather.heatindex} iconString={weather.conditions} conditions={weather.conditions} datetime={weather.datetime}/>

          </div>

          <div className='flex justify-center gap-3 sm:gap-4 lg:gap-6 xl:gap-8 flex-wrap w-full xl:w-[60%]'>
            {
              values?.slice(1, 7).map(curr => {
                return (
                  <MiniCard key={curr.datetime} time={curr.datetime} temp={curr.temp} iconString={curr.conditions}/>
                )
              })
            }
          </div>
        </main>
    </div>
  )
}

export default App
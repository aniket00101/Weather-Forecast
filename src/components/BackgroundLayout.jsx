import React from 'react'
import Rainy from '/images/Rainy.jpg'

const BackgroundLayout = () => {
    return (
        <img src={Rainy} alt="weather_image" className='h-screen w-full fixed left-0 top-0 -z-[10]'/>
    )
}

export default BackgroundLayout
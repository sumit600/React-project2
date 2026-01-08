import React from 'react'
import Desc from './Desc'
import Headphone from './Headphone'

const Home = () => {
  return (
    <div className='h-170 w-full bg-gray-300 rounded-3xl font-semiboldrelative'>
        <div className='h-full flex flex-col justify-center items-start px-14'>
            <h4 className='capitalize font-semibold text-3xl'>beats solo</h4>
            <h2 className='capitalize font-bold text-6xl '>wireless</h2>
            <h1 className='uppercase font-extrabold text-9xl text-white'>headphones</h1>
            <button className='capitalize bg-red-600 rounded-4xl px-6 py-2 text-white font-semibold'>shop by category</button>
        </div>
        <Headphone/>
        <Desc/>
    </div>
  )
}

export default Home
import React from 'react'
import 'remixicon/fonts/remixicon.css'

const Navbar = () => {
  return (
    <div className=' h-12 flex justify-between items-center px-12 capitalize font-serif '>
       <div className='flex gap-12'>
         <h2 className='capitalize text-red-500 font-extrabold text-2xl'>phlox</h2>
        <h3>home</h3>
        <h3>shop</h3>
        <h3>about us</h3>
        <h3>contact us</h3>
       </div>
       <div className='flex gap-5'>
        <h3>login</h3>
        <h3><i class="ri-search-line"></i></h3>
        <h3><i class="ri-shopping-bag-fill"></i></h3>
       </div>
    </div>
  )
}

export default Navbar
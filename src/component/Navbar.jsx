import React, { useState } from 'react'
import { FaBars, FaDumbbell, FaMoon, FaSun } from 'react-icons/fa'


const Navbar = ({ darkmode, setDarkmode }) => {
    const [navbar, setNavbar] = useState(false)
    const links = ['Home', 'Features', 'Pricing', 'Testimonials', 'Downloads']
  
  return (


    <nav  className={`w-full flex justify-between items-center py-6 px-[6vw] shadow-sm ${darkmode?' bg-black': 'bg-white'}`}>
      <div className='flex items-center gap-3'>
       <FaDumbbell className='text-2xl text-orange-400'/>
       <a href='/' className={`text-[20px] font-bold cursor-pointer hover:text-orange-400 ${darkmode? 'text-white' : 'text-black'}`}>Fitness Pro</a>
      </div>
      <div className='hidden md:flex gap-[2vw]'>
        {links.map((elm, index)=>(
            <a href='/' key={index} className={`font-semibold ${darkmode? 'text-neutral-300':'text-neutral-400'} hover:text-orange-400`}>{elm}</a>
         ))}
      </div>
      <div className='absolute top-6 right-[15vw] flex md:hidden'>
        <FaBars onClick={()=>{
            setNavbar(!navbar)
        }} className={`text-2xl absolute right-[5vw] border w-7 h-7 p-1 rounded-[7px] ${darkmode? 'text-neutral-300':'text-black '}`}/>
       {navbar && <div className={` relative top-10 right-1 flex flex-col border   ${darkmode ?'bg-black border-gray-400':'bg-neutral-400 border-gray-700 '}`}>
        {links.map((elm, index)=>(
            <a href='/' key={index} className={`cursor-pointer hover:text-orange-400 p-1 z-50 ${darkmode? 'text-white bg-black ':'text-black bg-white'}`}>{elm}</a>
        ))}
      </div>}
      </div>
      <div onClick={()=>{
        setDarkmode(!darkmode)
      }} className={`p-2 ${darkmode? 'bg-gray-600': 'bg-gray-300'} rounded-full cursor-pointer`}>
        {darkmode?
        <FaSun className='text-yellow-400'/>:
        <FaMoon />
     }
      </div>
    </nav>
  )
}

export default Navbar

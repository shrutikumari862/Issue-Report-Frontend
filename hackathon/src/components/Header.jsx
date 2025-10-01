import React from 'react'
import { Link } from 'react-router-dom'

export function Header() {
    

    return (
        <>
        <div className='bg-[#0a0a0b] h-[80px] flex  items-center'>
            <div className='p-15 flex justify-between w-full items-center'>

           <div className='text-5xl text-blue-400 flex gap-4 items-center'>
            <h1 className=' macondo-heading text-gray-200 font-extrabold text-[20px] sm:text-[30px] md:text-[35px]'>Issue Report</h1>
            <img src='https://cdn-icons-png.flaticon.com/512/9759/9759793.png' className='h-[50px] w-[60px]'></img>
           </div>

           <div className='flex gap-4 macondo-heading text-[5px] sm:text-[10px] md:text-[15px] text-amber-50 '>
             <Link to='/' >Home</Link>
             <Link to='/MyReports'>My-Reports</Link>
             <Link to='/My-Profile' >My-Profile</Link>
           </div>

           </div>
        </div>
        </>
    )
}

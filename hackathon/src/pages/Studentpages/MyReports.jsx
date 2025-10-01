import React from 'react'
import { Link } from 'react-router-dom'

export function MyReports() {
    

    return (
        <>
            <div className='bg-black w-full h-screen p-16'>

                <div className='flex justify-end'>
                    <Link to='reportIssue'><button className='text-amber-500 bg-green-200 p-5 rounded-4xl hover:bg-amber-300 hover:text-amber-50 cursor-pointer'>Report An Issue</button></Link>
                </div>


                <div className='flex flex-col p-7'>

                    <div className='bg-gray-900 w-full h-[160px] rounded-4xl border-1 border-amber-100 hover:scale-x-105 transition-transform duration-100 cursor-pointer flex gap-4 items-center overflow-scroll no-scrollbar p-2'>
                       <img className='w-[28%] h-full rounded-4xl border-2 border-amber-100 ' src='https://tse3.mm.bing.net/th/id/OIP.3JisDLCYmDB2HdWPBq0LFwHaFj?rs=1&pid=ImgDetMain&o=7&rm=3'></img>
                       <div className='p-2'>
                        <h1 className='text-amber-50'>description:</h1>
                        <p className='text-amber-900'>The switchboard in Classroom [number/name] is broken. The switches are loose/damaged and might be unsafe. Please inspect and repair soon.</p>
                        <h1 className='text-amber-50'>Location:</h1>
                        <p className='text-amber-900'>Block B, 2nd Floor, Classroom 203 (left side near windows)</p>
                       </div>

                       <div>
                        <Link to='/checkStatus'><button className='bg-green-200 rounded-4xl p-2 text-amber-600 hover:bg-amber-500 hover:text-amber-100 cursor-pointer'>check status</button></Link>
                       </div>


                    </div>




                </div>

            </div>
        </>
    )
}

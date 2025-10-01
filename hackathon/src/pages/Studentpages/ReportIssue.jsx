import React from 'react'
import { Link } from 'react-router-dom'

export function ReportIssue() {
    

    return (
        <>
            <div className='w-full h-screen bg-black flex justify-center items-center'>

                <div className='bg-gray-600 w-[80%] h-[80%] rounded-2xl overflow-scroll no-scrollbar p-4 border-2 border-amber-50 hover:scale-105 transition-transform duration-200 flex flex-col gap-2'>
                    <div className='w-[60%] h-[40%]'>
                    <h1 className='text-3xl text-amber-50'>Describe the issue :</h1>
                    <textarea className='bg-white rounded-3xl w-90 h-[30%] text-black p-6'></textarea>
                    </div>

                    <div >
                    <h1 className='text-3xl text-amber-50'>Where is it? Describe the location block number , class room number , or take help of the things kept around the place :</h1>
                    <textarea className='bg-white rounded-3xl w-90 h-[30%] text-black p-6'></textarea>
                    </div>

                    <div>
                        <h1 className='text-3xl text-amber-50'>Upload Image:</h1>
                        <input type='file' className='border-2 border-amber-100 rounded-2xl p-5 text-white'></input>
                    </div>



                    <div className='flex items-center justify-center m-3'>
                        <Link to='/reportSubmitted'><button className='bg-green-400 text-amber-900 p-2 rounded-3xl  hover:bg-amber-500 hover:text-amber-950 cursor-pointer'>Report</button></Link>
                    </div>
                </div>
               


                

            </div>
        </>
    )
}

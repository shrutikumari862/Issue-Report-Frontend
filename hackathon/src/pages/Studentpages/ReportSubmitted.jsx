import React from 'react'

export function ReportSubmitted() {
    

    return (
        <>
            <div className='h-screen w-full bg-black flex justify-center items-center'>

                <div className='border-2 border-amber-100 bg-black h-[70%] w-[70%] rounded-3xl p-6 flex flex-col justify-between items-center'>
                     <h1 className='text-3xl text-amber-50'>Your Report Has Been Submitted Successfully !! We Look Forward To solve It As Soon As Possible </h1>
                     <img src='https://i.pinimg.com/originals/70/a5/52/70a552e8e955049c8587b2d7606cd6a6.gif' className='rounded-full w-[50%]'></img>
                     <h1 className='text-blue-800 text-2xl'>Thanks For Reporting </h1>
                </div>

            </div>
        </>
    )
}

import React from 'react'
import { Link } from 'react-router-dom'

export function Login() {
    

    return (
        <>
             <div className='signUpBackrground w-full h-screen flex justify-center items-center'>
                 <h1>hello</h1>
                 <div class="bg-black/50 p-4 h-150 w-2xl border-2 border-amber-100 rounded-3xl">


                 <div className='flex justify-between'>
                    <div>
                      <h1 className='text-amber-50 text-4xl '>Login As Student</h1>
                      <p className='text-2xl text-amber-100'>Don't have an Account ?? <Link to='/signup' className='text-amber-400'>Sign up</Link></p>
                      </div>

                      <div className='flex flex-col text-sm text-white '>
                         <Link to='/adminLogin'>Login as Admin</Link>
                         <Link to='/workerLogin'>Login as Worker</Link>
                      </div>

                 </div>


                 <div className=' w-full relative top-17 left-17 overflow-scroll no-scrollbar flex flex-col'>
                   <form className='overflow-scroll no-scrollbar flex flex-col h-100'>
                      
                      <label htmlFor='Email'>
                        <input placeholder='Email' className='mt-4 border-2 border-amber-100 rounded-full p-5 text-xl text-blue-100 ' required></input>

                      </label>

                      <label htmlFor='Password'>
                        <input placeholder='Password' className='mt-4 border-2 border-amber-100 rounded-full p-5 text-xl text-blue-100 ' required></input>

                      </label>

                      

                      
                      

                      
                     

                    <div className='flex justify-center items-center'>
                     <Link to='/studentDashboard'><button type="submit" className='bg-green-100 rounded-full text-lg inline mt-7  w-auto p-4 text-amber-400 hover:bg-amber-400 hover:text-amber-50 cursor-pointer'>Submit</button></Link>
                    </div>
                   </form>


                 </div>


                 </div>
            </div>
        </>
    )
}

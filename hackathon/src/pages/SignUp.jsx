import React from 'react'
import { Link } from 'react-router-dom'

export function SignUp() {
    

    return (
        <>
            <div className='signUpBackrground w-full h-screen flex justify-center items-center'>
                 <h1>hello</h1>
                 <div class="bg-black/50 p-4 h-150 w-2xl border-2 border-amber-100 rounded-3xl">


                 <div>
                      <h1 className='text-amber-50 text-4xl '>Sign Up</h1>
                      <p className='text-2xl text-amber-100'>Already have an Account ?? <Link to='/login' className='text-amber-400'>Login</Link></p>

                 </div>


                 <div className=' w-full relative top-17 left-17 overflow-scroll no-scrollbar flex flex-col'>
                   <form className='overflow-scroll no-scrollbar flex flex-col h-100'>
                      <label htmlFor='user_name'>
                        <input placeholder='User Name' className=' mt-2 border-2 border-amber-100 rounded-full p-5 text-xl text-blue-100 ' required></input>

                      </label>
                      <label htmlFor='Email'>
                        <input placeholder='Email' className='mt-4 border-2 border-amber-100 rounded-full p-5 text-xl text-blue-100 ' required></input>

                      </label>

                      <label htmlFor='Password'>
                        <input placeholder='Password' className='mt-4 border-2 border-amber-100 rounded-full p-5 text-xl text-blue-100 ' required></input>

                      </label>

                      <label htmlFor='Phone'>
                        <input placeholder='Phone' className='mt-4 border-2 border-amber-100 rounded-full p-5 text-xl text-blue-100 ' required></input>

                      </label>

                      <label htmlFor='University'>
                        <select className='mt-4 border-2 border-amber-100 rounded-full p-5 text-xl text-blue-100 ' required>
                            <option>University</option>
                            <option>Amity University</option>
                        </select>

                      </label>

                      <label htmlFor='Role'>
                        <select className='mt-4 border-2 border-amber-100 rounded-full p-5 text-xl text-blue-100 ' required>
                            <option>Student</option>
                            <option>Admin</option>
                            <option>Worker</option>
                        </select>

                      </label>
                      

                      <label htmlFor='Profile_pic'>
                        <h1 className='mt-4 text-xl text-blue-100'>Profile Pic : </h1>
                        <input className='mt-4 border-2 border-amber-100 rounded-full p-5 text-xl text-blue-100 '
                         type="file"
                         id="profilePic"
                         name="profilePic"
                         accept="image/*"
                         />

                      </label>
                     

                    <div className='flex justify-center items-center'>
                     <Link to='/login'><button type="submit" className='bg-green-100 rounded-full text-lg inline mt-7  w-auto p-4 text-amber-400 hover:bg-amber-400 hover:text-amber-50 cursor-pointer'>Submit</button></Link>
                    </div>
                   </form>


                 </div>


                 </div>
            </div>
        </>
    )
}

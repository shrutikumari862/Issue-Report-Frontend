import React from "react";
import { Link } from "react-router-dom";


export default function AdminDashboard() {
    

    return (
        <div className="bg-black h-screen w-full ">
                

                <div className='flex flex-col  p-7'>

                   <Link to='/viewReport'> <div className='bg-gray-900 w-full h-[160px] rounded-4xl border-1 border-amber-100 hover:scale-x-105 transition-transform duration-100 cursor-pointer flex gap-4 items-center overflow-scroll no-scrollbar p-2 '>
                       <img className='w-[28%] h-full rounded-4xl border-2 border-amber-100 ' src='https://tse3.mm.bing.net/th/id/OIP.3JisDLCYmDB2HdWPBq0LFwHaFj?rs=1&pid=ImgDetMain&o=7&rm=3'></img>
                       <div className='p-2'>
                        <h1 className='text-amber-50'>description:</h1>
                        <p className='text-amber-900'>The switchboard in Classroom [number/name] is broken. The switches are loose/damaged and might be unsafe. Please inspect and repair soon.</p>
                        <h1 className='text-amber-50'>Location:</h1>
                        <p className='text-amber-900'>Block B, 2nd Floor, Classroom 203 (left side near windows)</p>
                       </div>

                       <div>
                        <Link to='/viewReport'><button className='bg-green-200 rounded-4xl p-2 text-amber-600 hover:bg-amber-500 hover:text-amber-100 cursor-pointer'>Update status</button></Link>
                       </div>


                    </div>
                    </Link>
                   </div>


        </div>
    );
}

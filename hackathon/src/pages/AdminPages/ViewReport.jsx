import { Link } from "react-router-dom";


export default function ViewReport() {
    

    return (
        <div className='h-screen w-full bg-black flex justify-center items-center '>

                <div className='h-[80%] w-[80%] bg-gray-600 rounded-4xl border-2 border-amber-100 hover:scale-x-110 transition-transform duration-500 flex flex-col overflow-scroll no-scrollbar justify-center items-center p-6 m-3'>

                    <div className='flex flex-col sm:flex-row gap-4'>
                     <div >
                        <div className="w-full flex justify-center items-center" >
                    <img src='https://tse3.mm.bing.net/th/id/OIP.3JisDLCYmDB2HdWPBq0LFwHaFj?rs=1&pid=ImgDetMain&o=7&rm=3' className='rounded-4xl h-[40%] '></img>
                        </div>
                    <div>
                        <h1 className='text-amber-50'>description:</h1>
                        <p className='text-amber-900'>The switchboard in Classroom [number/name] is broken. The switches are loose/damaged and might be unsafe. Please inspect and repair soon.</p>
                        <h1 className='text-amber-50'>Location:</h1>
                        <p className='text-amber-900'>Block B, 2nd Floor, Classroom 203 (left side near windows)</p>
                       </div>
                       </div>
                    </div>

                      <div className='flex flex-col justify-center items-center '>
                        <div className='text-2xl text-amber-100'>Update Status:</div>
                       <div className="flex items-center justify-center" >
                         <button className='bg-green-700 p-5 rounded-full text-amber-50'>Pending</button>
                         <img className="h-[10px]" src="https://www.vhv.rs/dpng/d/412-4126482_right-arrow-png-transparent-background-white-arrows-png.png"></img>
                         <Link to='/resolved'><button className='bg-orange-400 p-5 rounded-full text-amber-50 cursor-pointer hover:bg-amber-900 hover:text-white'>Resolved</button></Link>
                        </div> 
                      </div> 

                </div>
                

            </div>
    );
}

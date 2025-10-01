import React from 'react'
import { Link } from 'react-router-dom'

export function Hero() {
    

    return (
        <>
            <div className=' '>
                <div className='HerobackgroundImage relative pl-5 pr-5 '>

                  
                  <div className='p-20 relative top-20'>
                    
                        <h1 className='text-5xl  text-white '>Report Campus Issues. Get Them Resolved Faster.</h1>
                        <p className=' text-2xl text-gray-300'>Our platform lets students and staff easily report maintenance, safety, or administrative issues — and track their resolution in real time.</p>

                        <Link to='/signup'><button className='text-amber-50 bg-emerald-400 rounded-full p-4 mt-8 cursor-pointer hover:scale-110 transition-transform duration-200 hover:bg-emerald-600 hover:text-amber-200 '>Get Started</button>
                        </Link>
                    
                  </div>


                 <div className='flex flex-wrap  items-center justify-center gap-6 mt-50 '>


                    <div className='bg-black text-white h-70 w-70 rounded-4xl border-2 border-amber-100 hover:scale-110 transition-transform duration-200 p-4 overflow-y-scroll  no-scrollbar'>
                        <h1 className='text-2xl'>Maintenance Issues</h1>
                        <p className='text-amber-200'>Broken lights, leaky taps, clogged washrooms, damaged furniture, etc.</p>
                        <p className='text-amber-100'>
                           Problem: Students often don't know who to inform, and issues stay unresolved.
                        </p>
                        <p className='text-amber-50'>
                          How this app helps: Centralized reporting ensures quick attention from the maintenance team.
                        </p>
                    </div>


                    <div className='bg-black text-white h-70 w-70 rounded-4xl border-2 border-amber-100 hover:scale-110 transition-transform duration-200 p-4 overflow-y-scroll  no-scrollbar'>
                        <h1 className='text-2xl'>Safety Concerns</h1>
                        <p className='text-amber-200'>Poorly lit areas, unsafe infrastructure, suspicious activity, emergency hazards.</p>
                        <p className='text-amber-100'>
                           Problem: Unsafe conditions are often ignored or reported too late.
                        </p>
                        <p className='text-amber-50'>
                          How this app helps: Students can immediately flag safety concerns, and campus security can respond faster.
                        </p>
                    </div>


                    <div className='bg-black text-white h-70 w-70 rounded-4xl border-2 border-amber-100 hover:scale-110 transition-transform duration-200 p-4 overflow-y-scroll  no-scrollbar'>
                        <h1 className='text-2xl'>Administrative Problems</h1>
                        <p className='text-amber-200'>Registration delays, misplaced documents, errors in student records, timetable issues.</p>
                        <p className='text-amber-100'>
                          Problem: Students waste time following up through multiple channels.
                        </p>
                        <p className='text-amber-50'>
                          How this app helps: A structured reporting system ensures accountability and tracking.
                        </p>
                    </div>


                    <div className='bg-black text-white h-70 w-70 rounded-4xl border-2 border-amber-100 hover:scale-110 transition-transform duration-200 p-4 overflow-y-scroll  no-scrollbar'>
                        <h1 className='text-2xl'>Harassment or Discrimination Reports</h1>
                        <p className='text-amber-200'>Bullying, harassment, discrimination incidents.</p>
                        <p className='text-amber-100'>
                           Problem: Students may feel uncomfortable reporting in person.
                        </p>
                        <p className='text-amber-50'>
                          How this app helps: Anonymous or confidential reporting empowers students to speak up safely.
                        </p>
                    </div>




                    <div className='bg-black text-white h-70 w-70 rounded-4xl border-2 border-amber-100 hover:scale-110 transition-transform duration-200 p-4 overflow-y-scroll  no-scrollbar'>
                        <h1 className='text-2xl'>Feedback on Facilities</h1>
                        <p className='text-amber-200'>Cafeteria issues, lab equipment problems, library concerns, campus cleanliness.</p>
                        <p className='text-amber-100'>
                           Problem: Feedback is scattered and ignored.
                        </p>
                        <p className='text-amber-50'>
                          How this app helps: Aggregates feedback in one place for administration to act effectively.
                        </p>
                    </div>



                    <div className='bg-black text-white h-70 w-70 rounded-4xl border-2 border-amber-100 hover:scale-110 transition-transform duration-200 p-4 overflow-y-scroll  no-scrollbar'>
                        <h1 className='text-2xl'>Event or Campus Program Issues</h1>
                        <p className='text-amber-200'>Complaints about workshops, seminars, or events.</p>
                        <p className='text-amber-100'>
                           Problem: Mismanagement or lack of communication frustrates students.
                        </p>
                        <p className='text-amber-50'>
                          How this app helps: Tracks suggestions and complaints, improving future events.
                        </p>
                    </div>



                    <div className='bg-black text-white h-70 w-70 rounded-4xl border-2 border-amber-100 hover:scale-110 transition-transform duration-200 p-4 overflow-y-scroll  no-scrollbar'>
                        <h1 className='text-2xl'>Transparency & Accountability</h1>
                        
                        <p className='text-amber-100'>
                           Problem: Students often don't know if their complaints were addressed.
                        </p>
                        <p className='text-amber-50'>
                          How this app helps: Provides tracking of report status (“Received”, “In Progress”, “Resolved”), building trust.
                        </p>
                    </div>



                    <div className='bg-black text-white h-70 w-70 rounded-4xl border-2 border-amber-100 hover:scale-110 transition-transform duration-200 p-4 overflow-y-scroll  no-scrollbar'>
                        <h1 className='text-2xl'>Community Engagement</h1>
                        
                        <p className='text-amber-100'>
                           Problem: Students feel disconnected from campus administration.
                        </p>
                        <p className='text-amber-50'>
                          How this app helps: Encourages participation and collaboration to improve campus life collectively.
                        </p>
                    </div>



                 </div>

                  


                  

                </div>
            </div>
        </>
    )
}

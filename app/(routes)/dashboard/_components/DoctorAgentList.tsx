import { AIDoctorAgents } from '@/shared/list'
import React from 'react'
import DoctorAgentCard from './DoctorAgentCard'

function DoctorAgentList() {
  return (
    <div className='mt-10'>
        <h2 className='text-xl font-bold'>Ai Specialist Doctor agent</h2>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-8">
            {AIDoctorAgents.map((doctor,index)=>(
                <div key={index}>
                    <DoctorAgentCard doctorAgent={doctor}/>
                </div>
            ))}
        </div>


    </div>
  )
}

export default DoctorAgentList
import React from 'react'
import { doctorAgent } from './DoctorAgentCard'
import Image from 'next/image'

type props = {
    doctorAgent: doctorAgent,
    setSelectedDoctor:any,
    selectDoctor: doctorAgent
}
function SuggestedDoctorCard({doctorAgent,setSelectedDoctor,selectDoctor}:props) {
  return (
    <div className={`'flex flex-col items-center 
    border rounded-2xl shadow p-3 hover:border-blue-800 cursor-pointer' 
    ${selectDoctor?.id === doctorAgent?.id && 'border-blue-500'}
    `}

    // @ts-ignore
    
    onClick={()=>setSelectedDoctor(doctorAgent)}>
            <Image src={`/${doctorAgent?.image}`} alt={doctorAgent?.specialist} width={200} height={200} className='rounded-lg'/>
      
        <h2 className='font-bold text-sm text-center'>{doctorAgent?.specialist}</h2>
        <p className='text-xs text-center'>{doctorAgent?.description}</p>
    </div>
  )
}

export default SuggestedDoctorCard
import Image from 'next/image'
import React from 'react'
import { Button } from "@/components/ui/button"
import { IconArrowRight } from '@tabler/icons-react'

export type doctorAgent = {
    id:number,
    specialist:string,
    description:string,
    image:string,
    agentPrompt:string,
  voiceId?:string

}

type props = {
    doctorAgent: doctorAgent
}
function DoctorAgentCard({doctorAgent}:props) {
  return (
    <div className='border p-4 rounded-lg shadow hover:shadow-lg transition flex flex-col items-center gap-2 hover:cursor-pointer hover:transition-all'>
      <Image src={`/${doctorAgent.image}`} alt={doctorAgent.specialist} width={200} height={200} className='rounded-lg'/>
      <h2 className='font-bold mt-2'>{doctorAgent.specialist}</h2>
      <p className='text-sm text-gray-500'>{doctorAgent.description}</p>
      <Button className="w-full mt-2 px-5">Start<IconArrowRight/> </Button>
    </div>

  )
}
export default DoctorAgentCard
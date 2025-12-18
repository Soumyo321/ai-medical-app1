"use client"
import React, { useState } from 'react'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { DialogClose } from '@radix-ui/react-dialog'
import { ArrowRight, Key, Loader2 } from 'lucide-react'
import axios from 'axios'
import DoctorAgentCard, { doctorAgent } from './DoctorAgentCard'
import SuggestedDoctorCard from './SuggestedDoctorCard'
import { useRouter } from 'next/navigation'

function NewSymtomsDialog() {
  const [note, setNote] = useState<string>('');
  const [loading,setLoading] = useState(false);
    // loading = true;
  const [suggestedDoctor,setsuggestedDoctor] = useState<doctorAgent[]>();
  const [selectDoctor,setSelectedDoctor] = useState<doctorAgent>()
  const router = useRouter();
  // useRouter

  const OnClickNext = async()=>{
    setLoading(true);
    const result = await axios.post('/api/suggest-doctors',{
      notes:note
    });
    console.log(result.data);
    setsuggestedDoctor(result.data)
    setLoading(false);
  }
  const onStartConsultation = async () =>{
  setLoading(true);


  const result = await axios.post('/api/session-chat',{
    notes:note,
    selectedDoctor:selectDoctor
  })
  console.log(result.data);
  if(result.data?.sessionId){
    console.log(result.data.sessionId);
    router.push('/dashboard/medical-agent/'+result.data.sessionId);
    
  }
  setLoading(false);

  }
  return (
    <Dialog>
      <DialogTrigger>
        <Button className="mt-3">+Start a Consultantion</Button>
        
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Are you absolutely sure?</DialogTitle>
          <DialogDescription asChild>
            {!suggestedDoctor ? <div>
            
            <h2>type your symptomps and other details</h2>
            <Textarea placeholder='type your symtoms' className='mt-3 h-[200px]'
            onChange={(e)=>setNote(e.target.value)}
            />
            </div>:
            <div>
              <h2>Select the doctor</h2>
              <div className='grid grid-cols-3 gap-6'>
              {/* suggestedDoctor */}
              {
                suggestedDoctor.map((doctor,index)=>(
                  // @ts-ignore
                  <SuggestedDoctorCard doctorAgent={doctor} key={index}
                  setSelectedDoctor={()=> setSelectedDoctor(doctor)}
                  // @ts-ignore
                  selectDoctor = {selectDoctor}/>
                  // <DoctorAgentCard doctorAgent={doctor} key={index}/>
                ))
              }
            </div>
            
            </div>
            }
            
            
            
          </DialogDescription>
        </DialogHeader>
        <DialogFooter>
          {!suggestedDoctor ? <Button disabled={!note || loading} onClick={()=>OnClickNext()}>
          {loading&&<Loader2 className='animate-spin'/>}
            Start</Button>:
            <Button disabled={loading} onClick={()=>onStartConsultation()}>
          {loading&&<Loader2 className='animate-spin'/>}

              Start Consultation</Button>}
          <DialogClose>
          <Button variant={'outline'}>Cancel</Button>

          </DialogClose>
        </DialogFooter>
        
      </DialogContent>
    </Dialog>
  )
}

export default NewSymtomsDialog
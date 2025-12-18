"use client"
import axios from 'axios';
import { useParams } from 'next/navigation'
import React, { useEffect, useState } from 'react'
import { doctorAgent } from '../../_components/DoctorAgentCard';
import { Circle,PhoneCall } from 'lucide-react';
import Image from 'next/image';
import { Button } from "@/components/ui/button"
import Vapi from '@vapi-ai/web';
import MedicalReport from '../../_components/MedicalReport';
type SessionDetail = {
  id:number,
  notes:string,
  sessionId:string,
  report:any,
  selectedDoctor:doctorAgent,
  createOn:string,
  // voiceI


}
type messages = {
  role:string,
  text:string,

}
function MedicalVoiceAgent() {
  
  const {sessionId} = useParams();
  const [sessionDetail,setsessionDetail]=useState<SessionDetail>();
  const [callStarted,setcallStarted]=useState(false);
  const [vapiInst,setvapiInst] = useState<any>();
  // const [isSpeaking,setIsSpeaking]=useState
  const [currRole,setcurrRole] = useState<string|null>();
  const [liveTranscb,setliveTranscb] = useState<string>();
  const [messages,setMessages] = useState<messages[]>([]);
  const [showReport,setShowReport] = useState(false);

  useEffect(()=>{
    sessionId&&GetSessionDetails();
  },[sessionId])
  const GetSessionDetails = async() => {
    const result = await axios.get('/api/session-chat?sessionId='+sessionId)
    console.log(result.data);
    setsessionDetail(result.data);
    // sessionDetail?

  }
  const StartCall = () =>{
  const vapi = new Vapi(process.env.NEXT_PUBLIC_VAPI_API_KEY!);
    setvapiInst(vapi);
    

 
  vapi.start(process.env.NEXT_PUBLIC_VAPI_VOICE_ASSISTANT_ID)
  // Listen for events
  vapi.on('call-start', () =>{ console.log('Call started')
    setcallStarted(true);
  });
  vapi.on('call-end', () => {console.log('Call ended')
    setcallStarted(false);

  });
  vapi.on('message', (message) => {
  if (message.type === 'transcript') {
    const {role,transcriptType,transcript} = message;

    console.log(`${message.role}: ${message.transcript}`);
    if(transcriptType ==='partial'){
    setliveTranscb(transcript);
    setcurrRole(role);
    }else if(transcriptType==='final'){
      setMessages((prev:any)=>[...prev,{role:role,text:transcript}]);
      setliveTranscb("");
      setcurrRole(null);


    }


  }
});
vapiInst.on('speech-start', () => {
      console.log('Assistant started speaking');
      setcurrRole('assistant');
    });
    vapiInst.on('speech-end', () => {
      console.log('Assistant stopped speaking');
      setcurrRole('user')
    });



  }
const endCall = async () =>{
  if(!vapiInst) return;
  // console.log('Ending call...')
  if(vapiInst){
    vapiInst.stop();
  }
  vapiInst.off('call-start')
  vapiInst.off('call-end')
  vapiInst.off('message')

  setcallStarted(false);
  setvapiInst(null);

  // Save conversation and generate report
  try {
    await axios.patch('/api/session-chat', {
      sessionId,
      messages
    });
    // Show report immediately after call ends
    setShowReport(true);
    // Refresh session details to get updated report
    GetSessionDetails();
  } catch (error) {
    console.log('Error saving conversation:', error);
  }
};
  return (
    <div className='p-5 border rounded-3xl bg-secondary'>
      <div className='flex justify-between items-center'>
        <h2 className='p-1 px-2 border rounded-md gap-2'>
          <Circle/>{callStarted?'connected':'not connected'}
          
        </h2>
        
        <h2 className='font-bold text-xl text-gray-400'>00:00</h2>
      </div>
    {sessionDetail&&
      <div className='flex items-center flex-col mt-10'>
        {sessionDetail?.selectedDoctor?.description}
        
        {/* {sessionDetail.selectedDoctor} */}
       <Image
      //@ts-ignore

  src={sessionDetail?.selectedDoctor?.image ? `/${sessionDetail?.selectedDoctor?.image}` : '/placeholder-doctor.png'}
  alt={sessionDetail?.selectedDoctor?.specialist || 'AI Doctor Image'}
  width={40}
  height={50}
  className='h-[50px] w-[40px] object-cover rounded-full'
/>
    <h2 className='mt-2 text-lg'
    >{sessionDetail?.selectedDoctor?.specialist}</h2>
    <p>ai medical voice agent</p>
      

      <div className='mt-32 overflow-y-auto px-10 md:px-28 lg:px-58 xl:px-78  flex flex-col items-center justify-center'>
        {messages?.slice(-4).map((msg:messages,idx)=>(
          
        <h2 className='text-gray-400' key={idx}>{msg.role}:{msg.text}</h2>

         
        ))}
        {liveTranscb&& liveTranscb?.length > 0 &&<h2 className="text-lg">{currRole} : {liveTranscb}</h2>} 
  
      </div>
      {!callStarted?
      <Button onClick={StartCall} className='mt-20'>
        <PhoneCall>Start Call</PhoneCall>
      </Button> 
      
      :<Button onClick={endCall} variant={'destructive'} > Disconenct</Button>
      }
      
      </div>}

      {/* Medical Report Section - Shows immediately after call ends */}
      {showReport && (
        <div className="mt-8">
          <MedicalReport 
            report={sessionDetail?.report || {
              chief_complaint: "Patient consultation completed",
              history: "Voice consultation with AI medical assistant", 
              assessment: "Based on patient symptoms and conversation",
              plan: "Follow recommended treatment plan",
              follow_up: "Schedule follow-up if symptoms persist",
              prescription: "Consult with healthcare provider for specific medications"
            }} 
            conversation={messages}
            sessionDetails={sessionDetail}
            onDownload={() => {
              // Simple download functionality
              const reportData = JSON.stringify(sessionDetail?.report || {}, null, 2);
              const blob = new Blob([reportData], { type: 'application/json' });
              const url = URL.createObjectURL(blob);
              const a = document.createElement('a');
              a.href = url;
              a.download = `medical-report-${sessionId}.json`;
              a.click();
              URL.revokeObjectURL(url);
            }}
          />
        </div>
      )}

    </div>
  )
}

export default MedicalVoiceAgent
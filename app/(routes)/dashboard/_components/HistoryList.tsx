"use client"
import Image from 'next/image';
import React from 'react'
import {useState} from 'react'
import { Button } from "@/components/ui/button"
import NewSymtomsDialog from './NewSymptomsDialog';

function HistoryList() {
    const [historyList,setHistoryList] = useState([]);

  return (
   
    <div className="mt-10">
    {
        historyList.length === 0 ? 
        <div className='text-center mt-20 flex flex-col gap-4 items-center justify-center border shadow-orange-50 border-neutral-400 p-10 rounded-lg'>
            <Image src={'/PagalDoctor.png'} alt='no history' width={300} height={300} className='mx-auto rounded-2xl transition  '/>
            <h2>No recent Consultant</h2>
            <p>it looks like u have not a active doctor as of now</p>
            <NewSymtomsDialog />
        </div>:
        <div>List</div>
    }
    
    </div>
  )
}

export default HistoryList
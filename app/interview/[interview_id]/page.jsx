'use client'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { supabase } from '@/services/supabaseClient'
import { Clock, Info, Video } from 'lucide-react'
import Image from 'next/image'
import { useParams } from 'next/navigation'
import React, { useEffect, useState } from 'react'

function Interview() {

    const {interview_id}=useParams();
    console.log(interview_id)

    const [interviewData , setInterviewData]=useState();
    const [userName , setUserName]=useState();
    const [loading ,setLoading]=useState(false);

    useEffect(()=>{
        interview_id && GetInterviewDetails();
    },[interview_id]) 
    
    
    const GetInterviewDetails=async()=>{
        setLoading(true);
        try{
        let { data: Interviews, error } = await supabase
        .from('Interviews')
        .select("jobPosition ,jobDescription ,interviewDuration,type")
        .eq('interview_id',interview_id)
        setInterviewData(Interviews[0])
        setLoading(false)
        if(Interviews?.length==0){
            toast('Incorrect Interview Link')
            return;
        }

        }
        catch(e){
            setLoading(false);
            toast('Incorrect Interview Link')
        }
    }
    const onJoinInterview=async()=>{
         
        let { data: Interviews, error } = await supabase
        .from('Interviews')
        .select('*')
         .eq('interview_id',interview_id)
         
    }
  return (
    <div className='px-10 md:px-28 lg:px-48 xl:px-64 mt-16'>
        <div className='flex flex-col items-center 
        justify-center border rounded-lg bg-white
        p-7 lg:px-33 xl:px-52 mb-20'>
            <Image src={'/logo.png'} alt='logo' width={200} height={100}
                className='w-[140px]'
            />
            <h2 className='mt-3'>AI-Powered Interview Platform</h2>

            <Image src={'/interview.png'} alt='interview' 
                width={500}
                height={500}
                className='w-[350px] my-6'
            />
            
            <h2 className='font-bold text-lg mt-1'>{interviewData?.jobPosition}</h2>
            <h2 className='flex gap-2 items-center text-gray-500 mt-3'><Clock className='h-4 w-4'/>{interviewData?.interviewDuration}</h2>

            <div className='w-full'>
                <h2>Enter Your full Name :</h2>
                <Input  placeholder='e.g Jhon doe ' className='mt-2' onChange={(event)=>setUserName(event.target.value)}/>
            </div>

            <div className='p-3 bg-blue-100 flex  gap-4 rounded-lg mt-5'>
                <Info className='text-primary'/>
                <div className='flex flex-col'>
                    <h2 className='font-bold '>Before you begin</h2>
                    <ul className=''>
                        <li className='text-sm text-primary'>-Test your camera and microphone</li>
                        <li className='text-sm text-primary'>-Enseure you have stable internet connection</li>
                        <li className='text-sm text-primary'>-Find a Quiet place for interview</li>
                    </ul>
                </div>
            </div>
            <Button className={'mt-5 w-full font-bold'}
            disabled={loading || !userName} 
            onClick={()=>onJoinInterview()}
            ><Video/> Join Interview</Button>
        </div>
    </div>
  )
}

export default Interview

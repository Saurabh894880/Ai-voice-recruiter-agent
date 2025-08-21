import React from 'react'
import Image from 'next/image'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { ArrowLeft, Calendar, Clock, Copy, Link, List, Mail, Plus, Slack } from 'lucide-react'
import { toast } from 'sonner'
function InterviewLink({interview_id,formData}) {
    const url=process.env.NEXT_PUBLIC_HOST_URL+'/'+interview_id
    const GetInterviewUrl=()=>{
        return url;
    } 

    const onCopyLink= async()=>{
        await navigator.clipboard.writeText(url);
        toast('Link Copied');
    }
  return (
    <div className='flex flex-col items-center justify-center mt-10'>
      <Image src={'/check.png'} alt='check' width={200} height={200}
        className='w-[50px] h-[50px]'
      />
      <h2 className='font-bold text-lgmt-4'>Your AI Interview is Ready!</h2>
      <p className='mt-3'>Share this link to candidates to start the interview process.</p>

      <div className='w-full p-7 mt-6 rounded-xl bg-white'>
        <div className='flex items-center justify-between'>
            <h2>Interview Link</h2>
            <h2 className='p-1 px-2 text-primary bg-blue-50'>Valid for 30 Days</h2>
        </div>
        <div className='mt-3 flex gap-3 items-center justify-between'>
                <Input defaultValue={GetInterviewUrl()} disabled={true}/>
                <Button onClick={()=>onCopyLink()} > <Copy /> Copy Link</Button>  
        </div>
        <hr className='my-7'/>
        <div className='flex gap-5'>
            <h2 className='text-xs text-gray-500 flex gap-2 items-center'><Clock className='h-4 w-04'/> {formData?.interviewDuration} </h2>
            <h2 className='text-xs text-gray-500 flex gap-2 items-center'><List className='h-4 w-04'/> 10</h2>
            {/* <h2 className='text-xs text-gray-500 flex gap-2 items-center'><Calendar className='h-4 w-04'/> 30 Min {formData?.interviewDuration} </h2> */}
        </div>
      </div>
      <div className='mt-7 bg-white p-5 rounded-2xl w-full'>
              <h2 className='font-bold'>Share via</h2>
              <div className='flex gap-5 mt-2'>   
                  <Button variant={'outline'} className=''><Mail/>Email</Button>
                  <Button variant={'outline'} className=''><Slack/>Slack</Button>
                  <Button variant={'outline'} className=''><Mail/>Whatsapp</Button>
              </div>
      </div>
      <div className='flex w-full gap-5 justify-between mt-6'>
        <Link href='/dashboard'>
          <Button variant={'outline'}><ArrowLeft/> Back to Dashboard</Button>
        </Link>
        <Link href={'/create-interview'}>
          <Button><Plus/> Create new Interview</Button>
        </Link>
      </div>
    </div>
  )
}

export default InterviewLink

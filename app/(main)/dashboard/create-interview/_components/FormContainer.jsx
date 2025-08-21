'use client'
import React, { useEffect, useState } from 'react'
import { Input } from "@/components/ui/input"
import { Textarea } from '@/components/ui/textarea'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { InterviewType } from '@/services/Constants'
import { Button } from '@/components/ui/button'
import { ArrowRight } from 'lucide-react'

function FormContainer({ onHandleInputChange ,GoToNext }) {

    const [interviewType, setInterviewType] = useState([]);
    useEffect(()=>{
        if(interviewType){
            onHandleInputChange('type',interviewType)
        }
    },[interviewType])

    const AddInterviewType = (type) => {
        const data=interviewType.includes(type);
        if(!data){
            setInterviewType((prevTypes) => [...prevTypes, type]);
        }else{
            const result= interviewType.filter((item) => item != type);
            setInterviewType(result);
        }
    }
  return (
    <div className='p-5 bg-white rounded-2xl'>
      <div className='mt-5'>
        <h2 className='text-sm font-medium'>Job Position</h2>
        <Input placeholder='e.g. Software Engineer' className='mt-2'
            onChange={(event) => onHandleInputChange('jobPosition', event.target.value)}
        />
      </div>
      <div className='mt-5'>
        <h2 className='text-sm font-medium'>Job Description</h2>
        <Textarea placeholder='Describe the job position' className='mt-2 h-32'
            onChange={(event) => onHandleInputChange('jobDescription', event.target.value)}
        />
      </div>
      <div className='mt-5'>
        <h2 className='text-sm font-medium'>Interview Duration</h2>
        <Select onValueChange={(value) => onHandleInputChange('interviewDuration', value)}>
          <SelectTrigger className="w-full mt-2">
            <SelectValue placeholder="Select duration" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="5m">5 minutes</SelectItem>
            <SelectItem value="10m">10 minutes</SelectItem>
            <SelectItem value="15m">15 minutes</SelectItem>
            <SelectItem value="30m">30 minutes</SelectItem>
            <SelectItem value="45m">45 minutes</SelectItem>
            <SelectItem value="1h">1 hour</SelectItem>
          </SelectContent>
        </Select>
      </div>
      <div className='mt-5'>
        <h2 className='text-sm font-medium'>Interview Type</h2>
        <div className='flex gap-3 flex-wrap mt-2'>
            {InterviewType.map((type,index)=>(
              <div key={index} className={`flex gap-2 p-1 px-2 bg-white-50 rounded-2xl border border-gray-300
               items-center cursor-pointer hover:bg-secondary ${interviewType.includes(type.Title) && 'bg-blue-100 text-primary'}`}
                onClick={()=> AddInterviewType(type.Title)}>
                <type.icon className='h-4 w-4 ' />
                <span className='text-sm'>{type.Title}</span>
              </div>
            ))}
        </div>
      </div>
      <div className='mt-7 flex justify-end' onClick={()=>GoToNext()}>
        <Button>Generate Question <ArrowRight /></Button>
      </div>
      
    </div>
  )
}

export default FormContainer

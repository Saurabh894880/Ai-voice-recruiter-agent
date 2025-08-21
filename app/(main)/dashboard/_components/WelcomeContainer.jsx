"use client"
import { useUser } from '@/app/provider'
import React, { use } from 'react'
import Image from 'next/image'
function WelcomeContainer() {
  const { user } = useUser()|| {};
  return (
    <div className='bg-white p-5 rounded-xl w-full flex justify-between items-center'>
      <div >
         <h2 className='text-lg font-bold'>Welcome Back, {user?.name} </h2>
         <h2 className='text-gray-500'>Ai-driven Interviews, Hassle-free Hiring</h2>
      </div>
      <Image src={user?.picture} alt="User Avatar"  width={40} height={40} className='rounded-full'/>
    </div>
  )
}

export default WelcomeContainer

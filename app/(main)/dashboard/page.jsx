import React from 'react'
import WelcomeContainer from './_components/WelcomeContainer'
import Provider from '@/app/provider'
import CreateOptions from './_components/CreateOptions'
import LatestInterviewList from './_components/LatestInterviewList'


function Dashboard() {
  return (
    <Provider>
      {/*<WelcomeContainer/> */}
      <h2 className='my-3  font-bold text-2xl'>DashBoard</h2>
      <CreateOptions/>
      <LatestInterviewList/>
    </Provider>
  )
}

export default Dashboard

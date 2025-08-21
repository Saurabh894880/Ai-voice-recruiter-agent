"use client"
import { supabase } from '@/services/supabaseClient'
import React,{use, useEffect, useState,children, useContext} from 'react'
import { UserDetailsContext } from '@/context/UserDetailsContext'

function Provider({children}) {

  const [user, setUser] = useState();
  const CreateNewUser =() =>{
    supabase.auth.getUser().then(async ({data:{user}})=>{
        // Check if user exists
        let { data: Users, error } = await supabase
        .from('Users')
        .select("*")
        .eq('email', user?.email)

        console.log(Users)

        if(Users?.length==0){
          const { data, error } = await supabase.from('Users')
            .insert([
                {
                    name:user?.user_metadata?.name,
                    email:user?.email,
                    picture:user?.user_metadata?.picture 
                }
            ]).select()
            console.log(data);
            setUser(data); 
            return;
        }
        setUser(Users[0]);
    })
  } 

  useEffect(()=>{
    console.log("Provider mounted")
        CreateNewUser()
    }, [] )
  
  return (
    <UserDetailsContext.Provider value={{user ,setUser}}>
      <div>
      {children}
       </div>
    </UserDetailsContext.Provider>

  )
}

export default Provider

export const useUser= ()=>{
  const context= useContext(UserDetailsContext);
  return context;
}
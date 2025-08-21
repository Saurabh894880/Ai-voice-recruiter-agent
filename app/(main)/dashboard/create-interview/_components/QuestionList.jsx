'use client'
import { Button } from '@/components/ui/button';
import axios from 'axios';
import { Loader2, Loader2Icon } from 'lucide-react';
import React, { useEffect, useState } from 'react'
import { toast } from 'sonner';
import QuestionListContainer from './QuestionLIstContainer';
import { supabase } from '@/services/supabaseClient';
import { v4 as uuidv4 } from 'uuid';


function QuestionList({ formData,onCreateLink }) {

  const [loading , setLoading]= useState(true );
  const [questionList, setQuestionList] = useState();
  const [saveLoading ,setSaveLoading]=useState(false);

  useEffect(()=>{
    if(formData){
      GenerateQuetionList();
    }
  }, [formData]);
  const GenerateQuetionList=async ()=>{
    setLoading(true);
    try{
      const result= await axios.post('/api/ai-model', {
            ...formData
       })

      console.log(result.data.content);
      const Content=result.data.content;
      const RAW_CONTENT= Content.replace('"```json','').replace('```','').trim();
      const FINAL_CONTENT=JSON.parse(RAW_CONTENT);
      setQuestionList(FINAL_CONTENT?.interviewQuestions);
      setLoading(false);
    }
    catch(e){
      console.error("Error generating questions:", e);
      toast("Server Error ! Try Again");
      setLoading(false);
    }
  }

  const onFinish = async() => {
    setSaveLoading(true)
    const interview_id=uuidv4();
    // Handle finish action
    const { data: { user: authUser } } = await supabase.auth.getUser();

  const { data, error } = await supabase
  .from('Interviews')
  .insert([
    {
      ...formData,
      questionList,
      userEmail: authUser?.email,
      interview_id: uuidv4(),
    }
    ])
    .select();


    setSaveLoading(false);

    onCreateLink(interview_id)
  }

  return (
    <div>
      {loading && 
      <div className='bg-blue-50 rounded-xl border borrder-primary flex gap-5 items-center'>
        <Loader2Icon className="animate-spin" />
        <div>
          <h2 className='font-medium'>Generating Interview Questions</h2>
          <p className='text-primary'>Our AI is crafting personalized interview questions for you.</p>
        </div>
       </div>
      }
      {questionList?.length > 0 && 
      <div>
         <QuestionListContainer questionList={questionList} />
      </div>
      }

        <div className='flex justify-end mt-10'>
          <Button onClick={()=>onFinish()} disabled={saveLoading} >
          {saveLoading && <Loader2 className='animate-spin'/>}
          Create Interview Link & Finish</Button>
        </div>
    </div>
  )
}

export default QuestionList

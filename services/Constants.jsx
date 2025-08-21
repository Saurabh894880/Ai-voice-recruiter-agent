import { Title } from "@radix-ui/react-dialog";
import { BriefcaseBusinessIcon, Calendar, Code2Icon, LayoutDashboard, List, Puzzle, Settings, User2Icon, UserIcon, WalletCards } from "lucide-react";

export const SideBarOptions =[
    {
    name: 'Dashboard',
    icon: LayoutDashboard,
    path : '/dashboard'
    },
    {
    name: 'Scheduled Interview',
    icon: Calendar,
    path : '/scheduled-interview'
    },
    {
    name: 'All Interviews',
    icon: List,
    path : '/all-interviews'
    },
    {
    name: 'Billing',
    icon: WalletCards,
    path : '/billing'
    },
    {
    name: 'Settings',
    icon: Settings,
    path : '/settings'
    }
]

export const InterviewType =[
    {
        Title: 'Technical Interview',
        icon: Code2Icon
    },
    {
        Title:'Behavioral Interview',
        icon: User2Icon
    },
    {
        Title: 'Problem Solving Interview',
        icon: Puzzle
    },
    {
        Title: "Experience Interview",
        icon: BriefcaseBusinessIcon
    },
    {
        Title:"Leadership Interview",
        icon: UserIcon
    }
]
export const QUESTIONS_PROMPT = `You are an expert technical interviewer.
Based on the following inputs, generate a well-structured list of high-quality interview questions:

Job Title: {{jobTitle}}
Job Description: {{jobDescription}}
Interview Duration: {{InterviewDuration}}
Interview Type: {{type}}

📝 Your task:
Analyze the job description to identify key responsibilities, required skills, and expected experience.
Generate a list of interview questions depending on the interview duration.
Adjust the number and depth of questions to match the interview duration.
Ensure the questions match the tone and structure of a real-life {{type}} interview.

🧩 Format your response ONLY as valid JSON in the following structure:
{
  "interviewQuestions": [
    {
      "question": "Your question text here",
      "type": "Technical Interview | Behavioral Interview | Experience Interview | Problem Solving Interview | Leadership Interview"
    }
  ]
}

⚠️ Rules:
- Do not include markdown formatting, code block markers, or extra commentary.
- Use double quotes for all keys and values.
- Output must be valid JSON that can be parsed with JSON.parse().
`

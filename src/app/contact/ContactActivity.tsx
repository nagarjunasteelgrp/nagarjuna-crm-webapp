'use client'
import Image from 'next/image'
import React, { useEffect, useState } from 'react'
import New_Task from "../../assets/new_task.svg"
import New_Meeting from "../../assets/new_meeting.svg"
import Email from "../../assets/email.svg"
import Call from "../../assets/Call.svg"
import NewTask from './NewTask'
import EmailPage from './EmailPage'
import NewMeeting from './NewMeeting'
import LogCall from './LogCall'
import { getUser } from '@/lib/features/auth/authSlice'
import { useAppDispatch } from '@/lib/store'

const ContactActivity = () => {
    const dispatch = useAppDispatch()
    const [activityStatus, setActivityStatus] = useState<String>('new_task')

    useEffect(() => {
        dispatch(getUser())
    }, [])

    const handelOnStatusChange = (name: String) => {
        setActivityStatus(name)
    }

    return (
        <div>
            <div className="flex flex-wrap gap-2 lg:gap-4 border-b border-b-neutral-300 pb-5">
                <button type="button" onClick={() => handelOnStatusChange('new_task')} className={`inline-flex gap-2 lg:gap-4 items-center px-3 lg:px-4 py-2 bg-transparent border rounded text-base font-medium ${activityStatus === 'new_task' ? 'text-sky-600 border-sky-600' : 'border-neutral-500 text-black hover:border-sky-600 hover:text-sky-600'}`}>
                    <Image src={New_Task} alt="new task icon" />
                    New Task
                </button>
                <button type="button" onClick={() => handelOnStatusChange('new_meeting')} className={`inline-flex gap-2 lg:gap-4 items-center px-3 lg:px-4 py-2 bg-transparent border rounded text-base font-medium ${activityStatus === 'new_meeting' ? 'text-sky-600 border-sky-600' : 'border-neutral-500 text-black hover:border-sky-600 hover:text-sky-600'}`}>
                    <Image src={New_Meeting} alt="new event icon" />
                    New Meeting
                </button>
                <button type="button" onClick={() => handelOnStatusChange('email')} className={`inline-flex gap-2 lg:gap-4 items-center px-3 lg:px-4 py-2 bg-transparent border rounded text-base font-medium ${activityStatus === 'email' ? 'text-sky-600 border-sky-600' : 'border-neutral-500 text-black hover:border-sky-600 hover:text-sky-600'}`}>
                    <Image src={Email} alt="email icon" />
                    Email
                </button>
                {/* <button type="button" onClick={() => handelOnStatusChange('call')} className={`inline-flex gap-2 lg:gap-4 items-center px-3 lg:px-4 py-2 bg-transparent border rounded text-base font-medium ${activityStatus === 'call' ? 'text-sky-600 border-sky-600' : 'border-neutral-500 text-black hover:border-sky-600 hover:text-sky-600'}`}>
                    <Image src={Call} alt="call icon" />
                    Log Call
                </button> */}
            </div>

            {activityStatus === "new_task" ? <NewTask /> : activityStatus === "new_meeting" ? <NewMeeting /> : activityStatus === "email" ? <EmailPage /> : activityStatus === "call" ? <LogCall /> : null}
        </div>
    )
}

export default ContactActivity
'use client'
import JointBtn from '@/app/component/JointBtn'
import CustomInput from '@/app/component/CustomInput'
import React, { useEffect, useState } from 'react'
import ActivityAccordion from './ActivityAccordion'
import { ActivityAccordionTaskData, NewTaskRowData, NewTaskView, PriorityItem } from '@/app/component/ContactType'
import SingleSelece from '@/app/component/SingleSelece'
import { useAppDispatch, useAppSelector } from '@/lib/store'
import { toast } from 'react-toastify'
import { addTask } from '@/lib/features/contact/contactSlice'
import { getUserID } from '@/assets/utils/auth.util'
import { getTaskIdData } from '@/lib/features/task/taskSlice'

const datas: ActivityAccordionTaskData[] = [
    {
        id: 1,
        title: "Upcoming & Overdue",
        data: [
            {
                new_task: {
                    title: "Test",
                    description: "You have an upcoming Task You have an upcoming Task"
                }
            },
            {
                new_meeting: {
                    title: "Test",
                    description: "You have an upcoming Task You have an upcoming Task"
                }
            },
            {
                email: {
                    title: "Test",
                    description: "You have an upcoming Task You have an upcoming Task"
                }
            }
        ]
    },
]

const Prioritydata: PriorityItem[] = [
    { lable: "Active", value: "active" },
    { lable: "InActive", value: "inactive" },
]
const NewTask = () => {
    const [newTaskData, setNewTaskData] = useState<NewTaskRowData>(NewTaskView)
    const [error, setError] = useState<NewTaskRowData>(NewTaskView)
    const [isLoading, setIsLoading] = useState<boolean>(false);
    const { contact } = useAppSelector((state) => state?.contact)
    const data = useAppSelector((state) => state?.contact)
    const dispatch = useAppDispatch()
    const { taskData } = useAppSelector((state) => state?.task)

    useEffect(() => {
        dispatch(getTaskIdData(contact?.userId))
    }, [contact])

    const handelOnChange = (e: { target: { name: any; value: any } }) => {
        const { name, value } = e.target
        setNewTaskData({ ...newTaskData, [`${name}`]: value })
        setError({ ...error, [`${name}`]: '' })
    }


    const vaidation = () => {
        let formValid = true;
        const newError: any = {};

        if (!newTaskData?.dueDate?.trim()) {
            formValid = false
            newError["dueDate"] = "Please select due date"
        }
        if (!newTaskData?.subject?.trim()) {
            formValid = false
            newError["subject"] = "Please enter subject"
        }
        if (!newTaskData?.priority?.trim()) {
            formValid = false
            newError["priority"] = "Please select priority"
        }
        // if (!newTaskData?.userId) {
        //     formValid = false
        //     newError["userId"] = "Please enter owner"
        // }

        setError(newError);
        return formValid;
    };

    const handelOnSave = () => {
        if (vaidation()) {
            setIsLoading(true);
            const data = {
                dealerId: contact?.id,
                subject: newTaskData?.subject,
                dueDate: newTaskData?.dueDate,
                priority: newTaskData?.priority,
                userId: getUserID(),
            }
            dispatch(addTask(data)).unwrap()
                .then((res: any) => {
                    if (res?.status === 201) {
                        toast.success(res?.data?.message ? res?.data?.message : "Task created successfully");
                        setError(NewTaskView)
                        setNewTaskData(NewTaskView)
                        dispatch(getTaskIdData(contact?.userId))
                    }
                })
                .catch((err: any) => {
                    toast.error(err?.message ? err?.message : "Something went wrong");
                }).finally(() => {
                    setIsLoading(false);
                });

        }
    }

    return (
        <div className="px-10 py-11">
            <div className="grid gap-8 mb-8 md:grid-cols-2">
                <CustomInput name="subject" error={error?.subject} onChange={handelOnChange} value={newTaskData?.subject} lableValue="Subject" placeholder="Subject" typeValue="text" />
                <CustomInput name="dueDate" error={error?.dueDate} onChange={handelOnChange} value={newTaskData?.dueDate} lableValue="Due Date" placeholder="Due Date" typeValue="datetime-local" />
                <SingleSelece name="priority" error={error?.priority} onChange={handelOnChange} value={newTaskData?.priority} lableValue="Priority" data={Prioritydata} />
                <CustomInput name="userId" error={error?.userId} onChange={handelOnChange} value={contact?.personName} lableValue="Owner" placeholder="Owner" typeValue="text" />
            </div>
            <div className="pt-10 ">
                <JointBtn button1="Cancel" button2="Create" onClick2={handelOnSave} isLoading={isLoading} />
            </div>
            {taskData?.data?.length > 0 &&
                <div className="border-t border-t-neutral-300 mt-10">
                    {/* {datas?.map((item) => {
                    return <ActivityAccordion key={item?.id} item={item} />
                })} */}
                    <ActivityAccordion item={taskData?.data} />
                </div>
            }
        </div>
    )
}

export default NewTask
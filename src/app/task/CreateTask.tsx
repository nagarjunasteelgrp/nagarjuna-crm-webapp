'use client'
import React, { useState } from 'react'
import CustomInput from '../component/CustomInput'
import SingleSelece from '../component/SingleSelece'
import { HostItem, TaskType, TaskRowData } from '../component/ContactType';
import CustomModel from '../component/CustomModel'
import Task from "../../assets/task.svg"
import { toast } from 'react-toastify';
import { useAppDispatch, useAppSelector } from '@/lib/store';
import { addTaskData, getTaskData } from '@/lib/features/task/taskSlice';
import { getUserID } from '@/assets/utils/auth.util';

const ContactType: HostItem[] = [
    { lable: "Active", value: "active" },
]

const CreateTask = ({ handelOnContactModel }: { handelOnContactModel: () => void }) => {
    const [activities, setActivities] = useState<TaskRowData>(TaskType)
    const [error, setError] = useState<TaskRowData>(TaskType)
    const [isLoading, setIsLoading] = useState<boolean>(false);
    const dispatch = useAppDispatch()
    const { allUser } = useAppSelector((state) => state?.auth)

    const ownerData: HostItem[] = allUser?.users?.map((item: any) => { return { lable: item?.username, value: item?.id } })


    const handelOnChange = (e: { target: { name: any; value: any } }) => {
        const { name, value } = e.target
        setActivities({ ...activities, [`${name}`]: value })
        setError({ ...error, [`${name}`]: '' })
    }

    const vaidation = () => {
        let formValid = true;
        const newError: any = {};

        if (!activities?.subject?.trim()) {
            formValid = false
            newError["subject"] = "Please enter subject"
        }
        if (!activities?.dueDate?.trim()) {
            formValid = false
            newError["dueDate"] = "Please enter dueDate"
        }
        if (!activities?.priority?.trim()) {
            formValid = false
            newError["priority"] = "Please select priority"
        }
        if (!activities?.owner?.trim()) {
            formValid = false
            newError["owner"] = "Please enter owner"
        }

        setError(newError);
        return formValid;
    };

    const handelOnSave = () => {
        if (vaidation()) {
            setIsLoading(true);
            const data = {
                dealerId: parseInt(activities?.owner),
                userId: getUserID(),
                priority: activities?.priority,
                dueDate: activities?.dueDate,
                subject: activities?.subject
            }
            dispatch(addTaskData(data)).unwrap()
                .then((res: any) => {
                    if (res?.status === 201) {
                        toast.success(res?.data?.message ? res?.data?.message : "Related Contact Create Successfully");
                        dispatch(getTaskData())
                        handelOnCancel()
                    }
                })
                .catch((err: any) => {
                    const error = JSON.parse(err?.message)
                    toast.error(error?.message ? error?.message : "Something went wrong");
                }).finally(() => {
                    setIsLoading(false);
                });

        }
    }

    const handelOnCancel = () => {
        setActivities(TaskType)
        setError(TaskType)
        handelOnContactModel()
    }

    return (
        <>
            <CustomModel headerImg={Task} lable="Create New  Task" onCancel={handelOnContactModel} onSave={handelOnSave} isLoading={isLoading}>
                <div className="grid gap-6 mb-8 md:grid-cols-2">
                    <CustomInput lableValue="Subject" name='subject' value={activities?.subject} error={error?.subject} onChange={handelOnChange} placeholder="Subject" typeValue="text" />
                    <CustomInput lableValue="Due Date" name='dueDate' value={activities?.dueDate} error={error?.dueDate} onChange={handelOnChange} placeholder="Due Date" typeValue="date" />
                    <SingleSelece lableValue="Priority" name='priority' value={activities?.priority} error={error?.priority} onChange={handelOnChange} data={ContactType} />
                    <SingleSelece lableValue="Owner" name='owner' value={activities?.owner} error={error?.owner} onChange={handelOnChange} data={ownerData} />
                </div>
            </CustomModel>
        </>
    )
}

export default CreateTask
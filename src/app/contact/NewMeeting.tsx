'use client'
import JointBtn from '@/app/component/JointBtn'
import { HostItem, MeetingRowData, MeetingView } from '@/app/component/ContactType'
import ButtonInput from '@/app/component/ButtonInput'
import CustomInput from '@/app/component/CustomInput'
import SingleSelece from '@/app/component/SingleSelece'
import React, { useState } from 'react'
import { toast } from 'react-toastify'
import { useAppDispatch, useAppSelector } from '@/lib/store'
import { addMeeting } from '@/lib/features/contact/contactSlice'
import { getUserID } from '@/assets/utils/auth.util'


// const Hostdata: HostItem[] = [
//     { lable: "1", value: "1" },
//     { lable: "2", value: "2" },
//     { lable: "3", value: "3" },
// ]

const NewMeeting = () => {
    const [meetingData, setMeetingData] = useState<MeetingRowData>(MeetingView)
    const [error, setError] = useState<MeetingRowData>(MeetingView)
    const [isLoading, setIsLoading] = useState<boolean>(false);
    const { contact } = useAppSelector((state) => state?.contact)
    const { allUser } = useAppSelector((state) => state?.auth);
    const dispatch = useAppDispatch()

    const Hostdata: HostItem[] = allUser?.users?.map((user: { name: any; id: any }) => { return { lable: user?.name, value: user?.id } })

    const handelOnChange = (e: { target: { name: any; value: any } }) => {
        const { name, value } = e.target
        setMeetingData({ ...meetingData, [`${name}`]: value })
        setError({ ...error, [`${name}`]: '' })
    }

    const handelOnData = (name?: string, data?: any[]) => {
        setMeetingData({ ...meetingData, [`${name}`]: data })
        setError({ ...error, [`${name}`]: '' })
    }


    const vaidation = () => {
        let formValid = true;
        const newError: any = {};

        if (!(meetingData?.participants?.length > 0)) {
            formValid = false
            newError["participants"] = "Please enter participants"
        }
        if (!meetingData?.meetingName?.trim()) {
            formValid = false
            newError["meetingName"] = "Please enter meetingName"
        }
        if (!meetingData?.location?.trim()) {
            formValid = false
            newError["location"] = "Please enter location"
        }
        if (!meetingData?.startTime?.trim()) {
            formValid = false
            newError["startTime"] = "Please select from"
        }
        if (!meetingData?.endTime?.trim()) {
            formValid = false
            newError["endTime"] = "Please select to"
        }
        if (!meetingData?.hostId) {
            formValid = false
            newError["hostId"] = "Please select host"
        }

        setError(newError);
        return formValid;
    };

    const handelOnCreate = () => {
        if (vaidation()) {
            setIsLoading(true);
            const data = {
                hostId: meetingData?.hostId,
                participants: meetingData?.participants,
                meetingName: meetingData?.meetingName,
                location: meetingData?.location,
                startTime: meetingData?.startTime,
                endTime: meetingData?.endTime,
                userId: getUserID(),
            }
            dispatch(addMeeting(data)).unwrap()
                .then((res: any) => {
                    if (res?.status === 200) {
                        toast.success(res?.data?.message ? res?.data?.message : "Meeting created successfully");
                        setError(MeetingView)
                        setMeetingData(MeetingView)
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

    return (
        <div className="px-10 py-11">
            <div className="grid gap-8 mb-8 md:grid-cols-2">
                <CustomInput name="meetingName" value={meetingData?.meetingName} error={error?.meetingName} onChange={handelOnChange} lableValue="New Meeting" placeholder="New Meeting" typeValue="text" />
                <CustomInput name="location" value={meetingData?.location} error={error?.location} onChange={handelOnChange} lableValue="Location" placeholder="Location" typeValue="text" />
            </div>
            <div className="grid gap-8 mb-8 md:grid-cols-2">
                <CustomInput name="startTime" value={meetingData?.startTime} error={error?.startTime} onChange={handelOnChange} lableValue="From" placeholder="From" typeValue="datetime-local" />
                <CustomInput name="endTime" value={meetingData?.endTime} error={error?.endTime} onChange={handelOnChange} lableValue="To" placeholder="To" typeValue="datetime-local" />
            </div>
            <div className="grid gap-8 mb-8 md:grid-cols-2">
                <SingleSelece name="hostId" value={meetingData?.hostId} error={error?.hostId} onChange={handelOnChange} lableValue="Host" data={Hostdata} />
                <ButtonInput placeholder="participants" value={meetingData?.participants} name="participants" typeValue="email" handelOnData={handelOnData} lableValue="Participants" error={error?.participants} />
            </div>
            <div className="pt-10 ">
                <JointBtn button1="Cancel" button2="Create" onClick2={handelOnCreate} isLoading={isLoading} />
            </div>
        </div>
    )
}

export default NewMeeting
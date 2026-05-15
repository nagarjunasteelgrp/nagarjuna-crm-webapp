'use client'
import JointBtn from '@/app/component/JointBtn'
import { HostItem } from '@/app/component/ContactType'
import CustomInput from '@/app/component/CustomInput'
import DropdownInput from '@/app/component/DropdownInput'
import SingleSelece from '@/app/component/SingleSelece'
import React from 'react'

const CallTypeData: HostItem[] = [
    { lable: "Outbound", value: "Outbound" },
]

const LogCall = () => {
    return (
        <div className="px-10 py-11">
            <div className="grid gap-8 mb-8 md:grid-cols-2">
                <DropdownInput />
                <SingleSelece lableValue="Call Type" data={CallTypeData} />
                <CustomInput lableValue="Outgoing Call Status" placeholder="Outgoing Call Status" typeValue="text" />
                <CustomInput lableValue="Call Start Time" placeholder="Call Start Time" typeValue="datetime-local" />
                <CustomInput lableValue="Call Durration" placeholder="Call Durration" typeValue="text" />
                <CustomInput lableValue="Subject" placeholder="Subject" typeValue="text" />
                <CustomInput lableValue="Voice Recording" placeholder="Voice Recording" typeValue="text" />
            </div>
            <div className="pt-10">
                <JointBtn button1="Cancel" button2="Create" />
            </div>
        </div>
    )
}

export default LogCall
'use client'
import React, { useState } from 'react'
import { AttendanceRowData } from '../component/ContactType'
import { useAppDispatch } from '@/lib/store'
import AttandancePage from './AttandancePage'
import AttandanceDetail from './AttandanceDetail'
import { getAttendanceDetailData } from '@/lib/features/attendance/attendanceSlice'

const page = () => {
    const [id, setID] = useState<number>(-1)
    const dispatch = useAppDispatch()

    const handelOnSet = (id: number, data: AttendanceRowData[]) => {
        setID(id)
        if (id !== -1) {
            dispatch(getAttendanceDetailData(id))
        }
    }

    return (
        <div className="lg:w-full">
            {id === -1 ?
                <AttandancePage handelOnSet={handelOnSet} />
                :
                <AttandanceDetail handelOnSet={handelOnSet} />
            }
        </div>
    )
}

export default page
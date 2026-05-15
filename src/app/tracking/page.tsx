'use client'
import React, { useState } from 'react'
import TrackingPage from './TrackingPage'
import TrackingDetail from './TrackingDetail'
import { TrackingRowData } from '../component/ContactType'
import { useAppDispatch } from '@/lib/store'
import { getTackingDetailData } from '@/lib/features/tracking/trackingSlice'

const page = () => {
    const [trackingData, setTrackingData] = useState<TrackingRowData[]>()
    const [id, setID] = useState<number>(-1)
    const dispatch = useAppDispatch()

    const handelOnSet = (id: number, data: TrackingRowData[]) => {
        setID(id)
        setTrackingData(data)
        if (id !== -1) {
            dispatch(getTackingDetailData(id))
        }
    }

    return (
        <div className="lg:w-full">
            {id === -1 ?
                <div className="mx-5 my-2.5 py-2.5 shadow-lg border-2 bg-[#FFF] rounded-lg">
                    <TrackingPage handelOnSet={handelOnSet} />
                </div>
                :
                <TrackingDetail handelOnSet={handelOnSet} />
            }
        </div>
    )
}

export default page
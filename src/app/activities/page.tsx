'use client'
import React, { useState } from 'react'
import { useAppDispatch } from '@/lib/store'
import ActivitiesPage from './ActivitiesPage'
import ActivitiesDetail from './ActivitiesDetail'
import { getActivitiesUserIDData } from '@/lib/features/activities/activitiesSlice'

const page = () => {
    const [id, setID] = useState<number>(-1)
    const dispatch = useAppDispatch()


    const handelOnSet = (id: number) => {
        setID(id)
        if (id !== -1) {
            dispatch(getActivitiesUserIDData(id))
        }
    }

    return (
        <div className="lg:w-full">
            {/* {id === -1 ?
                <ActivitiesPage handelOnSet={handelOnSet} />
                : */}
            <ActivitiesDetail />
            {/* } */}
        </div>
    )
}

export default page
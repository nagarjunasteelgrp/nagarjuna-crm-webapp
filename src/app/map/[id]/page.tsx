"use client"
import MapContainer from "@/app/component/MapContainer";
import moment from "moment";
import { useRouter, useSearchParams } from "next/navigation";
import { useEffect } from "react";
import { useAppDispatch, useAppSelector } from '@/lib/store';
import { getActivitiesData } from "@/lib/features/activities/activitiesSlice";
import LocationHistory from "@/app/component/LocationHistory";
import { getSingleUser } from "@/lib/features/auth/authSlice";
import Image from "next/image";
import Travel from "../../../assets/travel.svg"
import { FaMapMarkerAlt } from "react-icons/fa";
import { MdArrowBackIosNew } from "react-icons/md";
import Loader from "@/app/component/Loader";

interface PageProps {
    params: {
        id: string
    }
}

export default function MapPage({ params }: PageProps) {
    const id = params.id; // <-- dynamic route parameter from [id]
    const dispatch = useAppDispatch()
    const router = useRouter();

    const searchParams = useSearchParams();
    const enrollment = searchParams.get('enrollment');
    const { activitiesData, isLoader } = useAppSelector((state) => state?.activities)

    useEffect(() => {
        if (id) {
            const startDate = enrollment ? moment(decodeURIComponent(enrollment)).format("YYYY-MM-DD") : moment(new Date()).format("YYYY-MM-DD")
            const endDate = enrollment ? moment(decodeURIComponent(enrollment)).add(1, "days").format("YYYY-MM-DD") : moment(new Date()).add(1, "days").format("YYYY-MM-DD")
            dispatch(getActivitiesData(`userId=${id}&startTime=${startDate}&endTime=${endDate}`))
            dispatch(getSingleUser(id))
        }
    }, [id])


    return (
        <div className="h-screen w-full flex flex-col">
            {/* Header */}
            <div className="bg-white shadow-md border-b p-4 z-10">
                <div className="max-w-7xl flex gap-3 items-center">
                    <MdArrowBackIosNew size={25} className="cursor-pointer" onClick={() => router.push('/dashboard')} />
                    <Image src={Travel} width={45} height={45} alt="travel icon" />
                    <h1 className="text-2xl font-bold text-gray-800 ">Travel Summary</h1>
                </div>
            </div>

            {/* Map Container */}
            {isLoader ? (
                <div className="h-screen w-full flex justify-center items-center">
                    <Loader size={10} />
                </div>
            ) : activitiesData?.activity?.length > 0 ? <div className="flex w-full h-screen">

                <div className="flex-1 relative w-4/6">
                    <MapContainer />
                </div>
                <div className="w-1/3">
                    <LocationHistory date={enrollment ? moment(decodeURIComponent(enrollment)).format("MMMM DD, YYYY") : moment(new Date()).format("YYYY-MM-DD")} />
                </div>
            </div> : activitiesData?.activity?.length === 0 ?
                <div className="h-screen w-full flex justify-center items-center">
                    <div className="flex flex-col items-center justify-center p-6 text-center text-gray-500">
                        <FaMapMarkerAlt className="text-4xl mb-2 text-gray-400" />
                        <h2 className="text-lg font-semibold text-gray-700">Tracking Information Not Found</h2>
                        <p className="text-sm mt-1">We couldn't locate any tracking records for this user.</p>
                    </div>
                </div>
                : (
                    <div className="h-screen w-full flex justify-center items-center">
                        <Loader size={10} />
                    </div>)
            }
        </div>
    )
}

"use client"

import { IoLocationOutline } from "react-icons/io5";
import { FaCalendarAlt, FaClock, FaChartBar, FaMapMarkerAlt, FaRegUserCircle } from "react-icons/fa"
import { useAppSelector } from "@/lib/store";
import moment from "moment";
import Image from "next/image";

export default function LocationHistory({ date }: { date?: string }) {
    const { activitiesData } = useAppSelector((state) => state?.activities)
    const { singleUser } = useAppSelector((state) => state?.auth)

    const totalDistance = activitiesData?.activity?.reduce((sum: any, item: any) => sum + (item.distance || 0), 0);
    const activityReverse = [...(activitiesData?.activity || [])].reverse();
    return (
        <>
            <div className="max-w-md mx-auto py-8">
                {/* Profile Header */}
                <div className="flex items-center space-x-4">
                    {singleUser?.profilePicture ? <Image
                        src={singleUser?.profilePicture} // replace with actual image path
                        alt="User"
                        className="w-12 h-12 rounded-full object-cover"
                        width={48}
                        height={48}
                    /> :
                        <FaRegUserCircle size={30} />}
                    <h1 className="text-lg font-semibold">{singleUser?.empId} <span className="font-normal">({singleUser?.name})</span></h1>
                </div>

                {/* Activity Summary */}
                <div className="bg-gray-50 rounded-xl shadow-sm mt-6 p-5">
                    <h2 className="text-base font-medium mb-4">Activity</h2>
                    <div className="grid grid-cols-2 gap-y-4 gap-x-6 text-sm ">
                        <div className="flex items-start space-x-2">
                            <FaCalendarAlt className="text-black mt-1" />
                            <div>
                                <p className="text-black">Date</p>
                                <p className="font-medium text-gray-500">{date}</p>
                            </div>
                        </div>
                        <div className="flex items-start space-x-2">
                            <FaClock className="text-black mt-1" />
                            <div>
                                <p className="text-black">Start Time</p>
                                <p className="font-medium text-gray-500">{moment(activityReverse?.[0]?.createdAt).format("hh:mm A")}</p>
                            </div>
                        </div>
                        <div className="flex items-start space-x-2">
                            <FaChartBar className="text-black mt-1" />
                            <div>
                                <p className="text-black">Distance Covered</p>
                                <p className="font-medium text-gray-500">{totalDistance?.toFixed(2)} KM</p>
                            </div>
                        </div>
                        <div className="flex items-start space-x-2">
                            <FaMapMarkerAlt className="text-black mt-1" />
                            <div>
                                <p className="text-black">Locations Visited</p>
                                <p className="font-medium text-gray-500">{activitiesData?.activity?.length}</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <div className="max-w-md mx-auto p-6 bg-white shadow-md rounded-lg border max-h-[58vh] overflow-auto">
                <h2 className="text-lg font-semibold mb-4">Location History</h2>
                <div className="relative pl-7 border-l-2 border-dashed border-gray-200">
                    {activitiesData?.activity?.map((item: any, index: number) => (
                        <div key={index} className="relative mb-6">
                            <div className="absolute -left-12">
                                {index === 0 ? (
                                    <div className="p-2.5 bg-[#F1F4F7]">
                                        <IoLocationOutline className="text-[#0A4679] w-4 h-4" />
                                    </div>
                                ) : index === activitiesData?.activity?.length - 1 ? <div className="p-2.5 bg-[#F1F4F7]">
                                    <IoLocationOutline className="text-[#0A4679] w-4 h-4" />
                                </div> : ""}
                            </div>
                            <p className={`text-sm font-semibold ${item?.isHighlighted ? "text-red-600 font-semibold" : "text-black"}`}>
                                {item?.createdAt ? moment(item?.createdAt).format("hh:mm A") : "-"}
                            </p>
                            <p className={`text-xs ${item?.isHighlighted ? "text-red-500" : "text-gray-600"}`}>
                                {item?.address}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </>
    )
}

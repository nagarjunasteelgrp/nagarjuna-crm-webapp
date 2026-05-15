"use client"

import { getGroup } from "@/lib/features/whatsapp/whatsappSlice"
import { useAppDispatch, useAppSelector } from "@/lib/store"
import moment from "moment"
import { useRouter } from "next/navigation"
import { useEffect, useState } from "react"
import { FiChevronDown, FiMoreVertical } from "react-icons/fi"
import { GoPlus } from "react-icons/go"
import { IoFilterSharp } from "react-icons/io5"

const WhatsAppGroups = () => {
    const [selectedCategory, setSelectedCategory] = useState("")
    const [selectedGroups, setSelectedGroups] = useState<number[]>([])
    const router = useRouter();
    const dispatch = useAppDispatch()
    const { groupData } = useAppSelector((state: any) => state?.whatsapp);

    useEffect(() => {
        dispatch(getGroup())
    }, [])

    const handleCheckboxToggle = (groupId: number) => {
        setSelectedGroups((prevSelected) =>
            prevSelected.includes(groupId)
                ? prevSelected.filter((id) => id !== groupId)
                : [...prevSelected, groupId]
        )
    }

    const filterData = selectedCategory ? groupData?.groups?.filter((item: { category: string }) => item?.category === selectedCategory) : groupData?.groups

    return (
        <div className="min-h-screen">
            {/* Header Section */}
            <div className="bg-white px-6 pt-8">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                    {/* Category Filter */}
                    <div className="relative w-48">

                        {/* Left Side Icon inside the box */}
                        <IoFilterSharp className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-500 pointer-events-none" />

                        {/* Select Box */}
                        <select
                            value={selectedCategory}
                            onChange={(e) => setSelectedCategory(e.target.value)}
                            className="appearance-none bg-white border border-gray-300 rounded-md pl-10 pr-8 py-2 text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent w-full"
                        >
                            <option value="">All</option>
                            <option value="Business">Business</option>
                            <option value="Personal">Personal</option>
                            <option value="Marketing">Marketing</option>
                            <option value="Support">Support</option>
                        </select>

                        {/* Right Side Dropdown Arrow */}
                        <FiChevronDown className="absolute right-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
                    </div>

                    {/* Create New Group Button */}
                    <div className="flex justify-end items-center">
                        <button
                            onClick={() => router.push("/whatsapp/creategroup")}
                            className="px-5 py-2.5 text-white rounded-[11.62px] font-medium hover:opacity-90 transition-opacity flex items-center gap-3"
                            style={{ backgroundColor: "#25D366" }}
                        >
                            <GoPlus size={18} className="text-white font-bold" />
                            <span>Create New Group</span>
                        </button>
                    </div>
                </div>
            </div>

            {/* Groups Grid */}
            <div className="px-4 sm:px-6 pt-5 pb-10">
                {filterData?.length > 0 ?
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
                        {filterData?.map((group: any) => (
                            <div
                                key={group.id}
                                className="bg-white rounded-lg p-4 sm:p-5 shadow-sm border border-gray-100 hover:shadow-md transition-shadow"
                                style={{
                                    backgroundColor: "#FFFFFF",
                                    borderRadius: "12px",
                                    boxShadow: "-1px 0px 10px rgba(0, 0, 0, 0.1), 1px 1px 10px rgba(0, 0, 0, 0.1)",
                                }}
                            >
                                {/* Group Header */}
                                <div className="flex items-start justify-between mb-5">
                                    <div className="flex items-center gap-3">
                                        {/* WhatsApp Icon */}
                                        <div className="w-12 h-12 sm:w-14 sm:h-14 md:w-16 md:h-16 lg:w-14 lg:h-14 xl:w-16 xl:h-16 flex-shrink-0 p-1.5 rounded-md flex items-center justify-center bg-[#F2F2F2] shadow">
                                            <img
                                                src="https://upload.wikimedia.org/wikipedia/commons/6/6b/WhatsApp.svg"
                                                alt="WhatsApp"
                                                className="w-12 h-12 sm:w-14 sm:h-14 md:w-16 md:h-16 lg:w-14 lg:h-14 xl:w-16 xl:h-16 object-contain"
                                            />
                                        </div>
                                        {/* Group Name and Type */}
                                        <div>
                                            <h3 className="font-semibold text-gray-900 text-sm sm:text-base">{group?.groupName}</h3>
                                            <span className="text-[9px] sm:text-[10px] rounded px-1.5 sm:px-2 py-0.5 sm:py-1 bg-[#F5F5F5] text-gray-600">{group?.category}</span>
                                        </div>
                                    </div>

                                    {/* More Options */}
                                    <button className="p-1">
                                        <FiMoreVertical className="w-4 h-4" />
                                    </button>
                                </div>

                                {/* Group Stats */}
                                <div className="space-y-2 mb-5">
                                    <div className="flex justify-between items-center">
                                        <span className="text-sm font-medium">Members</span>
                                        <span className="text-sm font-medium">{group?.contactIds?.length}</span>
                                    </div>
                                    <div className="flex justify-between items-center">
                                        <span className="text-sm font-medium">Messages/day</span>
                                        <span className="text-sm font-medium">{group?.messagesPerDay || 0}</span>
                                    </div>
                                </div>

                                {/* Status and Last Activity */}
                                <div className="flex items-center justify-between mb-4">
                                    <div className="flex items-center gap-2">
                                        <div
                                            className={`w-2 h-2 rounded-full ${group?.status === "Active" ? "bg-green-500" : "bg-red-500"}`}
                                        />
                                        <span
                                            className={`text-xs font-medium ${group?.status === "Active" ? "text-green-600" : "text-red-600"}`}
                                        >
                                            {group?.status}
                                        </span>
                                    </div>
                                    <span className="text-xs text-gray-500">{group?.updatedAt ? moment(group?.updatedAt).format("DD/MM/YYYY h:mm A") : ""}</span>
                                </div>

                                {/* Select Group Button */}
                                <div className="w-full border-t border-gray-200 pt-3 flex items-center gap-2">
                                    <input
                                        type="checkbox"
                                        id={`selectGroup-${group?.id}`}
                                        checked={selectedGroups.includes(group?.id)}
                                        onChange={() => handleCheckboxToggle(group?.id)}
                                        className="w-4 h-4 border-gray-200 cursor-pointer"
                                    />
                                    <label htmlFor={`selectGroup-${group?.id}`} className="text-gray-600 text-sm cursor-pointer">
                                        Select group
                                    </label>
                                </div>

                            </div>
                        ))}
                    </div>
                    :
                    <div className="flex justify-center items-center w-full h-96 text-gray-600">
                        <p>Group data not found</p>
                    </div>
                }
            </div>
        </div>
    )
}

export default WhatsAppGroups

"use client"

import { useEffect, useState } from "react"
import { FaAngleRight } from "react-icons/fa"
import QuillEditor from "../../QuillEditor"
import { AiOutlineClose, AiOutlinePlus } from "react-icons/ai"
import { useRouter } from "next/navigation"
import { toast } from "react-toastify"
import { useAppDispatch, useAppSelector } from "@/lib/store"
import { getGroup, getTemplatesData, groupSend } from "@/lib/features/whatsapp/whatsappSlice"

// Mock group list (replace with API data if needed)
const allGroups = [
    { id: 1, name: "Sales Person", members: 45, color: "#25D366" },
    { id: 2, name: "Dealers", members: 45, color: "#25D366" },
    { id: 3, name: "Fabricators", members: 45, color: "#25D366" },
    { id: 4, name: "Customers", members: 45, color: "#25D366" },
    { id: 5, name: "Engineers", members: 45, color: "#25D366" },
]

const BulkMessagePage = () => {
    const [selectedTemplate, setSelectedTemplate] = useState("")
    const [text, setText] = useState<string>("")
    const [textError, setTextError] = useState<string>("")

    const [selectedGroups, setSelectedGroups] = useState<any[]>([])
    const [showGroupDropdown, setShowGroupDropdown] = useState(false)

    const [sendOption, setSendOption] = useState("now")
    const [selectedDate, setSelectedDate] = useState("")
    const [selectedTime, setSelectedTime] = useState("")
    const [isLoader, setIsLoader] = useState(false)
    const router = useRouter()
    const dispatch = useAppDispatch()
    const { templatesData } = useAppSelector((state: any) => state?.whatsapp);
    const { groupData } = useAppSelector((state: any) => state?.whatsapp);

    useEffect(() => {
        dispatch(getGroup())
        dispatch(getTemplatesData())
    }, [])

    const tempData = templatesData?.templatesData?.data?.filter((item: any) => {
        return item?.status === "APPROVED"
    })

    // Editor Handle
    const handleChange = (value: string) => {
        setText(value)
        setTextError("")
    }

    // Remove group
    const removeGroup = (groupId: number) => {
        setSelectedGroups(selectedGroups.filter((group) => group?.id !== groupId))
    }

    // Add group dynamically
    const addGroup = (group: any) => {
        if (!selectedGroups.find((g) => g.id === group.id)) {
            setSelectedGroups([...selectedGroups, group])
        }
        setShowGroupDropdown(false)
    }

    // Send Message
    const handleSend = () => {
        if (!text) {
            setTextError("Message cannot be empty")
            return
        }
        toast.success("Message has been sent successfully!")
    }

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        // ✅ Validation
        if (!selectedTemplate) {
            toast.error("Please select a template.");
            return;
        }
        if (!selectedGroups || selectedGroups.length === 0) {
            toast.error("Please select at least one group.");
            return;
        }


        setIsLoader(true)
        const data = {
            tempName: selectedTemplate,
            groupId: selectedGroups?.map((i) => i?.id),
        }

        const result = await dispatch(groupSend(data)) as any
        if (result?.payload?.status === 200) {
            if (result?.payload?.data?.result?.error?.error_user_msg) {
                toast.error(result?.payload?.data?.result?.error?.error_user_msg)
                setIsLoader(false)
            } else if (result?.payload?.data?.result?.error?.error_data?.details) {
                toast.error(result?.payload?.data?.result?.error?.error_data?.details)
                setIsLoader(false)
            } else {
                toast.success("Message send successfully!")
                setIsLoader(false)
                router.push("/whatsapp/messages")
            }
        } else if (result?.payload?.status === 207) {
            toast.error(result?.payload?.data?.message)
            setIsLoader(false)
        }
        else {
            toast.error("Failed to send message. Please try again.")
            setIsLoader(false)
        }
        // Call API here
    };


    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="bg-white px-6 pt-8 pb-6">
                <h1 className="text-2xl font-bold text-gray-900 mb-1">New Bulk Message</h1>
                <div className="text-sm flex items-center gap-1 text-gray-900">
                    <span className="font-medium hover:text-gray-900 cursor-pointer">Messages</span>
                    <FaAngleRight size={14} className="text-gray-600" />
                    <span className="font-medium text-gray-900">New Bulk Message</span>
                </div>
                <p>Create and send messages to multiple groups at once</p>
            </div>

            {/* Template Section */}
            <div className="px-6">
                <label className="block text-base font-medium mb-2">Template</label>
                <div className="relative">
                    <select
                        value={selectedTemplate}
                        onChange={(e) => setSelectedTemplate(e.target.value)}
                        className="w-full px-4 py-2 border border-[#BABFC7] rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent appearance-none bg-white"
                    >
                        <option value="">Select</option>
                        {tempData?.map((item: any) => {
                            return <option key={item?.id} value={item?.name} className="text-black">{item?.name}</option>
                        })}
                    </select>
                    <div className="absolute right-3 top-1/2 transform -translate-y-1/2">
                        <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                        </svg>
                    </div>
                </div>
            </div>

            {/* Message Editor */}
            {/* <div className="bg-white rounded-lg p-6 mx-6 shadow-sm">
                <div className="mb-8">
                    <QuillEditor handleChange={handleChange} text={text} />
                    <span className="text-red-500 text-sm mt-1">{textError}</span>
                </div>
            </div> */}

            {/* Selected Groups */}
            <div className="px-8 mb-8">
                <div className="rounded-lg pt-14">
                    <div className="flex items-center justify-between mb-4 relative">
                        <h3 className="text-lg font-semibold text-gray-900">
                            Selected Groups ({selectedGroups?.length})
                        </h3>
                        <div className="relative">
                            <button
                                onClick={() => setShowGroupDropdown(!showGroupDropdown)}
                                className="flex items-center space-x-2 text-green-600 hover:text-green-700 font-medium"
                                style={{ color: "#25D366" }}
                            >
                                <AiOutlinePlus className="w-4 h-4" />
                                <span>Add More Groups</span>
                            </button>

                            {showGroupDropdown && (
                                <div className="absolute left-0 mt-2 w-48 bg-white border rounded-lg shadow-lg z-20">
                                    {groupData?.groups?.filter((group: any) => !selectedGroups?.some((g) => g?.id === group?.id))?.map((group: any) => (
                                        <div
                                            key={group?.id}
                                            onClick={() => addGroup(group)}
                                            className="px-4 py-2 text-sm hover:bg-gray-100 cursor-pointer"
                                        >
                                            {group?.groupName} ({group?.contactIds?.length})
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>
                    </div>

                    {/* Groups Grid */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5 gap-3 sm:gap-4">
                        {selectedGroups?.map((group) => (
                            <div
                                key={group.id}
                                className="relative flex items-center px-3 sm:px-4 border border-gray-200 rounded-xl bg-white min-h-[80px] sm:min-h-[90px]"
                                style={{
                                    boxShadow: "-1px 0px 10px rgba(0, 0, 0, 0.1), 1px 1px 10px rgba(0, 0, 0, 0.1)",
                                }}
                            >
                                <div className="w-12 h-12 flex-shrink-0 p-1.5 rounded-md flex items-center justify-center bg-[#F2F2F2] shadow">
                                    <img
                                        src="https://upload.wikimedia.org/wikipedia/commons/6/6b/WhatsApp.svg"
                                        alt="WhatsApp"
                                        className="w-8 h-8 object-contain"
                                    />
                                </div>

                                <div className="ml-3 flex-1 min-w-0 pr-6">
                                    <p className="text-sm font-semibold text-gray-900 truncate">{group?.groupName}</p>
                                    <div className="flex flex-col items-start mt-1 space-y-1">
                                        <span className="text-[10px] rounded px-2 py-0.5 bg-[#F5F5F5] text-gray-600">
                                            {group?.category}
                                        </span>
                                        <span className="text-[10px] text-gray-500">{group?.contactIds?.length} members</span>
                                    </div>
                                </div>
                                <button
                                    onClick={() => removeGroup(group?.id)}
                                    className="absolute right-2 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors p-1 rounded-full hover:bg-gray-100"
                                >
                                    <AiOutlineClose size={12} />
                                </button>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Send Options */}
                {/* <div className="bg-white rounded-lg px-6 py-4 mt-14 shadow-sm">
                    <h3 className="text-lg font-semibold text-gray-900 mb-4">Send Options</h3>

                    <div className="flex items-center space-x-6 mb-6">
                        <label className="flex items-center">
                            <input
                                type="radio"
                                name="sendOption"
                                value="now"
                                checked={sendOption === "now"}
                                onChange={(e) => setSendOption(e.target.value)}
                                className="w-4 h-4 text-blue-600 border-gray-300 focus:ring-blue-500"
                            />
                            <span className="ml-2 text-gray-700">Send Now</span>
                        </label>
                        <label className="flex items-center">
                            <input
                                type="radio"
                                name="sendOption"
                                value="schedule"
                                checked={sendOption === "schedule"}
                                onChange={(e) => setSendOption(e.target.value)}
                                className="w-4 h-4 text-blue-600 border-gray-300 focus:ring-blue-500"
                            />
                            <span className="ml-2 text-gray-700">Schedule</span>
                        </label>
                    </div>

                    {sendOption === "schedule" && (
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                            <input
                                type="date"
                                value={selectedDate}
                                onChange={(e) => setSelectedDate(e.target.value)}
                                className="w-full px-4 py-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                            />
                            <input
                                type="time"
                                value={selectedTime}
                                onChange={(e) => setSelectedTime(e.target.value)}
                                className="w-full px-4 py-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                            />
                            <select className="w-full px-4 py-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 appearance-none">
                                <option>UTC+00:00</option>
                                <option>UTC+05:30</option>
                                <option>UTC-05:00</option>
                            </select>
                        </div>
                    )}
                </div> */}

                {/* Bottom Actions */}
                <div className="flex items-center justify-end mt-8 pt-8 border-t border-gray-200">
                    {/* <div className="text-gray-600">
                        Estimated Recipients: <span className="font-semibold">560</span>
                    </div> */}
                    <div className="flex space-x-3 mr-10">
                        <button disabled={isLoader}
                            className="px-6 py-2.5 border border-gray-300 text-gray-700 rounded-md hover:bg-gray-50 transition-colors"
                            onClick={() => router.push("/whatsapp/messages")}
                        >
                            Cancel
                        </button>
                        <button disabled={isLoader}
                            onClick={handleSubmit}
                            className="px-6 py-2.5 text-white rounded-md font-medium hover:opacity-90 transition-opacity"
                            style={{ backgroundColor: "#25D366" }}
                        >
                            {isLoader ? "Sending Message..." : "Send Message"}
                        </button>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default BulkMessagePage

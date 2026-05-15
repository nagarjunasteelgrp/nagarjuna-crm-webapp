"use client"

import { useEffect, useRef, useState } from "react"
import { FiPaperclip } from "react-icons/fi";
import { AiOutlinePicture } from "react-icons/ai";
import { FiVideo } from "react-icons/fi";
import { getTemplatesData, getWpMessage, sendTempMsg } from "@/lib/features/whatsapp/whatsappSlice";
import { useAppDispatch, useAppSelector } from "@/lib/store";
import { toast } from "react-toastify";
import { getUsers } from "@/lib/features/dashboard/dashboardSlice";
import { getContactWpData } from "@/lib/features/contact/contactSlice";

// const options = [
//     { label: "919100493743", value: "919100493743" },
//     { label: "916352432738", value: "916352432738" },
//     { label: "919879943942", value: "919879943942" },
// ];

const NewMessage = () => {
    const [selectedDate, setSelectedDate] = useState("2025-06-19");
    const [selectedTime, setSelectedTime] = useState("13:00")
    const [message, setMessage] = useState("")
    const [search, setSearch] = useState("");
    const [showDropdown, setShowDropdown] = useState(false);
    const dropdownRef = useRef<HTMLDivElement>(null);
    const fileInputRef = useRef<HTMLInputElement>(null);
    const [selectedContact, setSelectedContact] = useState("");
    const [selectedTemplate, setSelectedTemplate] = useState("");
    const [isLoader, setIsLoader] = useState(false)
    const dispatch = useAppDispatch()
    const { templatesData } = useAppSelector((state: any) => state?.whatsapp);
    const { ContactWpData } = useAppSelector((state) => state.contact)

    useEffect(() => {
        dispatch(getContactWpData())
    }, [dispatch])

    const options = ContactWpData?.contacts?.map((item: any) => {
        return { label: `${item?.personName} (${item?.phone})`, value: item?.phone }
    })

    const tempData = templatesData?.templatesData?.data?.filter((item: any) => {
        return item?.status === "APPROVED"
    })
    const handleDivClick = () => {
        fileInputRef.current?.click();
    };

    const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        const file = event.target.files?.[0];
        if (file) {
            console.log("Selected File:", file);
        }
    };

    const filteredOptions = options?.filter((option: { label: string }) =>
        option?.label?.toLowerCase().includes(search.toLowerCase())
    );

    const handleSelect = (option: any) => {
        setSelectedContact(option?.value);
        setSearch(option.label);
        setShowDropdown(false);
    };

    useEffect(() => {
        dispatch(getTemplatesData())
        dispatch(getWpMessage())
    }, [])


    // Outside Click Logic
    useEffect(() => {
        const handleClickOutside = (event: any) => {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
                setShowDropdown(false);
            }
        };

        document.addEventListener("mousedown", handleClickOutside);
        return () => {
            document.removeEventListener("mousedown", handleClickOutside);
        };
    }, []);

    const handleSend = async () => {
        if (!selectedContact) {
            toast.error("Please select a contact");
            return;
        }
        if (!selectedTemplate) {
            toast.error("Please select a template");
            return;
        }

        setIsLoader(true)
        const data = {
            tempName: selectedTemplate,
            phoneNumber: selectedContact,
            components: null,
            lanCode: "en_US"
        }

        const result = await dispatch(sendTempMsg(data)) as any
        if (result?.payload?.status === 200) {
            if (result?.payload?.data?.result?.error?.error_user_msg) {
                toast.error(result?.payload?.data?.result?.error?.error_user_msg)
                setIsLoader(false)
            } else if (result?.payload?.data?.result?.error?.error_data?.details) {
                toast.error(result?.payload?.data?.result?.error?.error_data?.details)
                setIsLoader(false)
            } else {
                toast.success("Template has been created successfully!")
                setIsLoader(false)
                setSelectedContact("")
                setSearch("")
                setSelectedTemplate("")
                dispatch(getWpMessage())
            }
        }
        else {
            toast.error("Failed to create template. Please try again.")
            setIsLoader(false)
        }
    };



    return (
        <div
            className="bg-white rounded-lg p-6 mb-6 shadow-sm"
            style={{
                backgroundColor: "#FFFFFF",
                borderRadius: "12px",
                boxShadow: "-1px 0px 10px rgba(0, 0, 0, 0.1), 1px 1px 10px rgba(0, 0, 0, 0.1)",
            }}
        >
            <h2 className="text-lg font-bold mb-4">New Message</h2>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 mb-4">
                <div>
                    <label className="block text-sm font-medium mb-2">Contacts</label>

                    <div className="relative" ref={dropdownRef}>
                        <input
                            type="text"
                            placeholder="Search"
                            className="w-full px-3 py-2 border border-[#BABFC7] rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent cursor-pointer"
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            onFocus={() => setShowDropdown(true)}
                        />

                        {/* Arrow Icon with rotation */}
                        <div className={`absolute right-3 top-2.5 transform transition-transform ${showDropdown ? "rotate-180" : "rotate-0"}`}>
                            <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                            </svg>
                        </div>

                        {showDropdown && filteredOptions?.length > 0 && (
                            <div className="absolute z-10 mt-1 w-full bg-white border border-gray-300 rounded-md shadow-lg max-h-48 overflow-auto">
                                {filteredOptions?.map((option: any) => (
                                    <div
                                        key={option?.value}
                                        onClick={() => {
                                            handleSelect(option);
                                            setShowDropdown(false); // Close on option click
                                        }}
                                        className="px-3 py-2 cursor-pointer hover:bg-gray-100"
                                    >
                                        {option?.label}
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>
                </div>


                <div>
                    <label className="block text-sm font-medium mb-2">Template</label>
                    <div className="relative">
                        <select
                            className="w-full px-3 py-2 border border-[#BABFC7] rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent appearance-none"
                            defaultValue=""
                            value={selectedTemplate}
                            onChange={(e) => setSelectedTemplate(e.target.value)}
                        >
                            <option value="" >
                                Select templates
                            </option>
                            {tempData?.map((item: any) => {
                                return <option key={item?.id} value={item?.name} className="text-black">{item?.name}</option>
                            })}
                        </select>

                        <div className="absolute right-3 top-2.5">
                            <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                            </svg>
                        </div>
                    </div>
                </div>
            </div>

            {/* <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                <div>
                    <label className="block text-sm font-medium mb-2">Schedule</label>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="relative">
                            <input
                                type="date"
                                value={selectedDate}
                                onChange={(e) => setSelectedDate(e.target.value)}
                                placeholder="Select Date"
                                className="w-full px-4 py-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                            />
                        </div>
                        <div className="relative">
                            <input
                                type="time"
                                value={selectedTime}
                                onChange={(e) => setSelectedTime(e.target.value)}
                                placeholder="Select Time"
                                className="w-full px-4 py-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                            />
                        </div>
                    </div>
                </div>
            </div>
            <div className="mb-4">
                <label className="block text-sm font-medium  mb-2">Message</label>
                <textarea
                    placeholder="Type your Message here..."
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    rows={6}
                    className="w-full px-3 py-2 border border-[#BABFC7] rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
                />
            </div> */}

            <div className="flex items-center justify-end">
                {/* <div
                    className="flex items-center space-x-4 border border-[#BABFC7] rounded-md px-5 py-1.5 cursor-pointer hover:bg-gray-50"
                    onClick={handleDivClick}
                >
                    <span className="text-sm text-gray-600">Attach Media</span>

                    <div className="flex space-x-2">
                        <button
                            type="button"
                            className="p-1.5 text-gray-500 hover:text-gray-600 rounded-md hover:bg-gray-100"
                            onClick={(e) => {
                                e.stopPropagation();
                                fileInputRef.current?.click();
                            }}
                        >
                            <FiPaperclip className="w-4 h-4" />
                        </button>

                        <button
                            type="button"
                            className="p-1.5 text-gray-500 hover:text-gray-600 rounded-md hover:bg-gray-100"
                            onClick={(e) => {
                                e.stopPropagation();
                                fileInputRef.current?.click();
                            }}
                        >
                            <AiOutlinePicture className="w-4 h-4" />
                        </button>

                        <button
                            type="button"
                            className="p-1.5 text-gray-500 hover:text-gray-600 rounded-md hover:bg-gray-100"
                            onClick={(e) => {
                                e.stopPropagation();
                                fileInputRef.current?.click();
                            }}
                        >
                            <FiVideo className="w-4 h-4" />
                        </button>
                    </div>

                    <input
                        type="file"
                        ref={fileInputRef}
                        onChange={handleFileChange}
                        className="hidden"
                    />
                </div> */}


                <button
                    className="flex items-center justify-center text-white font-medium"
                    onClick={() => handleSend()}
                    disabled={isLoader}
                    style={{
                        backgroundColor: "#0066FF",
                        padding: "11.62px 17.89px",
                        borderRadius: "11.62px",
                        gap: "11.62px",
                        width: "158.78px",
                        height: "48.24px",
                    }}
                >
                    {isLoader ? "Sending Now..." : "Send Now"}
                </button>

            </div>
        </div>
    )
}

export default NewMessage

"use client"

import { deleteTemplatesData, getTemplatesData } from "@/lib/features/whatsapp/whatsappSlice"
import { useAppDispatch, useAppSelector } from "@/lib/store"
import { useRouter } from "next/navigation"
import { useEffect, useState } from "react"
import { BsCheckLg } from "react-icons/bs"
import { FiChevronDown, FiClock, FiEdit, FiMoreVertical, FiTrash2 } from "react-icons/fi"
import { GoPlus } from "react-icons/go"
import { IoCopyOutline, IoFilterSharp } from "react-icons/io5"
import { toast } from "react-toastify"

interface Template {
  id: number
  title: string
  category: "Marketing" | "Utility"
  content: string
  variables: string[]
  status: "Approved" | "Pending"
}

const WhatsAppTemplates = () => {
  const [selectedCategory, setSelectedCategory] = useState("")
  const [isLoader, setIsLoader] = useState(false)
  const router = useRouter();
  const dispatch = useAppDispatch()
  const { templatesData } = useAppSelector((state: any) => state?.whatsapp);

  useEffect(() => {
    dispatch(getTemplatesData())
  }, [])


  const getStatusIcon = (status: string) => {
    if (status === "APPROVED") {
      return (
        <div className="w-6 h-6 flex items-center justify-center rounded-full bg-green-500">
          <BsCheckLg className="text-white w-4 h-4   font-bold" />
        </div>
      )
    }
    return <FiClock className="w-4 h-4 text-[#EA580C]" />
  }

  const getStatusColor = (status: string) => {
    return status === "APPROVED" ? "text-[#16A34A]" : "text-[#EA580C]"
  }


  const handelOnDeleteTemplate = async (name: string) => {
    setIsLoader(true)
    const result = await dispatch(deleteTemplatesData(name)) as any
    if (result?.payload?.success) {
      if (result?.payload?.result?.error?.error_user_msg) {
        toast.error(result?.payload?.result?.error?.error_user_msg)
        setIsLoader(false)
      } else {
        toast.success("Template has been delete successfully!")
        dispatch(getTemplatesData())
        setIsLoader(false)
      }
    }
    else {
      toast.error("Failed to delete template. Please try again.")
      setIsLoader(false)
    }
  }

  const filterData = selectedCategory ? templatesData?.templatesData?.data?.filter((item: { category: string, previous_category: string }) => item?.previous_category ? item?.previous_category === selectedCategory : item?.category === selectedCategory) : templatesData?.templatesData?.data

  return (
    <div className="min-h-screen ">
      {/* Header Section */}
      <div className="bg-white px-4 sm:px-6 pt-8 pb-6">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div className="relative w-full sm:w-48">
            <IoFilterSharp className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-500 pointer-events-none" />
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="appearance-none bg-white border border-gray-300 rounded-md pl-10 pr-8 py-2 text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent w-full"
            >
              <option value="">All</option>
              <option value="MARKETING">Marketing</option>
              <option value="UTILITY">Utility</option>
            </select>
            <FiChevronDown className="absolute right-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
          </div>

          <div className="flex justify-end items-center">
            <button
              onClick={() => router.push("/whatsapp/createtemplate")}
              className="px-5 py-2.5 text-white rounded-[11.62px] font-medium hover:opacity-90 transition-opacity flex items-center gap-3 w-full sm:w-auto justify-center"
              style={{ backgroundColor: "#25D366" }}
            >
              <GoPlus size={18} className="text-white font-bold" />
              <span>Create New Template</span>
            </button>
          </div>
        </div>
      </div>

      {/* Templates Grid */}
      <div className="px-4 sm:px-6 pb-10">
        <div className="grid grid-cols-1 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3 2xl:grid-cols-3 gap-4 lg:gap-6">
          {filterData?.map((template: any) => (
            <div
              key={template?.id}
              className="bg-white rounded-lg p-4 lg:p-5 shadow-sm border border-gray-100 hover:shadow-md transition-shadow flex flex-col justify-between w-full"
              style={{
                backgroundColor: "#FFFFFF",
                borderRadius: "12px",
                boxShadow: "-1px 0px 10px rgba(0, 0, 0, 0.1), 1px 1px 10px rgba(0, 0, 0, 0.1)",
                minHeight: "280px", // Increased minimum height for better content distribution
                maxWidth: "100%", // Ensure cards don't exceed container width
              }}
            >
              {/* Card Header */}
              <div className="flex items-start justify-between mb-3">
                <div className="flex-1 min-w-0">
                  {" "}
                  {/* min-w-0 prevents flex item from overflowing */}
                  <h3 className="font-semibold text-sm lg:text-base mb-2 truncate">{template?.name}</h3>
                  <span className="inline-block px-2 py-1 rounded-[6.43px] text-xs font-medium text-[#1D4ED8] bg-[#DBEAFE]">
                    {template?.previous_category || template?.category}
                  </span>
                </div>

                {/* <button className="p-1 flex-shrink-0">
                  <FiMoreVertical className="w-4 h-4" />
                </button> */}
              </div>

              {/* Card Body with Flexible Space */}
              <div className="flex-1 flex flex-col justify-between">
                <div className="flex-1">
                  <div className="mb-4">
                    <p className="text-sm lg:text-base text-gray-700 leading-relaxed line-clamp-3">
                      {template?.content}
                    </p>
                  </div>
                  <div className="mb-4">
                    <p className="text-xs font-medium text-gray-600 mb-2">Variables:</p>
                    <div className="flex flex-wrap gap-1">
                      {template?.components?.map((variable: any, index: number) => (
                        <span
                          key={index}
                          className="inline-block text-xs font-mono bg-gray-100 px-2 py-1 rounded text-gray-700"
                        >
                          {variable?.type} - {variable?.text}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Footer Always at Bottom */}
                <div className="flex items-center justify-between pt-3 border-t border-gray-100 mt-auto">
                  {/* Status */}
                  <div className="flex items-center gap-2">
                    {getStatusIcon(template?.status)}
                    <span className={`text-xs font-medium ${getStatusColor(template?.status)}`}>{template?.status}</span>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex items-center gap-1">
                    <button disabled
                      className="p-1.5 text-[#4B5563] rounded transition-colors hover:bg-gray-100"
                      title="Copy Template"
                    >
                      <IoCopyOutline className="w-4 h-4 lg:w-5 lg:h-5" />
                    </button>
                    <button disabled
                      className="p-1.5 text-[#4B5563] rounded transition-colors hover:bg-gray-100"
                      title="Edit Template"
                    >
                      <FiEdit className="w-4 h-4 lg:w-5 lg:h-5" />
                    </button>
                    <button disabled={isLoader} onClick={() => handelOnDeleteTemplate(template?.name)}
                      className="p-1.5 text-[#4B5563] rounded transition-colors hover:bg-gray-100 flex gap-0.5"
                      title="Delete Template"
                    >
                      <FiTrash2 className="w-4 h-4 lg:w-5 lg:h-5" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default WhatsAppTemplates

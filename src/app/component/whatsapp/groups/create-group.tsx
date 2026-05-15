"use client"
import { useEffect, useRef, useState } from "react"
import { FaAngleRight } from "react-icons/fa"
import { FiChevronDown, FiFilter } from "react-icons/fi"
import { AgGridReact, type AgGridReact as AgGridReactType } from "ag-grid-react"
import type { ColDef } from "ag-grid-community"
import "ag-grid-community/styles/ag-grid.css"
import "ag-grid-community/styles/ag-theme-alpine.css"
import { useRouter } from "next/navigation"
import { toast } from "react-toastify"
import { useAppDispatch, useAppSelector } from "@/lib/store"
import { getUsers } from "@/lib/features/dashboard/dashboardSlice"
import { createGroup } from "@/lib/features/whatsapp/whatsappSlice"
import { getContactWpData } from "@/lib/features/contact/contactSlice"

const CreateGroup = () => {
    const [group, setGroup] = useState({
        groupName: "",
        category: "Business",
        description: "",
    })

    const [searchTerm, setSearchTerm] = useState("")
    const [selectedContacts, setSelectedContacts] = useState<number[]>([])
    const [isLoader, setIsLoader] = useState(false)
    const router = useRouter()
    const gridRef = useRef<AgGridReactType<any>>(null)
    const dispatch = useAppDispatch()
    const { ContactWpData } = useAppSelector((state) => state.contact)

    useEffect(() => {
        dispatch(getContactWpData())
    }, [dispatch])

    const columnDefs: ColDef[] = [
        {
            field: "personName", headerName: "Contact Name", width: 385, headerCheckboxSelection: true, headerCheckboxSelectionFilteredOnly: true, checkboxSelection: true,
            cellRenderer: (params: any) => (
                <div className="flex items-center gap-3 h-full">
                    <img
                        src={params?.data?.profilePicture || "/person_logo.svg"}
                        alt={params.data.name}
                        className="w-8 h-8 rounded-full bg-gray-200 object-cover"
                    />
                    <span className="text-gray-900 font-medium">{params?.data?.personName}</span>
                </div>
            )
        },
        { field: "phone", headerName: "Phone Number", width: 250 },
        { field: "contactType", headerName: "Contact Type", width: 250 },
        {
            field: "user", headerName: "Salesperson Name", width: 250,
            cellRenderer: (params: any) => (
                <div className="flex items-center gap-3 h-full">
                    <span className="text-gray-900 font-medium">{params?.data?.user?.name}</span>
                </div>
            )
        },
    ]

    const defaultColDef: ColDef = {
        sortable: true,
        filter: true,   // 🔹 enable filter
        floatingFilter: true, // 🔹 optional: search box under headers
        cellStyle: { fontSize: "14px", fontFamily: "Inter", display: "flex", alignItems: "center" },
    }

    const onSelectionChanged = () => {
        const selectedRows = gridRef.current?.api?.getSelectedRows() || []
        const selectedIds = selectedRows.map((row: any) => row.id)
        setSelectedContacts(selectedIds)
    }

    const filteredContacts = ContactWpData?.contacts?.filter(
        (contact: any) =>
            contact?.contactType?.toLowerCase()?.includes(searchTerm?.toLowerCase()) ||
            contact?.personName?.toLowerCase()?.includes(searchTerm?.toLowerCase()) ||
            contact?.phone?.includes(searchTerm) ||
            contact?.user?.name?.toLowerCase()?.includes(searchTerm?.toLowerCase())
    )

    // handle input changes dynamically
    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
        const { name, value } = e.target
        setGroup((prev) => ({ ...prev, [name]: value }))
    }

    // 🔹 Validation + Submit
    const handleCreateGroup = async () => {
        if (!group.groupName.trim()) {
            toast.error("Group Name is required")
            return
        }
        if (!group.category) {
            toast.error("Category is required")
            return
        }
        if (!group.description.trim()) {
            toast.error("Description is required")
            return
        }
        if (selectedContacts.length === 0) {
            toast.error("Please select at least one contact")
            return
        }

        // ✅ All validations passed
        const payload = { ...group, userIds: selectedContacts }

        setIsLoader(true)
        const data = {
            groupName: group?.groupName,
            description: group?.description,
            category: group?.category,
            contactIds: selectedContacts,
        }

        const result = await dispatch(createGroup(data)) as any
        if (result?.payload?.status === 201) {
            if (result?.payload?.data?.result?.error?.error_user_msg) {
                toast.error(result?.payload?.data?.result?.error?.error_user_msg)
                setIsLoader(false)
            } else {
                toast.success("Group has been created successfully!")
                router.push("/whatsapp/groups")
                setIsLoader(false)
            }
        } else {
            toast.error("Failed to create group. Please try again.")
            setIsLoader(false)
        }

    }


    return (
        <div className="min-h-screen h-auto">
            {/* Header */}
            <div className="bg-white px-6 pt-8 pb-6">
                <h1 className="text-2xl font-bold">Create New Group</h1>
                <div className="text-sm flex items-center gap-1 text-gray-900">
                    <span className="font-medium hover:text-gray-900 cursor-pointer">Groups</span>
                    <FaAngleRight size={14} className="text-gray-600" />
                    <span className="font-medium text-gray-900">Create New Group</span>
                </div>
            </div>

            {/* Form Section */}
            <div className="p-6 mx-6 mb-10 bg-white rounded-lg shadow">
                <div className="bg-white rounded-lg mb-6">
                    <h2 className="text-lg font-bold mb-6">New Group</h2>
                    <div className="space-y-6">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            {/* Group Name */}
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">Group Name</label>
                                <input
                                    type="text"
                                    name="groupName"
                                    value={group.groupName}
                                    onChange={handleChange}
                                    placeholder="Enter group name"
                                    className="w-full px-4 py-3 border border-[#BABFC7] rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                />
                            </div>

                            {/* Category */}
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">Category</label>
                                <div className="relative">
                                    <select
                                        name="category"
                                        value={group.category}
                                        onChange={handleChange}
                                        className="w-full px-4 py-3 border border-[#BABFC7] rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent appearance-none bg-white"
                                    >
                                        <option value="Business">Business</option>
                                        <option value="Personal">Personal</option>
                                        <option value="Marketing">Marketing</option>
                                        <option value="Support">Support</option>
                                    </select>
                                    <FiChevronDown className="absolute right-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400 pointer-events-none" />
                                </div>
                            </div>
                        </div>

                        {/* Description */}
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">Description</label>
                            <textarea
                                name="description"
                                value={group.description}
                                onChange={handleChange}
                                placeholder="Enter group description"
                                rows={4}
                                className="w-full px-4 py-3 border border-[#BABFC7] rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
                            />
                        </div>
                    </div>
                </div>

                {/* Contacts Section */}
                <div className="bg-white rounded-lg">
                    {/* Search Bar */}
                    {/* <div className="relative mb-6">
                        <FiFilter className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                        <input
                            type="text"
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            placeholder="Search Contacts"
                            className="w-full pl-10 pr-4 py-3 border border-[#BABFC7] rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        />
                    </div> */}

                    {/* AG Grid Table */}
                    {filteredContacts?.length > 0 ? (
                        <div className="ag-theme-alpine w-full h-[380px] ">
                            <AgGridReact
                                ref={gridRef}
                                rowData={filteredContacts}
                                columnDefs={columnDefs}
                                defaultColDef={defaultColDef}
                                rowSelection="multiple"
                                suppressRowClickSelection={true}
                                onSelectionChanged={onSelectionChanged}
                                headerHeight={35}
                                rowHeight={45}
                                getRowId={(params) => params.data.id.toString()}
                            />
                        </div>
                    ) : (
                        <div className="flex justify-center items-center text-gray-600 h-32">No Contacts Found</div>
                    )}

                    {/* Action Buttons */}
                    <div className="flex items-center justify-end gap-3 mt-6">
                        <button
                            disabled={isLoader}
                            className="px-6 py-2.5 border border-gray-300 text-gray-700 rounded-md hover:bg-gray-50 transition-colors"
                            onClick={() => router.push("/whatsapp/groups")}
                        >
                            Cancel
                        </button>
                        <button
                            className="px-6 py-2.5 text-white rounded-[11.62px] font-medium hover:opacity-90 transition-opacity"
                            onClick={handleCreateGroup}
                            style={{ backgroundColor: "#25D366" }}
                            disabled={isLoader}
                        >
                            {isLoader ? "Createing Group..." : "Create Group"}
                        </button>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default CreateGroup

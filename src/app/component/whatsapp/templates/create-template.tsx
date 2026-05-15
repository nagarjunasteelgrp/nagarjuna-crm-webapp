// "use client"

// import { useRouter } from "next/navigation"
// import { useEffect, useRef, useState } from "react"
// import { AiOutlinePicture } from "react-icons/ai"
// import { FaAngleRight } from "react-icons/fa"
// import { FiChevronDown, FiPaperclip, FiImage, FiVideo } from "react-icons/fi"
// import { toast } from "react-toastify"
// import QuillEditor from "../../QuillEditor"

// const CreateTemplate = () => {
//     const [templateName, setTemplateName] = useState("")
//     const [headerName, setHeaderName] = useState("")
//     const [category, setCategory] = useState("General")
//     const [body, setBody] = useState("")
//     const [isDropdownOpen, setIsDropdownOpen] = useState(false)
//     const router = useRouter();
//     const dropdownRef = useRef<HTMLDivElement>(null);
//     const [textError, setTextError] = useState<string>('');
//     const [text, setText] = useState<string>('');
//     const fileInputRef = useRef<HTMLInputElement>(null);

//     const handleDivClick = () => {
//         fileInputRef.current?.click();
//     };

//     const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
//         const file = event.target.files?.[0];
//         if (file) {
//             console.log("Selected File:", file);
//         }
//     };


//     const handleChange = (value: string) => {
//         setText(value);
//         setTextError("")
//     };


//     const categories = ["MARKETING", "UTILITY"]

//     const handleCategorySelect = (selectedCategory: string) => {
//         setCategory(selectedCategory)
//         setIsDropdownOpen(false)
//     }

//     useEffect(() => {
//         const handleClickOutside = (event: any) => {
//             if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
//                 setIsDropdownOpen(false);
//             }
//         };

//         document.addEventListener("mousedown", handleClickOutside);
//         return () => {
//             document.removeEventListener("mousedown", handleClickOutside);
//         };
//     }, []);

//     return (
//         <div className=" ">
//             {/* Header */}
//             <div className="bg-white px-6 pt-8 pb-6">
//                 <h1 className="text-2xl font-bold">New Template</h1>
//                 <div className="text-sm flex items-center gap-1 text-gray-900">
//                     <span className="font-medium hover:text-gray-900 cursor-pointer">Templates</span>
//                     <FaAngleRight size={14} className="text-gray-600" />
//                     <span className="font-medium text-gray-900">New Template</span>
//                 </div>
//             </div>

//             {/* Form Section */}
//             <div
//                 className="p-6 mx-6 mb-6"
//                 style={{
//                     backgroundColor: "#FFFFFF",
//                     borderRadius: "12px",
//                     boxShadow: "-1px 0px 10px rgba(0, 0, 0, 0.1), 1px 1px 10px rgba(0, 0, 0, 0.1)",
//                 }}
//             >
//                 {/* Grid for Template Name and Category */}
//                 <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">

//                     {/* Template Name */}
//                     <div>
//                         <label className="block text-sm font-medium mb-2">Template Name</label>
//                         <input
//                             type="text"
//                             value={templateName}
//                             onChange={(e) => setTemplateName(e.target.value)}
//                             placeholder="Enter Template Name"
//                             className="w-full px-4 py-3 border border-[#BABFC7] rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
//                         />
//                     </div>
//                     <div>
//                         <label className="block text-sm font-medium mb-2">Header Name</label>
//                         <input
//                             type="text"
//                             value={headerName}
//                             onChange={(e) => setHeaderName(e.target.value)}
//                             placeholder="Enter Template Name"
//                             className="w-full px-4 py-3 border border-[#BABFC7] rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
//                         />
//                     </div>

//                     {/* Category */}
//                     <div>
//                         <label className="block text-sm font-medium mb-2">Category</label>

//                         {/* Wrap with ref */}
//                         <div className="relative" ref={dropdownRef}>

//                             <button
//                                 type="button"
//                                 onClick={() => setIsDropdownOpen(!isDropdownOpen)}
//                                 className="w-full px-4 py-3 border border-[#BABFC7] rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white text-left flex items-center justify-between"
//                             >
//                                 <span className="text-gray-700">{category}</span>

//                                 <FiChevronDown
//                                     className={`w-5 h-5 text-gray-400 transform transition-transform ${isDropdownOpen ? "rotate-180" : "rotate-0"}`}
//                                 />
//                             </button>

//                             {isDropdownOpen && (
//                                 <div className="absolute top-full left-0 right-0 mt-1 bg-white border border-gray-300 rounded-md shadow-lg z-10">
//                                     {categories.map((cat) => (
//                                         <button
//                                             key={cat}
//                                             type="button"
//                                             onClick={() => {
//                                                 handleCategorySelect(cat);
//                                                 setIsDropdownOpen(false); // Close after selection
//                                             }}
//                                             className={`w-full px-4 py-3 text-left hover:bg-gray-50 transition-colors ${category === cat ? "bg-blue-50 text-blue-600" : "text-gray-700"
//                                                 }`}
//                                         >
//                                             {cat}
//                                         </button>
//                                     ))}
//                                 </div>
//                             )}
//                         </div>
//                     </div>

//                 </div>

//                 {/* Body - Full Width */}
//                 {/* <div className="mb-6">
//                     <label className="block text-sm font-medium mb-2">Body</label>
//                     <div className="relative">
//                         <textarea
//                             value={body}
//                             onChange={(e) => setBody(e.target.value)}
//                             placeholder="Type your Message here..."
//                             rows={12}
//                             className="w-full px-4 py-3 border border-[#BABFC7] rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
//                         />
//                         {!body && (
//                             <div className="absolute top-16 left-4 text-gray-400 text-sm pointer-events-none">
//                                 <div>Hi {`{{1}}`}</div>
//                                 <div>This is your accepted email ID</div>
//                                 <div>for the nagarjuna</div>
//                             </div>
//                         )}
//                     </div>
//                 </div> */}
//                 <label className="block text-sm font-medium mb-2">Body</label>
//                 <div className='mb-16'>
//                     <span className="text-red-500 text-sm mt-1">{textError}</span>
//                     <QuillEditor handleChange={handleChange} text={text} />
//                 </div>

//                 {/* Attach Media and Buttons */}
//                 {/* <div>
//                     <div className="flex items-center justify-between flex-wrap gap-3">
//                         <div
//                             className="flex items-center space-x-4 border border-[#BABFC7] rounded-md px-5 py-1.5 cursor-pointer hover:bg-gray-50"
//                             onClick={handleDivClick}
//                         >
//                             <span className="text-sm text-gray-600">Attach Media</span>

//                             <div className="flex space-x-2">
//                                 <button
//                                     type="button"
//                                     className="p-1.5 text-gray-500 hover:text-gray-600 rounded-md hover:bg-gray-100"
//                                     onClick={(e) => {
//                                         e.stopPropagation();
//                                         fileInputRef.current?.click();
//                                     }}
//                                 >
//                                     <FiPaperclip className="w-4 h-4" />
//                                 </button>

//                                 <button
//                                     type="button"
//                                     className="p-1.5 text-gray-500 hover:text-gray-600 rounded-md hover:bg-gray-100"
//                                     onClick={(e) => {
//                                         e.stopPropagation();
//                                         fileInputRef.current?.click();
//                                     }}
//                                 >
//                                     <AiOutlinePicture className="w-4 h-4" />
//                                 </button>

//                                 <button
//                                     type="button"
//                                     className="p-1.5 text-gray-500 hover:text-gray-600 rounded-md hover:bg-gray-100"
//                                     onClick={(e) => {
//                                         e.stopPropagation();
//                                         fileInputRef.current?.click();
//                                     }}
//                                 >
//                                     <FiVideo className="w-4 h-4" />
//                                 </button>
//                             </div>

//                             <input
//                                 type="file"
//                                 ref={fileInputRef}
//                                 onChange={handleFileChange}
//                                 className="hidden"
//                             />
//                         </div>
//                     </div>
//                 </div> */}
//                 <div className="flex items-center justify-end gap-3 pt-3">
//                     <button type="button" className="px-6 py-2.5 border border-gray-300 text-gray-700 rounded-md hover:bg-gray-50 transition-colors"
//                         onClick={() => router.push("/whatsapp/template")}
//                     >
//                         Cancel
//                     </button>
//                     <button
//                         type="button"
//                         className="px-6 py-2.5 text-white rounded-md font-medium hover:opacity-90 transition-opacity"
//                         onClick={() => {
//                             toast.success("Template has been created successfully!")
//                         }}
//                         style={{ backgroundColor: "#25D366" }}
//                     >
//                         Create Template
//                     </button>
//                 </div>
//             </div>

//         </div>
//     )
// }

// export default CreateTemplate



"use client"

import { useRouter } from "next/navigation"
import { useEffect, useRef, useState } from "react"
import { FaAngleRight } from "react-icons/fa"
import { FiChevronDown } from "react-icons/fi"
import { toast } from "react-toastify"
import QuillEditor from "../../QuillEditor"
import { useAppDispatch } from "@/lib/store"
import { createTemplatesData } from "@/lib/features/whatsapp/whatsappSlice"

type TemplateForm = {
    templateName: string
    headerName: string
    category: string
    body: string
}

const CreateTemplate = () => {
    const [form, setForm] = useState<TemplateForm>({
        templateName: "",
        headerName: "",
        category: "MARKETING",
        body: "",
    })
    const dispatch = useAppDispatch()

    const [errors, setErrors] = useState<Partial<TemplateForm>>({})
    const [isDropdownOpen, setIsDropdownOpen] = useState(false)
    const [isLoader, setIsLoader] = useState(false)

    const router = useRouter()
    const dropdownRef = useRef<HTMLDivElement>(null)

    const categories = ["MARKETING", "UTILITY"]

    // ✅ handle input change in one place
    const handleChange = (field: keyof TemplateForm, value: string) => {
        setForm(prev => ({ ...prev, [field]: value }))
        setErrors(prev => ({ ...prev, [field]: "" })) // clear error when user types
    }

    // ✅ validation before submit
    const validate = (): boolean => {
        const newErrors: Partial<TemplateForm> = {}
        if (!form.templateName.trim()) newErrors.templateName = "Template name is required"
        if (!form.headerName.trim()) newErrors.headerName = "Header name is required"
        if (!form.body.trim()) newErrors.body = "Body is required"
        if (!form.category) newErrors.category = "Category is required"

        setErrors(newErrors)
        return Object.keys(newErrors).length === 0
    }

    const handleSubmit = async () => {
        if (!validate()) return
        setIsLoader(true)
        const data = {
            name: form?.templateName,
            headerName: form?.headerName,
            category: form?.category,
            body: form?.body,
        }

        const result = await dispatch(createTemplatesData(data)) as any
        if (result?.payload?.status === 200) {
            if (result?.payload?.data?.result?.error?.error_user_msg) {
                toast.error(result?.payload?.data?.result?.error?.error_user_msg)
                setIsLoader(false)
            }else{
                toast.success("Template has been created successfully!")
                router.push("/whatsapp/template")
                setIsLoader(false)
            }
        }
        else {
            toast.error("Failed to create template. Please try again.")
            setIsLoader(false)
        }


        // here you can call API to create template
        console.log("Form submitted ✅", form)
    }

    useEffect(() => {
        const handleClickOutside = (event: any) => {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
                setIsDropdownOpen(false)
            }
        }
        document.addEventListener("mousedown", handleClickOutside)
        return () => {
            document.removeEventListener("mousedown", handleClickOutside)
        }
    }, [])

    return (
        <div>
            {/* Header */}
            <div className="bg-white px-6 pt-8 pb-6">
                <h1 className="text-2xl font-bold">New Template</h1>
                <div className="text-sm flex items-center gap-1 text-gray-900">
                    <span
                        className="font-medium hover:text-gray-900 cursor-pointer"
                        onClick={() => router.push("/whatsapp/template")}
                    >
                        Templates
                    </span>
                    <FaAngleRight size={14} className="text-gray-600" />
                    <span className="font-medium text-gray-900">New Template</span>
                </div>
            </div>

            {/* Form Section */}
            <div
                className="p-6 mx-6 mb-6 bg-white rounded-xl shadow"
            >
                {/* Grid for Template Name + Header Name + Category */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                    {/* Template Name */}
                    <div>
                        <label className="block text-sm font-medium mb-2">Template Name</label>
                        <input
                            type="text"
                            value={form.templateName}
                            onChange={(e) => handleChange("templateName", e.target.value)}
                            placeholder="Enter Template Name"
                            className={`w-full px-4 py-3 border rounded-md focus:outline-none focus:ring-2 ${errors.templateName ? "border-red-500 focus:ring-red-400" : "border-gray-300 focus:ring-blue-500"
                                }`}
                        />
                        {errors.templateName && <p className="text-red-500 text-sm mt-1">{errors.templateName}</p>}
                    </div>

                    {/* Header Name */}
                    <div>
                        <label className="block text-sm font-medium mb-2">Header Name</label>
                        <input
                            type="text"
                            value={form.headerName}
                            onChange={(e) => handleChange("headerName", e.target.value)}
                            placeholder="Enter Header Name"
                            className={`w-full px-4 py-3 border rounded-md focus:outline-none focus:ring-2 ${errors.headerName ? "border-red-500 focus:ring-red-400" : "border-gray-300 focus:ring-blue-500"
                                }`}
                        />
                        {errors.headerName && <p className="text-red-500 text-sm mt-1">{errors.headerName}</p>}
                    </div>

                    {/* Category */}
                    <div>
                        <label className="block text-sm font-medium mb-2">Category</label>
                        <div className="relative" ref={dropdownRef}>
                            <button
                                type="button"
                                onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                                className={`w-full px-4 py-3 border rounded-md flex items-center justify-between ${errors.category ? "border-red-500" : "border-gray-300"
                                    }`}
                            >
                                <span className="text-gray-700">{form.category}</span>
                                <FiChevronDown
                                    className={`w-5 h-5 text-gray-400 transform transition-transform ${isDropdownOpen ? "rotate-180" : "rotate-0"}`}
                                />
                            </button>

                            {isDropdownOpen && (
                                <div className="absolute top-full left-0 right-0 mt-1 bg-white border border-gray-300 rounded-md shadow-lg z-10">
                                    {categories?.map((cat) => (
                                        <button
                                            key={cat}
                                            type="button"
                                            onClick={() => {
                                                handleChange("category", cat)
                                                setIsDropdownOpen(false)
                                            }}
                                            className={`w-full px-4 py-3 text-left hover:bg-gray-50 ${form.category === cat ? "bg-blue-50 text-blue-600" : "text-gray-700"
                                                }`}
                                        >
                                            {cat}
                                        </button>
                                    ))}
                                </div>
                            )}
                        </div>
                        {errors.category && <p className="text-red-500 text-sm mt-1">{errors.category}</p>}
                    </div>
                </div>

                {/* Body */}
                <label className="block text-sm font-medium mb-2">Body</label>
                <textarea
                    placeholder="Type your Message here..."
                    value={form.body}
                    onChange={(e) => handleChange("body",e.target.value)}
                    rows={6}
                    className="w-full px-3 py-2 border border-[#BABFC7] rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
                />
                {errors.body && <p className="text-red-500 text-sm">{errors.body}</p>}

                {/* Footer buttons */}
                <div className="flex items-center justify-end gap-3 pt-3">
                    <button
                        type="button"
                        className="px-6 py-2.5 border border-gray-300 text-gray-700 rounded-md hover:bg-gray-50"
                        onClick={() => router.push("/whatsapp/template")}
                    >
                        Cancel
                    </button>
                    <button
                        disabled={isLoader}
                        type="button"
                        className="px-6 py-2.5 text-white rounded-md font-medium hover:opacity-90"
                        style={{ backgroundColor: "#25D366" }}
                        onClick={handleSubmit}
                    >
                        {isLoader ? "Create Template..." : "Create Template"}
                    </button>
                </div>
            </div>
        </div>
    )
}

export default CreateTemplate

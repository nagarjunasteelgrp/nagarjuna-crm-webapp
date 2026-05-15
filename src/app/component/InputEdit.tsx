import Image from 'next/image'
import React from 'react'
import Edit from "../../assets/Edit.svg"

const InputEdit = ({ lable, disable, type, name, value, onChange, handelOnStatus, error ,rfield = false, }: { lable: String, disable: Boolean, type: String, name: String, value: string, onChange?: (e: any) => void, handelOnStatus: (name: String, status: Boolean) => void, error?: string , rfield?: boolean}) => {

    const handleKeyDown = (e: { key: string; preventDefault: () => void }) => {
        // Allow only numeric digits
        if (!/^\d$/.test(e.key) && e.key !== 'Backspace') {
            e.preventDefault();
        }
    };
    return (
        <div>
            <div className="h-11 w-full min-w-[200px]">
                <label
                    className="font-medium text-base text-[#A8C6DF] flex gap-2">
                    {lable}{rfield &&<span className="text-red-500 text-sm mt-1">*</span> }
                </label>
                <div className="relative" >
                    {disable && <Image src={Edit} alt="edit icon" onClick={() => handelOnStatus(name, false)} className='absolute right-1 cursor-pointer' />}
                    {name === "phone" ? <input placeholder={`${lable}`}
                        name={`${name}`}
                        value={`${value ? value : ""}`}
                        onChange={onChange}
                        onKeyDown={handleKeyDown}
                        disabled={disable ? true : false}
                        type={`${type}`}
                        className="h-full text-lg w-full border-b border-[#0003] -mt-2 bg-transparent pt-4 pb-1.5 font-sans font-semibold text-blue-gray-700 outline outline-0 transition-all placeholder-shown:border-blue-gray-200 focus:border-gray-900 focus:outline-0" /> :
                        <input placeholder={`${lable}`}
                            name={`${name}`}
                            value={`${value ? value : ""}`}
                            onChange={onChange}
                            disabled={disable ? true : false}
                            type={`${type}`}
                            className="h-full text-lg w-full border-b border-[#0003] -mt-2 bg-transparent pt-4 pb-1.5 font-sans font-semibold text-blue-gray-700 outline outline-0 transition-all placeholder-shown:border-blue-gray-200 focus:border-gray-900 focus:outline-0" />}
                </div>
            </div>
        </div>
    )
}

export default InputEdit
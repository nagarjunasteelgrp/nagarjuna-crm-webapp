import React from 'react'

const CustomInput = ({ lableValue, typeValue, placeholder, onChange, name, value = '', error, rfield = false, }: { error?: String, value?: any, name?: String, onChange?: (e: any) => void, lableValue?: String, typeValue: String, placeholder: String, rfield?: boolean }) => {
    const handleKeyDown = (e: { key: string; preventDefault: () => void }) => {
        // Allow only numeric digits
        if (!/^\d$/.test(e.key) && e.key !== 'Backspace') {
            e.preventDefault();
        }
    };
    return (
        <div>
            <div className="relative h-11 w-full min-w-[200px] mb-2">
                <label
                    className="font-medium text-base text-[#A8C6DF] flex gap-1">
                    {lableValue}{rfield &&<span className="text-red-500 text-sm mt-1">*</span> }  {error && <span className="text-red-500 text-sm mt-1 pl-1">{error}</span>}
                </label>
                {name === "phone" || name === "phon2" || name === "landline" ? <input placeholder={`${placeholder}`}
                    name={`${name}`}
                    value={`${value}`}
                    type={`${typeValue}`}
                    onChange={onChange}
                    onKeyDown={handleKeyDown}
                    className="h-full text-lg w-full border-b border-[#0003] -mt-2 bg-transparent pt-4 pb-1.5 font-sans font-semibold text-blue-gray-700 outline outline-0 transition-all placeholder-shown:border-blue-gray-200 focus:border-gray-900 focus:outline-0 disabled:border-0 disabled:bg-blue-gray-50" /> :
                    <input placeholder={`${placeholder}`}
                        name={`${name}`}
                        value={`${value}`}
                        type={`${typeValue}`}
                        onChange={onChange}
                        className="h-full text-lg w-full border-b border-[#0003] -mt-2 bg-transparent pt-4 pb-1.5 font-sans font-semibold text-blue-gray-700 outline outline-0 transition-all placeholder-shown:border-blue-gray-200 focus:border-gray-900 focus:outline-0 disabled:border-0 disabled:bg-blue-gray-50" />}

            </div>
        </div>
    )
}

export default CustomInput
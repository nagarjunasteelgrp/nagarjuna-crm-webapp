import React from 'react'
import JointBtn from './JointBtn'
import Image from 'next/image'

const CustomModel = ({ headerImg, lable, children, onSave, onCancel, isLoading = false, size, button2 }: { isLoading?: Boolean, headerImg?: any, lable: String, children: any, onSave?: () => void, onCancel?: () => void, size?: number, button2?: string }) => {
    return (
        <>
            <div
                aria-hidden="true"
                className="fixed top-0 right-0 left-0 z-50 flex justify-center items-center w-full h-full bg-black bg-opacity-50"
            >
                <div
                    className={size === 1 ? "relative p-4 w-full max-w-xl max-h-full" : "relative p-4 w-full max-w-3xl xl:max-w-5xl max-h-full"}
                    onClick={(e) => e.stopPropagation()}
                >
                    {/* Modal content */}
                    <div className="relative px-8 bg-white rounded-lg shadow ">
                        {/* Modal header */}
                        <div className="flex gap-4 items-center justify-between p-4 md:p-5 border-b rounded-t">
                            <Image src={headerImg} alt='header image' className='w-10 h-9' />
                            <h3 className="text-xl font-semibold text-gray-900">
                                {lable}
                            </h3>
                            <button
                                disabled={isLoading ? true : false}
                                onClick={onCancel}
                                type="button"
                                className="text-gray-400 bg-transparent hover:bg-gray-200 hover:text-gray-900 rounded-lg text-sm w-8 h-8 ms-auto inline-flex justify-center items-center"
                            >
                                <svg
                                    className="w-3 h-3"
                                    aria-hidden="true"
                                    xmlns="http://www.w3.org/2000/svg"
                                    fill="none"
                                    viewBox="0 0 14 14"
                                >
                                    <path
                                        stroke="currentColor"
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth="2"
                                        d="m1 1 6 6m0 0 6 6M7 7l6-6M7 7l-6 6"
                                    />
                                </svg>
                                <span className="sr-only">Close modal</span>
                            </button>
                        </div>
                        {/* Modal body */}
                        <div className="p-4 md:p-5 max-h-[70vh] overflow-auto">
                            {/* <div className="grid gap-6 mb-8 md:grid-cols-2"> */}
                            {children}
                            {/* </div> */}

                        </div>
                        {/* Modal footer */}
                        <div className="flex items-center gap-2 justify-center py-5 pt-5 pb-2.5 border-t border-gray-200 rounded-b">
                            <JointBtn button1="Cancel" button2={button2 ? button2 : "Save"} onClick1={onCancel} onClick2={onSave} isLoading={isLoading} />
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}

export default CustomModel
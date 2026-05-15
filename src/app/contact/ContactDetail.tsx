'use client'
import React, { useEffect, useState } from 'react'
import Edit from "../../assets/Edit.svg"
import Image from 'next/image'
import { ContactDataView, HostItem, RowData, RowDataStatus, RowDataView } from '@/app/component/ContactType'
import JointBtn from '@/app/component/JointBtn'
import InputEdit from '../component/InputEdit'
import SingleSelece from '../component/SingleSelece'
import { ContactType } from '@/api/CommonData'
import { toast } from 'react-toastify'
import { useAppDispatch, useAppSelector } from '@/lib/store'
import { getSingleContact, updateContactData, updateContactImage } from '@/lib/features/contact/contactSlice'
import { BiEditAlt } from 'react-icons/bi'
import Person from "../../assets/person_logo.svg"
import { isManager } from '@/assets/utils/auth.util'

const ContactDetail = ({ handelOnSet }: { handelOnSet: (id: number, data: RowData[]) => void }) => {
    const dispatch = useAppDispatch()
    const [disableData, setDisableData] = useState<RowDataStatus>(RowDataView)
    const [contactData, setContactData] = useState<RowData>(ContactDataView)
    const [error, setError] = useState<RowData>(ContactDataView)
    const [changeContactData, setChangeContactData] = useState<RowData>(ContactDataView)
    const [changeStatus, setChangeStatus] = useState<Boolean>(true)
    const [isLoading, setIsLoading] = useState<boolean>(false);
    const { contact } = useAppSelector((state) => state?.contact)
    const handelOnStatus = (name: String, value: Boolean) => {
        setDisableData({ ...RowDataView, [`${name}`]: value })
    }
    const { allUser, isLoader } = useAppSelector((state) => state?.auth);
    const userData: HostItem[] = allUser?.users?.filter((i: any) => (isManager() ? i?.role === "salesperson" && i?.managerId === isManager() : i?.role !== "admin"))?.map((item: any) => { return { lable: item?.username, value: item?.id } })

    const handelOnChange = (e: { target: { name: any; value: any; files: any } }) => {
        const { name, value, files } = e.target;
        setContactData({ ...contactData, [`${name}`]: name === 'displayPicture' ? files[0] : value })
        setError({ ...error, [`${name}`]: '' })
    }
    useEffect(() => {
        if (contact) {
            handelonClear()
        }
    }, [contact])


    useEffect(() => {
        if (contactData) {
            const value = JSON.stringify(changeContactData) === JSON.stringify(contactData)
            setChangeStatus(value)
        }
    }, [contactData])


    const handelOnCancel = () => {
        setDisableData(RowDataView)
        setContactData(contactData)
        handelOnSet(-1, [])
    }

    const handelonClear = () => {
        setContactData(contact)
        setChangeContactData(contact)
    }

    const vaidation = () => {
        let formValid = true;
        const regex = /^[\w-]+(\.[\w-]+)*@([a-z\d]+(-[a-z\d]+)*\.)+[a-z]{2,}$/i;
        const newError: any = {};

        if (!contactData?.email?.trim()) {
            formValid = false
            newError["email"] = "Please enter email"
        } else if (!regex.test(contactData?.email)) {
            formValid = false;
            newError["email"] = "Please enter a valid email address";
        }
        if (!contactData?.companyName?.trim()) {
            formValid = false
            newError["companyName"] = "Please enter company name"
        }
        if (!contactData?.personName?.trim()) {
            formValid = false
            newError["personName"] = "Please enter person name"
        }
        if (!contactData?.contactType?.trim()) {
            formValid = false
            newError["contactType"] = "Please select contact type"
        }
        if (!contactData?.phone?.trim()) {
            formValid = false
            newError["phone"] = "Please enter phone number"
        }
        if (!contactData?.address?.trim()) {
            formValid = false
            newError["address"] = "Please enter address"
        }
        // if (!contactData?.description?.trim()) {
        //     formValid = false
        //     newError["description"] = "Please enter description"
        // }
        if (!contactData?.userId) {
            formValid = false
            newError["userId"] = "Please select userId"
        }
        if (!contactData?.displayPicture) {
            formValid = false
            newError["displayPicture"] = "Please select Image"
        }

        // if (!contactData?.gstNumber) {
        //     formValid = false
        //     newError["gstNumber"] = "Please enter gst number"
        // } else if (contactData?.gstNumber?.length !== 15) {
        //     formValid = false
        //     newError["gstNumber"] = "Please enter valid gst number"
        // }

        setError(newError);
        return formValid;
    };


    const handelOnSave = () => {
        if (vaidation()) {
            setIsLoading(true);
            const data = {
                personName: contactData?.personName,
                companyName: contactData?.companyName,
                email: contactData?.email,
                phone: contactData?.phone,
                phone2: contactData?.phone2,
                landline: contactData?.landline,
                contactType: contactData?.contactType,
                address: contactData?.address,
                description: contactData?.description,
                userId: contactData?.userId,
                gstNumber: contactData?.gstNumber
            }
            dispatch(updateContactData({ id: contact?.id, data: data })).unwrap()
                .then((res: any) => {
                    if (res) {
                        toast.success(res?.message ? res?.message : "Contact Update Successfully");
                        if (typeof contactData?.displayPicture === "object") {
                            const formdata = new FormData();
                            formdata.append("dealerId", contact?.id);
                            formdata.append("displayPicture", contactData?.displayPicture);
                            dispatch(updateContactImage(formdata)).unwrap().then((response: any) => {
                                if (response?.contact?.id === contact?.id) {
                                    setError(ContactDataView)
                                    handelOnCancel()
                                    dispatch(getSingleContact(contact?.id))
                                }
                            }).catch((err) => {
                                toast.error(err?.message ? err?.message : "Something went wrong");
                            }).finally(() => {
                                setIsLoading(false);
                            });
                        }
                        else {
                            handelOnCancel()
                            dispatch(getSingleContact(contact?.id))
                            setIsLoading(false);
                        }
                    }
                })
                .catch((err: any) => {
                    toast.error(err?.message ? err?.message : "Something went wrong");
                }).finally(() => {
                    setIsLoading(false);
                });
        }
    }


    return (
        <>
            <div>
                <div className="p-4 md:p-5">
                    <div className="grid gap-4 mb-6">
                        <h3 className="text-lg font-medium">Contact Image <span className="text-red-500 text-sm mt-1">*</span> </h3>
                        <div>
                            <div className='flex gap-4'>
                                <Image src={contactData?.displayPicture instanceof File ? URL.createObjectURL(contactData?.displayPicture) : contactData?.displayPicture ? contactData?.displayPicture : Person} width={80} height={80} alt='Person' className='rounded-full' />
                                <div className='flex items-end gap-4'>
                                    <label htmlFor="dropzone-file">
                                        <div className='flex gap-0.5 cursor-pointer'>
                                            <BiEditAlt className='mb-0.5' />
                                            <span className='text-sm'>Edit</span>
                                        </div>
                                        <input id="dropzone-file" name='displayPicture' type="file" className="hidden" accept="image/*" onChange={(e: any) => {
                                            handelOnChange(e);
                                            e.target.value = null
                                        }} />
                                    </label>
                                    {error?.displayPicture && <span className="text-red-500 text-sm mt-1">{error?.displayPicture}</span>}
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="grid gap-10 mb-8 md:grid-cols-2">
                        <InputEdit rfield={true} lable="Company Name" disable={disableData?.companyName} name="companyName" error={error?.companyName} type="text" value={contactData?.companyName} onChange={handelOnChange} handelOnStatus={handelOnStatus} />
                        <InputEdit rfield={true} lable="Person Name" disable={disableData?.personName} name="personName" error={error?.personName} type="text" value={contactData?.personName} onChange={handelOnChange} handelOnStatus={handelOnStatus} />
                        {disableData?.contactType ? <InputEdit lable="Contact Type" disable={disableData?.contactType} name="contactType" error={error?.contactType} type="text" value={contactData?.contactType} onChange={handelOnChange} handelOnStatus={handelOnStatus} />
                            : <SingleSelece onChange={handelOnChange} value={contactData?.contactType} error={error?.contactType} name="contactType" lableValue="Contact Type" data={ContactType} />}
                        <InputEdit rfield={true} lable="Email" disable={disableData?.email} error={error?.email} name="email" type="email" value={contactData?.email} onChange={handelOnChange} handelOnStatus={handelOnStatus} />
                        <InputEdit rfield={true} lable="Phone Number" disable={disableData?.phone} name="phone" error={error?.phone} type="text" value={contactData?.phone} onChange={handelOnChange} handelOnStatus={handelOnStatus} />
                        <InputEdit lable="Second Phone Number" disable={disableData?.phone2} name="phone2" error={error?.phone2} type="text" value={contactData?.phone2} onChange={handelOnChange} handelOnStatus={handelOnStatus} />
                        <InputEdit lable="Landline Number" disable={disableData?.landline} name="landline" error={error?.landline} type="text" value={contactData?.landline} onChange={handelOnChange} handelOnStatus={handelOnStatus} />
                        <InputEdit rfield={true} lable="Address" disable={disableData?.address} name="address" type="text" error={error?.address} value={contactData?.address} onChange={handelOnChange} handelOnStatus={handelOnStatus} />
                        <InputEdit rfield={true} lable="Salesperson" disable={false} name="salesperson" type="text" value={contactData?.user?.name} handelOnStatus={handelOnStatus} />
                        {disableData?.userId ? <InputEdit rfield={true} lable="User Id" disable={disableData?.userId} name="userId" error={error?.userId} type="text" value={contactData?.userId ? userData?.filter((item) => item?.value === contactData?.userId)?.[0]?.lable : ''} onChange={handelOnChange} handelOnStatus={handelOnStatus} />
                            : <SingleSelece rfield={true} onChange={handelOnChange} value={contactData?.userId} error={error?.userId} name="userId" lableValue="User Id" data={userData} />}
                        <InputEdit lable="GST Number" disable={disableData?.gstNumber} name="gstNumber" type="text" error={error?.gstNumber} value={contactData?.gstNumber} onChange={handelOnChange} handelOnStatus={handelOnStatus} />

                    </div>
                    <div className="relative h-20 w-full min-w-[200px]">
                        <label
                            className="font-medium text-base text-[#A8C6DF]">
                            Description  {error?.description && <span className="text-red-500 text-sm mt-1">{error?.description}</span>}
                        </label>
                        <div className="relative" >
                            {disableData?.description && <Image src={Edit} alt="edit icon" onClick={() => handelOnStatus("description", false)} className='absolute right-1 cursor-pointer' />}
                            <textarea placeholder="Description" rows={2}
                                name='description'
                                value={contactData?.description}
                                onChange={(e: any) => handelOnChange(e)}
                                disabled={disableData?.description ? true : false}
                                className="h-full text-lg w-full border-b border-[#0003] -mt-2 bg-transparent pt-4 pb-1.5 font-sans font-semibold text-blue-gray-700 outline outline-0 transition-all placeholder-shown:border-blue-gray-200 focus:border-gray-900 focus:outline-0" />
                        </div>
                    </div>
                </div>
                <div className="flex items-center gap-2 justify-center h-32 py-14  mt-7">
                    {!changeStatus && <JointBtn button1="Cancel" button2="Save" onClick1={handelonClear} isLoading={isLoading} onClick2={handelOnSave} />}
                </div>
            </div >
        </>
    )
}

export default ContactDetail
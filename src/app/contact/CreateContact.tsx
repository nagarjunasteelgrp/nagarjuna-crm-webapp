'use client'
import React, { useEffect, useState } from 'react'
import CustomInput from '../component/CustomInput'
import SingleSelece from '../component/SingleSelece'
import { ContactDataView, HostItem, RowData } from '../component/ContactType'
import CustomModel from '../component/CustomModel'
import Contact from "../../assets/employee_contact.svg"
import { toast } from 'react-toastify'
import { ContactType } from '@/api/CommonData'
import Person from "../../assets/person_logo.svg"
import { addContactData, updateContactImage } from '@/lib/features/contact/contactSlice'
import { useAppDispatch, useAppSelector } from '../../lib/store';
import Image from 'next/image'
import { BiEditAlt } from 'react-icons/bi'
import { isManager } from '@/assets/utils/auth.util'

const CreateContact = ({ handelOnContactModel, handelOnSave }: { handelOnSave: () => void, handelOnContactModel: () => void }) => {
    const [contact, setContact] = useState<RowData>(ContactDataView)
    const [error, setError] = useState<RowData>(ContactDataView)
    const [isLoading, setIsLoading] = useState<boolean>(false);
    const dispatch = useAppDispatch()

    const { allUser } = useAppSelector((state) => state?.auth);
    const userData: HostItem[] = allUser?.users?.filter((i: any) => (isManager() ? i?.role === "salesperson" && i?.managerId === isManager() : i?.role !== "admin"))?.map((item: any) => { return { lable: item?.username, value: item?.id } })

    const handelOnChang = (e: { target: { name: any; value: any; files: any } }) => {
        const { name, value, files } = e.target;
        setContact({ ...contact, [`${name}`]: name === 'contactImage' ? files[0] : value })
        setError({ ...error, [`${name}`]: '' })
    }

    useEffect(() => {
        setContact({ ...contact, userId: isManager() ? isManager() : contact?.userId })
    }, [isManager()])


    const vaidation = () => {
        let formValid = true;
        const regex = /^[\w-]+(\.[\w-]+)*@([a-z\d]+(-[a-z\d]+)*\.)+[a-z]{2,}$/i;
        const newError: any = {};

        if (!contact?.email?.trim()) {
            formValid = false
            newError["email"] = "Please enter email"
        } else if (!regex.test(contact?.email)) {
            formValid = false;
            newError["email"] = "Please enter a valid email address";
        }
        if (!contact?.companyName?.trim()) {
            formValid = false
            newError["companyName"] = "Please enter company name"
        }
        if (!contact?.personName?.trim()) {
            formValid = false
            newError["personName"] = "Please enter person name"
        }
        if (!contact?.contactType?.trim()) {
            formValid = false
            newError["contactType"] = "Please select contact type"
        }
        if (!contact?.phone?.trim()) {
            formValid = false
            newError["phone"] = "Please enter phone number"
        }
        if (!contact?.address?.trim()) {
            formValid = false
            newError["address"] = "Please enter address"
        }
        // if (!contact?.description?.trim()) {
        //     formValid = false
        //     newError["description"] = "Please enter description"
        // }
        if (!contact?.userId) {
            formValid = false
            newError["userId"] = "Please select userId"
        }
        if (!contact?.contactImage) {
            formValid = false
            newError["contactImage"] = "Please select Image"
        }
        // if (!contact?.gstNumber) {
        //     formValid = false
        //     newError["gstNumber"] = "Please enter gst number"
        // } else if (contact?.gstNumber?.length !== 15) {
        //     formValid = false
        //     newError["gstNumber"] = "Please enter valid gst number"
        // }

        setError(newError);
        return formValid;
    };

    const handelOnSubmit = () => {
        if (vaidation()) {
            setIsLoading(true);
            const data = {
                personName: contact?.personName,
                companyName: contact?.companyName,
                email: contact?.email,
                phone: contact?.phone,
                phone2: contact?.phone2,
                landline: contact?.landline,
                contactType: contact?.contactType,
                address: contact?.address,
                description: contact?.description,
                userId: contact?.userId,
                gstNumber: contact?.gstNumber
            }
            dispatch(addContactData(data)).unwrap()
                .then((res: any) => {
                    if (res?.status === 201) {
                        toast.success(res?.data?.message ? res?.data?.message : "Contact Create Successfully");
                        const formdata = new FormData();
                        formdata.append("dealerId", res?.data?.data?.id);
                        formdata.append("displayPicture", contact?.contactImage);
                        dispatch(updateContactImage(formdata)).unwrap().then((response: any) => {
                            if (response?.contact?.id === res?.data?.data?.id) {
                                setContact(ContactDataView)
                                setError(ContactDataView)
                                handelOnSave()
                            }
                        }).catch((err) => {
                            toast.error(err?.message ? err?.message : "Something went wrong");
                        }).finally(() => {
                            setIsLoading(false);
                        });
                    }
                })
                .catch((err) => {
                    toast.error(err?.message ? err?.message : "Something went wrong");
                }).finally(() => {
                    setIsLoading(false);
                });

        }
    }

    const handelOnCancel = () => {
        setError(ContactDataView);
        handelOnContactModel();
    }

    return (
        <>
            <CustomModel headerImg={Contact} lable="Create Contact" onCancel={handelOnCancel} onSave={handelOnSubmit} isLoading={isLoading}>
                <div className="grid gap-4 mb-6 ">
                    <h3 className="text-lg font-medium">Contact Image <span className="text-red-500 text-sm mt-1">*</span></h3>
                    <div>
                        <div className='flex gap-4'>
                            <Image src={contact?.contactImage instanceof File ? URL.createObjectURL(contact?.contactImage) : Person} width={80} height={80} alt='Person' className='rounded-full' />
                            <div className='flex items-end gap-4'>
                                <label htmlFor="dropzone-file">
                                    <div className='flex gap-0.5 cursor-pointer'>
                                        <BiEditAlt className='mb-0.5' />
                                        <span className='text-sm'>Edit</span>
                                    </div>
                                    <input id="dropzone-file" name='contactImage' type="file" className="hidden" accept="image/*" onChange={(e: any) => {
                                        handelOnChang(e);
                                        e.target.value = null
                                    }} />
                                </label>
                                {error?.contactImage && <span className="text-red-500 text-sm mt-1">{error?.contactImage}</span>}
                            </div>
                        </div>
                    </div>
                </div>
                <div className="grid gap-6 mb-8 md:grid-cols-2">
                    <CustomInput rfield={true} onChange={handelOnChang} lableValue="Company Name" value={contact?.companyName} error={error?.companyName} name="companyName" placeholder="Company Name" typeValue="text" />
                    <CustomInput rfield={true} onChange={handelOnChang} lableValue="Person Name" value={contact?.personName} error={error?.personName} name="personName" placeholder="Person Name" typeValue="text" />
                    <SingleSelece rfield={true} onChange={handelOnChang} value={contact?.contactType} error={error?.contactType} name="contactType" lableValue="Contact Type" data={ContactType} />
                    <CustomInput rfield={true} onChange={handelOnChang} lableValue="Email" value={contact?.email} error={error?.email} name="email" placeholder="Email" typeValue="email" />
                    <CustomInput rfield={true} onChange={handelOnChang} lableValue="Phone Number" value={contact?.phone} error={error?.phone} name="phone" placeholder="Phone Number" typeValue="text" />
                    <CustomInput onChange={handelOnChang} lableValue="Second Phone Number" value={contact?.phone2} error={error?.phone2} name="phone2" placeholder="Second Phone Number" typeValue="text" />
                    <CustomInput onChange={handelOnChang} lableValue="Landline Number" value={contact?.landline} error={error?.landline} name="landline" placeholder="Landline Number" typeValue="text" />
                    <CustomInput rfield={true} onChange={handelOnChang} lableValue="Address" placeholder="Address" value={contact?.address} error={error?.address} name="address" typeValue="text" />
                    <CustomInput onChange={handelOnChang} lableValue="Description" placeholder="Description" value={contact?.description} error={error?.description} name="description" typeValue="text" />
                    <SingleSelece rfield={true} onChange={handelOnChang} value={contact?.userId} error={error?.userId} name="userId" lableValue="User Id" data={userData} />
                    <CustomInput onChange={handelOnChang} lableValue="GST Number" placeholder="GST Number" value={contact?.gstNumber} error={error?.gstNumber} name="gstNumber" typeValue="text" />
                </div>
            </CustomModel>
        </>
    )
}

export default CreateContact
'use client'
import React, { useState } from 'react'
import CustomInput from '../component/CustomInput'
import CustomModel from '../component/CustomModel'
import Contact from "../../assets/employee_contact.svg"
import { RelatedContactsRowData, RelatedContactsView } from '../component/ContactType'
import { toast } from 'react-toastify'
import { useAppDispatch, useAppSelector } from '@/lib/store'
import { addRelatedContactData, getSingleContact } from '@/lib/features/contact/contactSlice'

const CreateRelatedContact = ({ handelOnClose }: { handelOnClose: () => void }) => {
    const [relatedcontact, setRelatedContact] = useState<RelatedContactsRowData>(RelatedContactsView)
    const [error, setError] = useState<RelatedContactsRowData>(RelatedContactsView)
    const [isLoading, setIsLoading] = useState<boolean>(false);
    const { contact } = useAppSelector((state) => state?.contact)
    const dispatch = useAppDispatch()


    const handelOnChange = (e: { target: { name: any; value: any } }) => {
        const { name, value } = e.target
        setRelatedContact({ ...relatedcontact, [`${name}`]: value })
        setError({ ...error, [`${name}`]: '' })
    }

    const vaidation = () => {
        let formValid = true;
        const regex = /^[\w-]+(\.[\w-]+)*@([a-z\d]+(-[a-z\d]+)*\.)+[a-z]{2,}$/i;
        const newError: any = {};

        if (!relatedcontact?.email?.trim()) {
            formValid = false
            newError["email"] = "Please enter email"
        } else if (!regex.test(relatedcontact?.email)) {
            formValid = false;
            newError["email"] = "Please enter a valid email address";
        }
        if (!relatedcontact?.name?.trim()) {
            formValid = false
            newError["name"] = "Please enter name"
        }
        if (!relatedcontact?.phone?.trim()) {
            formValid = false
            newError["phone"] = "Please enter phone number name"
        } 
        if (!relatedcontact?.designation?.trim()) {
            formValid = false
            newError["designation"] = "Please enter designation"
        }

        setError(newError);
        return formValid;
    };

    const handelOnSave = () => {
        if (vaidation()) {
            setIsLoading(true);
            const data = {
                dealerId: contact?.id,
                name: relatedcontact?.name,
                email: relatedcontact?.email,
                phone: relatedcontact?.phone,
                designation: relatedcontact?.designation
            }
            dispatch(addRelatedContactData(data)).unwrap()
                .then((res: any) => {
                    if (res?.status === 201) {
                        toast.success(res?.data?.message ? res?.data?.message : "Related Contact Create Successfully");
                        setRelatedContact(RelatedContactsView)
                        setError(RelatedContactsView)
                        dispatch(getSingleContact(contact?.id))
                        handelOnClose()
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
        setRelatedContact(RelatedContactsView)
        setError(RelatedContactsView)
        handelOnClose()
    }



    return (
        <>
            <CustomModel headerImg={Contact} isLoading={isLoading} lable="Create Related Contact" onCancel={handelOnCancel} onSave={handelOnSave}>
                <div className="grid gap-6 mb-8 md:grid-cols-2">
                    <CustomInput lableValue="Person Name" name='name' value={relatedcontact?.name} error={error?.name} onChange={handelOnChange} placeholder="Person Name" typeValue="text" />
                    <CustomInput lableValue="Phone Number" name='phone' value={relatedcontact?.phone} error={error?.phone} onChange={handelOnChange} placeholder="Phone Number" typeValue="text" />
                    <CustomInput lableValue="Email" name='email' value={relatedcontact?.email} error={error?.email} onChange={handelOnChange} placeholder="Email" typeValue="email" />
                    <CustomInput lableValue="Designation" name='designation' value={relatedcontact?.designation} error={error?.designation} onChange={handelOnChange} placeholder="Designation" typeValue="text" />
                </div>
            </CustomModel>
        </>
    )
}

export default CreateRelatedContact
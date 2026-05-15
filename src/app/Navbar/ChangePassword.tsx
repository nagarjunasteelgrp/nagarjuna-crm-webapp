'use client'
import React, { useState } from 'react'
import CustomInput from '../component/CustomInput'
import { ContactDataView, ErrorObject, passDataView, PassRowData } from '../component/ContactType'
import CustomModel from '../component/CustomModel'
import Contact from "../../assets/employee_contact.svg"
import { toast, ToastContentProps } from 'react-toastify'
import { useAppDispatch, useAppSelector } from '../../lib/store';
import { addContactData, updateContactImage } from '@/lib/features/contact/contactSlice'
import { getUserID } from '@/assets/utils/auth.util'
import { changePassword } from '@/lib/features/auth/authSlice'

const ChangePassword = ({ handelOnPassChange }: { handelOnPassChange: () => void }) => {
    const [passData, setPassData] = useState<PassRowData>(passDataView)
    const [error, setError] = useState<ErrorObject>(ContactDataView)
    const [isLoading, setIsLoading] = useState<boolean>(false);
    const dispatch = useAppDispatch()

    const handelOnChang = (e: { target: { name: any; value: any; } }) => {
        const { name, value } = e.target;
        setPassData({ ...passData, [`${name}`]: value })
        setError({ ...error, [`${name}`]: '' })
    }

    const vaidation = () => {
        let formValid = true;
        const newError: any = {};

        if (!passData?.currentPass?.trim()) {
            formValid = false
            newError["currentPass"] = "Please enter current password"
        }
        if (!passData?.newPass?.trim()) {
            formValid = false
            newError["newPass"] = "Please enter new password"
        }
        if (!passData?.conformPass?.trim()) {
            formValid = false
            newError["conformPass"] = "Please enter conform password"
        }
        if (passData?.newPass?.trim() !== passData?.conformPass?.trim()) {
            formValid = false
            newError["conformPass"] = "New password and conform password is incorrect"
        }

        setError(newError);
        return formValid;
    };

    const handelOnSubmit = () => {
        if (vaidation()) {
            setIsLoading(true);
            const data = {
                currentPassword: passData?.currentPass,
                newPassword: passData?.newPass,
                userId: getUserID()
            }
            dispatch(changePassword(data)).unwrap()
                .then((res: any) => {
                    if (res?.status === 200) {
                        toast.success(res?.data?.message ? res?.data?.message : "Contact Create Successfully");
                        handelOnCancel()
                    }
                })
                .catch((err: any) => {
                    toast.error(err?.message ? err?.message : "Something went wrong");
                }).finally(() => {
                    setIsLoading(false);
                });
        }
    }

    const handelOnCancel = () => {
        setError(ContactDataView);
        handelOnPassChange()
    }

    return (
        <>
            <CustomModel headerImg={Contact} lable="Change Password" onCancel={handelOnCancel} onSave={handelOnSubmit} isLoading={isLoading} size={1} >
                <div className="grid gap-6 mb-8">
                    <CustomInput onChange={handelOnChang} lableValue="Current Password" value={passData?.currentPass} error={error?.currentPass} name="currentPass" placeholder="Current Password" typeValue="text" />
                    <CustomInput onChange={handelOnChang} lableValue="New Password" value={passData?.newPass} error={error?.newPass} name="newPass" placeholder="New Password" typeValue="text" />
                    <CustomInput onChange={handelOnChang} lableValue="Conform Password" value={passData?.conformPass} error={error?.conformPass} name="conformPass" placeholder="Conform Password" typeValue="text" />
                </div>
            </CustomModel>
        </>
    )
}

export default ChangePassword
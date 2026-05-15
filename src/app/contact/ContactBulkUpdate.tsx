'use client'
import React, { useState } from 'react'
import SingleSelece from '../component/SingleSelece'
import { ContactDataView, HostItem, RowData } from '../component/ContactType'
import CustomModel from '../component/CustomModel'
import Contact from "../../assets/employee_contact.svg"
import { toast } from 'react-toastify'
import { ContactType, filterId } from '@/api/CommonData'
import { bulkUpdateData } from '@/lib/features/contact/contactSlice'
import { useAppDispatch, useAppSelector } from '../../lib/store';

const ContactBulkUpdate = ({ handelOnContactModel, selectedCell, handelOnDateFilter, setFieldStatus }: { setFieldStatus?: any, handelOnDateFilter?: any,  handelOnContactModel: () => void, selectedCell?: any }) => {
    const [contact, setContact] = useState<RowData>(ContactDataView)
    const [error, setError] = useState<RowData>(ContactDataView)
    const [isLoading, setIsLoading] = useState<boolean>(false);
    const dispatch = useAppDispatch()

    const { allUser } = useAppSelector((state) => state?.auth);
    const userData: HostItem[] = allUser?.users?.map((item: any) => { return { lable: item?.username, value: item?.id } })

    const handelOnChang = (e: { target: { name: any; value: any; files: any } }) => {
        const { name, value, files } = e.target;
        setContact({ ...contact, [`${name}`]: name === 'contactImage' ? files[0] : value })
        setError({ ...error, [`${name}`]: '' })
    }

    const vaidation = () => {
        let formValid = true;
        const regex = /^[\w-]+(\.[\w-]+)*@([a-z\d]+(-[a-z\d]+)*\.)+[a-z]{2,}$/i;
        const newError: any = {};


        // if (!contact?.contactType?.trim()) {
        //     formValid = false
        //     newError["contactType"] = "Please select contact type"
        // }

        if (!contact?.userId) {
            formValid = false
            newError["userId"] = "Please select userId"
        }


        setError(newError);
        return formValid;
    };

    const handelOnSubmit = () => {
        if (vaidation()) {
            const data = {
                ids: filterId(selectedCell),
                // contactType: contact?.contactType,
                userId: contact?.userId
            }
            dispatch(bulkUpdateData(data))
                .unwrap()
                .then((res: any) => {
                    if (res) {
                        toast.success(
                            res?.data?.message
                                ? res?.data?.message
                                : "Contact updated Successfully"
                        );
                        handelOnDateFilter('1')
                        setFieldStatus(true);
                        handelOnContactModel()
                    }
                })
                .catch((err: any) => {
                    const error = JSON.parse(err?.message);
                    toast.error(error?.message ? error?.message : "Something went wrong");
                });

        }
    }

    const handelOnCancel = () => {
        setError(ContactDataView);
        handelOnContactModel();
    }

    return (
        <>
            <CustomModel headerImg={Contact} lable="Contact Bulk Update" onCancel={handelOnCancel} onSave={handelOnSubmit} isLoading={isLoading}>
                <div className="grid gap-6 mb-8 md:grid-cols-2">
                    {/* <SingleSelece rfield={true} onChange={handelOnChang} value={contact?.contactType} error={error?.contactType} name="contactType" lableValue="Contact Type" data={ContactType} /> */}
                    <SingleSelece rfield={true} onChange={handelOnChang} value={contact?.userId} error={error?.userId} name="userId" lableValue="User Id" data={userData} />
                </div>
            </CustomModel>
        </>
    )
}

export default ContactBulkUpdate
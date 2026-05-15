'use client'
import JointBtn from '@/app/component/JointBtn'
import CustomInput from '@/app/component/CustomInput'
import QuillEditor from '@/app/component/QuillEditor'
import React, { useState } from 'react'
import { useAppDispatch } from '@/lib/store'
import { EmailRowData, EmailView } from '../component/ContactType'
import { toast } from 'react-toastify'
import { addEmail } from '@/lib/features/contact/contactSlice'
import ButtonInput from '../component/ButtonInput'

const EmailPage = () => {
    const [emailData, setEmailData] = useState<EmailRowData>(EmailView)
    const [error, setError] = useState<EmailRowData>(EmailView)
    const [isLoading, setIsLoading] = useState<boolean>(false);
    const [text, setText] = useState<string>('');
    const [textError, setTextError] = useState<string>('');
    const dispatch = useAppDispatch()

    const handleChange = (value: string) => {
        setText(value);
        setTextError("")
    };

    const handelOnChange = (e: { target: { name: any; value: any } }) => {
        const { name, value } = e.target
        setEmailData({ ...emailData, [`${name}`]: value })
        setError({ ...error, [`${name}`]: '' })
    }

    const handelOnData = (name?: string, data?: any[]) => {
        setEmailData({ ...emailData, [`${name}`]: data })
        setError({ ...error, [`${name}`]: '' })
    }

    const vaidation = () => {
        let formValid = true;
        const regex = /^[\w-]+(\.[\w-]+)*@([a-z\d]+(-[a-z\d]+)*\.)+[a-z]{2,}$/i;
        const newError: any = {};

        if (!(emailData?.to?.length > 0)) {
            formValid = false
            newError["to"] = "Please enter to"
        }
        if (!emailData?.from?.trim()) {
            formValid = false
            newError["from"] = "Please enter from"
        } else if (!regex.test(emailData?.from)) {
            formValid = false;
            newError["from"] = "Please enter a valid email address";
        }
        if (!(emailData?.bcc?.length > 0)) {
            formValid = false
            newError["bcc"] = "Please enter bcc"
        }
        if (!emailData?.subject) {
            formValid = false
            newError["subject"] = "Please enter subject"
        }
        if (!text) {
            formValid = false
            setTextError('Please enter message')
        }

        setError(newError);
        return formValid;
    };

    const handelOnSave = () => {
        if (vaidation()) {
            setIsLoading(true);
            const data = {
                to: emailData?.to,
                cc: [
                ],
                bcc: emailData?.bcc,
                from: emailData?.from,
                subject: emailData?.subject,
                html: text
            }
            dispatch(addEmail(data)).unwrap()
                .then((res: any) => {
                    if (res) {
                        toast.success(res?.data?.message ? res?.data?.message : "Email sent successfully");
                        setEmailData(EmailView)
                        setText('')
                        setError(EmailView)
                    }
                })
                .catch((err: any) => {
                    const error = JSON?.parse(err?.message)
                    toast.error(error?.error ? error?.error : "Something went wrong");
                }).finally(() => {
                    setIsLoading(false);
                });

        }
    }

    return (
        <div>
            <div className="px-5 sm:px-10 pt-11 pb-6">
                <div className="grid gap-8 mb-8 md:grid-cols-2">
                    <CustomInput name="from" value={emailData?.from} error={error?.from} onChange={handelOnChange} lableValue="From" placeholder="From" typeValue="email" />
                    <ButtonInput placeholder="To" value={emailData?.to} name="to" typeValue="email" handelOnData={handelOnData} lableValue="To" error={error?.to} />
                    <ButtonInput placeholder="Bcc" value={emailData?.bcc} name="bcc" typeValue="email" handelOnData={handelOnData} lableValue="Bcc" error={error?.bcc} />
                    <CustomInput name="subject" value={emailData?.subject} error={error?.subject} onChange={handelOnChange} lableValue="Subject" placeholder="Subject" typeValue="text" />
                </div>
                <div className='mb-8'>
                    <span className="text-red-500 text-sm mt-1">{textError}</span>
                    <QuillEditor handleChange={handleChange} text={text} />
                </div>
            </div>
            <div className="mt-12 sm:my-7">
                <JointBtn button1="Cancel" button2="Send" onClick2={handelOnSave} isLoading={isLoading} />
            </div>
        </div>
    )
}

export default EmailPage
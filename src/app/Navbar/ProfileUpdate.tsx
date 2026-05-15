'use client'
import React, { useEffect, useState } from 'react'
import { ProfileData, ProfileRowData } from '../component/ContactType'
import CustomModel from '../component/CustomModel'
import Contact from "../../assets/employee_contact.svg"
import { toast } from 'react-toastify'
import Person from "../../assets/person_logo.svg"
import { useAppDispatch, useAppSelector } from '../../lib/store';
import Image from 'next/image'
import { BiEditAlt } from 'react-icons/bi'
import { getSingleUser, updateUserImage } from '@/lib/features/auth/authSlice'
import { getUserID } from '@/assets/utils/auth.util'

const ProfileUpdate = ({ setProfileModel }: { setProfileModel: any }) => {
    const [user, setUser] = useState<ProfileRowData>(ProfileData)
    const [error, setError] = useState<ProfileRowData>(ProfileData)
    const [isLoading, setIsLoading] = useState<boolean>(false);
    const dispatch = useAppDispatch()

    const { singleUser } = useAppSelector((state) => state?.auth);

    const getUserData = () => {
        dispatch(getSingleUser(getUserID())).unwrap().then((res: any) => {
            setUser({ ...user, profilePicture: res?.profilePicture })

        }).catch((err) => {
            console.log(err)
        })
    }

    useEffect(() => {
        if (singleUser) {
            setUser({ ...user, profilePicture: singleUser?.profilePicture })
        }
    }, [singleUser])

    const handelOnChang = (e: { target: { name: any; value: any; files: any } }) => {
        const { name, value, files } = e.target;
        setUser({ ...user, [`${name}`]: name === 'profilePicture' ? files[0] : value })
        setError({ ...error, [`${name}`]: '' })
    }

    const vaidation = () => {
        let formValid = true;
        const newError: any = {};

        if (!user?.profilePicture) {
            formValid = false
            newError["profilePicture"] = "Please select Image"
        }

        setError(newError);
        return formValid;
    };

    const handelOnSubmit = () => {
        if (vaidation()) {
            if (typeof user?.profilePicture === "object") {
                setIsLoading(true);

                const formdata = new FormData();
                formdata.append("userId", getUserID());
                formdata.append("profilePicture", user?.profilePicture);
                dispatch(updateUserImage(formdata)).unwrap().then((response: any) => {
                    toast.success(response?.message);
                    setError(ProfileData)
                    dispatch(getSingleUser(getUserID()))
                }).catch((err) => {
                    toast.error(err?.message ? err?.message : "Something went wrong");
                }).finally(() => {
                    setIsLoading(false);
                    setProfileModel(false);
                });
            }else{
                toast.error("Please change Image");
            }
        }
    }

    const handelOnCancel = () => {
        setUser(ProfileData);
        setError(ProfileData);
        getUserData()
        setProfileModel(false);
    }

    return (
        <>
            <CustomModel size={1} headerImg={Contact} button2="Update" lable="Update Profile Picture" onCancel={handelOnCancel} onSave={handelOnSubmit} isLoading={isLoading}>
                <div className="grid gap-4 mb-4 justify-items-center">
                    <div>
                        <div className='flex gap-4'>
                            <Image src={typeof user?.profilePicture === "string" ? user?.profilePicture : user?.profilePicture instanceof File ? URL.createObjectURL(user?.profilePicture) : Person} width={150} height={180} alt='Person' className='rounded-full' />
                            <div className='flex items-end gap-4'>
                                <label htmlFor="dropzone-file">
                                    <div className='flex gap-0.5 cursor-pointer'>
                                        <BiEditAlt className='mb-0.5' />
                                        <span className='text-sm'>Edit</span>
                                    </div>
                                    <input id="dropzone-file" name='profilePicture' type="file" className="hidden" accept="image/*" onChange={(e: any) => {
                                        handelOnChang(e);
                                        e.target.value = null
                                    }} />
                                </label>
                                {error?.profilePicture && <span className="text-red-500 text-sm mt-1">{error?.profilePicture}</span>}
                            </div>
                        </div>
                    </div>
                </div>
            </CustomModel>
        </>
    )
}

export default ProfileUpdate
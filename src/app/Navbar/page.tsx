'use client'
import React, { useEffect, useRef, useState } from 'react';
import Logo from "../../assets/digital_lync.jpeg";
import Menu_Icon from "../../assets/menu.svg"
import Down_Icon from "../../assets/downarrow.svg"
import Whatsapp from "../../assets/whatsapp.svg"
import { SlBell } from 'react-icons/sl';
import { FaRegUserCircle } from 'react-icons/fa';
import { usePathname, useRouter } from 'next/navigation';
import Image from 'next/image';
import { getUserID, getUserLogin, logout } from '@/assets/utils/auth.util';
import { navigation, useOnClickOutsideMultiple } from '@/api/CommonData';
import ChangePassword from './ChangePassword';
import ProfileUpdate from './ProfileUpdate';
import { getSingleUser } from '@/lib/features/auth/authSlice';
import { useAppDispatch, useAppSelector } from '@/lib/store';
import Link from 'next/link';

function classNames(...classes: string[]) {
    return classes.filter(Boolean).join(' ');
}

const Navbar = () => {
    const [isMenuOpen, setIsMenuOpen] = useState<Boolean>(false);
    const [isLogout, setIsLogout] = useState<Boolean>(false);
    const [passModel, setPassModel] = useState<Boolean>(false);
    const [isNotification, setIsNotification] = useState<Boolean>(false);
    const [isNavbar, setIsNavbar] = useState(navigation);
    const [profileModel, setProfileModel] = useState<Boolean>(false);
    const router = useRouter();
    const pathname = usePathname()
    const logoutbtn = useRef<HTMLDivElement>(null);
    const notificationbtn = useRef<HTMLDivElement>(null);
    const dispatch = useAppDispatch()

    const handleClickOutside = (event: MouseEvent | TouchEvent) => {
        // Your logic for handling clicks outside of ref1 and ref2 elements
        setIsLogout(false)
        setIsNotification(false)
    };

    const { singleUser } = useAppSelector((state) => state?.auth);

    useOnClickOutsideMultiple([logoutbtn, notificationbtn], handleClickOutside);

    const getUserData = () => {
        dispatch(getSingleUser(getUserID()))
    }

    useEffect(() => {
        if (getUserID()) {
            getUserData()
        }
    }, [getUserID()])


    useEffect(() => {
        if (pathname !== "#") {
            const data = navigation?.map((item) => {
                if (item?.href === pathname) {
                    return { ...item, current: true }
                } else {
                    return { ...item, current: false }
                }
            })
            setIsNavbar(data)
        }
    }, [pathname])


    const toggleMenu = () => {
        setIsMenuOpen(!isMenuOpen);
    };

    const handelOnTabChange = (name: String, href: String) => {
        if (href !== "#") {
            router.push(`${href}`)
            const data = navigation?.map((item) => {
                if (item?.name === name) {
                    return { ...item, current: true }
                } else {
                    return { ...item, current: false }
                }
            })
            setIsNavbar(data)
        }
    }

    const handelOnlogout = () => {
        logout()
        router.push('/')
    }

    const handelOnPassChange = () => {
        setPassModel(!passModel)
    }

    return (
        <nav className="sticky top-0 z-50 bg-white">
            <div className="mx-auto z-10 bg-white flex justify-between relative shadow-lg items-center py-2 lg:py-0 lg:pt-4 px-2 lg:px-6 md:pr-4">
                <div className="flex items-center">

                    {/* Mobile Menu Button */}
                    <button
                        className="lg:hidden ml-auto p-2 focus:outline-none"
                        onClick={toggleMenu}
                    >
                        <svg
                            className="w-6 h-6 text-gray-600"
                            fill="none"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth="2"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                        >
                            {isMenuOpen ? (
                                <path d="M6 18L18 6M6 6l12 12" />
                            ) : (
                                <path d="M4 6h16M4 12h16m-7 6h7" />
                            )}
                        </svg>
                    </button>

                    {/* Company Logo */}
                    <div /* className="pr-4 lg:pb-3" */ className="flex gap-3 lg:pb-1">
                        {/* <Image className="h-14" src={Menu_Icon} alt="Menu Icon" /> */}
                        <Image className="w-44 h-14" src={Logo} alt="Company Logo" />
                    </div>
                </div>

                <div className="hidden lg:flex">
                    {isNavbar?.map((item) => (
                        <div
                            key={item.name}
                            onClick={() => handelOnTabChange(item?.name, item?.href)}
                            className={classNames(
                                item.current ? 'bg-sky-200 border-b-2 border-b-sky-600' : 'hover:border-b-2 hover:border-b-sky-600',
                                'text-black px-3 mx-1 rounded-t py-2 pb-4 text-lg font-normal cursor-pointer flex gap-3'
                            )}
                            aria-current={item?.current ? 'page' : undefined}
                        >
                            {item?.name}
                            {/* {item?.name !== "Home" && <Image src={Down_Icon} alt="down arrow" />} */}
                        </div>
                    ))}
                </div>
                {/* Icons */}
                <div className="flex gap-7">
                    {/* WhatsApp Icon Button */}
                    {/* <Link href="/whatsapp/messages" className="hover:scale-105 transition-transform">
                        <Image src={require('../../assets/whatsapp.svg')} alt="WhatsApp" width={36} height={36} />
                    </Link> */}
                    {/* Desktop Navigation */}
                    <div className="flex items-center gap-2 px-2 lg:pb-3 lg:px-0 relative">
                        {/* <div ref={notificationbtn}>
                            <SlBell size={25} onClick={() => setIsNotification(!isNotification)} className='cursor-pointer' />
                            {isNotification && <div className="absolute px-4 py-2 z-50 w-auto text-sm bg-white border border-gray-100 rounded-lg shadow-md top-9 right-1.5">
                                <h1 className='text-xl border-b-2'>Notifications</h1>
                                <div className="p-2 pb-0 text-gray-900 md:pb-4">
                                    <ul className="space-y-3" aria-labelledby="mega-menu-dropdown-button">
                                        <li>
                                            <p className="text-gray-500 cursor-pointer">
                                                Add Contact
                                            </p>
                                        </li>
                                        <li>
                                            <p className="text-gray-500 cursor-pointer">
                                                Add Activities
                                            </p>
                                        </li>
                                        <li>
                                            <p className="text-gray-500 cursor-pointer">
                                                Add Contact
                                            </p>
                                        </li>

                                    </ul>
                                </div>
                            </div>}
                        </div> */}
                        <div ref={logoutbtn} onMouseLeave={() => setIsLogout(!isLogout)}>
                            <div className='flex gap-2' >
                                <p className='content-center'>{getUserLogin()?.userInfo?.username}</p>
                                {singleUser?.profilePicture ? <Image src={singleUser?.profilePicture} alt='profile image' width={30} height={30} className='rounded-full cursor-pointer' onMouseEnter={() => setIsLogout(!isLogout)}
                                    onClick={() => setIsLogout(!isLogout)} /> :
                                    <FaRegUserCircle size={30} onMouseEnter={() => setIsLogout(!isLogout)}
                                        onClick={() => setIsLogout(!isLogout)} className='cursor-pointer' />}
                            </div>
                            {/* onClick={() => handelOnlogout()} */}
                            {isLogout && <div className="absolute z-50 w-auto text-sm bg-white border border-gray-100 rounded-lg shadow-md top-6 md:top-9 right-0.5">
                                <div className="p-4 pb-2 w-max text-gray-900 md:pb-4">
                                    <ul className="space-y-4" aria-labelledby="mega-menu-dropdown-button">
                                        <li>
                                            <p onClick={() => setProfileModel(true)} className="text-gray-500 text-base cursor-pointer">
                                                Profile
                                            </p>
                                        </li>
                                        {/* <li>
                                            <p onClick={() => handelOnPassChange()} className="text-gray-500 text-base cursor-pointer">
                                                Change Password
                                            </p>
                                        </li> */}
                                        <li>
                                            <p onClick={() => handelOnlogout()} className="text-gray-500 text-base cursor-pointer">
                                                Logout
                                            </p>
                                        </li>

                                    </ul>
                                </div>
                            </div>}
                        </div>

                    </div>
                </div>
            </div>

            {/* Mobile Menu */}
            {isMenuOpen && (
                <div className="lg:hidden bg-white py-2 px-6">
                    {isNavbar?.map((item) => (
                        <div
                            key={item.name}
                            onClick={() => { handelOnTabChange(item?.name, item?.href); toggleMenu() }}
                            className={classNames(
                                item.current ? 'text-gray-900 ' : 'text-gray-600 hover:text-gray-900',
                                'block py-2 px-4 text-lg font-normal'
                            )}
                            aria-current={item.current ? 'page' : undefined}
                        >
                            {item.name}
                        </div>
                    ))}
                </div>
            )}

            {/* Password change model */}
            {passModel && <ChangePassword handelOnPassChange={handelOnPassChange} />}
            {profileModel && <ProfileUpdate setProfileModel={setProfileModel} />}
        </nav>
    );
};

export default Navbar;
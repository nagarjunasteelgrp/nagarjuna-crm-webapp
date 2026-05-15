'use client'
import Image from 'next/image'
import React from 'react'
import Home from "../../assets/NewLandingBanner.svg"

const page = () => {
    return (
        <div className="flex items-center w-full h-[90vh] pt-20">
            <Image src={Home} alt="home" className='w-[100svw]' />
        </div>
    )
}

export default page

import React, { useState } from 'react'
import Attach from '../../assets/attach.svg';
import Note from '../../assets/note.svg';
import Image from 'next/image';
import Dropzone from '../component/Dropzone';
import { useAppSelector } from '@/lib/store';
import Loader from '../component/Loader';
import MapComponent from '../component/MapComponent';
import moment from 'moment';
import { MdOutlineArrowBackIosNew } from 'react-icons/md';
import ActivitiesPage from './ActivitiesPage';
import { extractFilename } from '@/api/CommonData';

const ActivitiesTrackingDetail = ({ handelOnBack, pagination }: { handelOnBack: (e: number) => void, pagination: number }) => {
    const [image, setImage] = useState<File[]>([])
    const { dealerData, isLoader } = useAppSelector((state) => state?.activities)

    const handelOnCahnge = (e: File[]) => {
        setImage([...image, ...e])
    }

    return (
        <div>
            <div className="mx-5 h-full my-2.5 py-2.5 border-2 bg-[#FFF] m-5 rounded-lg sborder-4 border-zinc-100 shadow-lg">
                {isLoader ? <div className="h-[80vh] flex justify-center"> <Loader size={10} /> </div> :
                    dealerData?.activity?.length > 0 ? <>
                        <div className="flex-col justify-start items-start gap-1.5 flex border-b mb-2 pb-2 border-b-neutral-300">
                            <div className="text-stone-800 text-opacity-60 text-base font-normal flex gap-1 items-center cursor-pointer" onClick={() => handelOnBack(pagination)}><MdOutlineArrowBackIosNew />Dealer Name</div>
                            <div className="text-sky-800 text-2xl font-normal pl-4">{dealerData?.activity?.[0]?.dealer?.companyName ? dealerData?.activity?.[0]?.dealer?.companyName : "-"}</div>
                        </div>
                        {dealerData?.activity?.map((item: any) => {
                            return (
                                <div key={item.id} className="border-b mb-2 pb-4 border-b-neutral-300 w-full h-full p-4 flex-col justify-start items-start gap-6 inline-flex">

                                    <div className="justify-start items-start gap-32 inline-flex">
                                        <div className="justify-start items-start gap-16 flex flex-wrap">
                                            <div className="flex-col justify-start items-start inline-flex">
                                                <div className="text-stone-800 text-opacity-60 text-sm font-normal">Date</div>
                                                <div className="text-neutral-900 text-sm font-normal self-center">{item?.createdAt ? moment(item?.createdAt).format("DD/MM/YYYY h:mm A") : "-"}</div>
                                            </div>
                                            <div className="flex-col justify-start items-start inline-flex">
                                                <div className="text-stone-800 text-opacity-60 text-sm font-normal">Created By</div>
                                                <div className="text-neutral-900 text-sm font-normal self-center">{item?.user?.name ? item?.user?.name : "-"}</div>
                                            </div>
                                            <div className="flex-col justify-start items-start inline-flex">
                                                <div className="text-stone-800 text-opacity-60 text-sm font-normal">Attachments</div>
                                                <div className="justify-start items-end gap-1 inline-flex flex-wrap self-center">
                                                    {item?.trackingImages?.map((item: any) => {
                                                        return item?.type === "document" && <>
                                                            <Image src={Attach} alt="attach" />
                                                            <a href={item?.imgSrc} className={`text-neutral-900 text-sm font-normal pr-2 ${item?.imgSrc && 'underline'} leading-tight`}>{extractFilename(item?.imgSrc)}</a>
                                                        </>
                                                    })}
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="w-full max-w-[664px] h-full p-3 rounded-lg border border-black border-opacity-20 justify-start items-start gap-2 inline-flex">
                                        <div className="relative">
                                            <Image src={Note} alt="note" />
                                        </div>
                                        <div className="flex-col justify-start items-start inline-flex">
                                            <div className="text-neutral-500 text-sm font-normal">Note:</div>
                                            {item?.trackingNotes?.map((item: any, index: number) => {
                                                return <div className="text-neutral-900 text-sm font-normal">{index + 1}.  {item?.description}</div>
                                            })}
                                        </div>
                                    </div>
                                    <div className="justify-start items-end gap-6 inline-flex">
                                        <div className="justify-start items-start gap-32 flex">
                                            <div className="justify-start items-start gap-16 flex">
                                                <div className="flex-col justify-start items-start gap-3 inline-flex">
                                                    <div className="flex-col gap-3 justify-start items-start flex">
                                                        <div>
                                                            <div className="text-stone-800 text-opacity-60 text-sm font-normal">Address</div>
                                                            <div className="text-neutral-900 text-sm font-normal">{item?.address ? item?.address : "-"}</div>
                                                        </div>
                                                        <div className='flex gap-5'>
                                                            <div>
                                                                <div className="text-stone-800 text-opacity-60 text-sm font-normal">Latitude</div>
                                                                <div className="text-neutral-900 text-sm font-normal">{item?.latitude ? item?.latitude : "-"}</div>
                                                            </div>
                                                            <div>
                                                                <div className="text-stone-800 text-opacity-60 text-sm font-normal">Longitude</div>
                                                                <div className="text-neutral-900 text-sm font-normal">{item?.longitude ? item?.longitude : "-"}</div>
                                                            </div>
                                                        </div>
                                                    </div>
                                                    <div className="flex-col justify-start items-start gap-2 flex w-[19rem] sm:w-[38rem] h-[15rem] sm:h-[21rem]">
                                                        {(item?.latitude && item?.longitude) && <MapComponent key={`${item?.latitude}-${item?.longitude}`} lat={item?.latitude} lng={item?.longitude} />}
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="flex-col justify-start items-start gap-4 flex w-full">
                                        <div className="text-black text-sm font-normal">Images</div>
                                        <div className="grid w-full grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 md:gap-4 lg:gap-5 xl:gap-6">
                                            {item?.trackingImages?.map((item: any) => {
                                                return item?.type === "image" && <img className="w-full h-44 sm:h-48 xl:h-64" src={item?.imgSrc} />
                                            })}
                                            {/* <Dropzone handelOnCahnge={handelOnCahnge} /> */}
                                        </div>
                                    </div>
                                </div>)
                        })}
                    </> : <><div className='h-[81vh] flex justify-center items-center text-2xl'><h1>Activities Data not available</h1></div></>
                }
            </div>
        </div>
    )
}

export default ActivitiesTrackingDetail
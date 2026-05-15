import React, { useState } from 'react'
import TopBottomChart from './TopBottomChart';
import { downloadMultiExcel } from '@/api/CommonData';
import Download from "../../assets/download.svg";
import Image from 'next/image';

const TopPerformers = () => {
    const [activeTab, setActiveTab] = useState<string>('Collection');
    const [topChartData, setTopChartData] = useState<any>([]);
    const [bottomChartData, setBottomChartData] = useState<any>([]);
    const handleRevenueChange = (tabName: string) => {
        setActiveTab(tabName);
    };

    const handelOnDownload = () => {
        if (activeTab === "Collection") {
            const dataFilter = topChartData?.map((item: any) => {
                return {
                    "Salesperson Name": item?.salesperson,
                    Achievement: `${item?.achievement}%`,
                };
            });
            const dataFilter1 = bottomChartData?.map((item: any) => {
                return {
                    "Salesperson Name": item?.salesperson,
                    Achievement: `${item?.achievement}%`,
                };
            });

            if (dataFilter?.length > 0 || dataFilter1?.length > 0) {
                const datas = [
                    { data: dataFilter, title: "Top 3 Performers" },
                    { data: dataFilter1, title: "Bottom 3 Performers" }
                ]
                downloadMultiExcel(datas, "Top 3 & Bottom 3 Performers Collection target");
            }
        }
        if (activeTab === "Quantity") {
            const dataFilter = topChartData?.map((item: any) => {
                return {
                    "Salesperson Name": item?.salesperson,
                    Achievement: `${item?.achievement}%`,
                };
            });
            const dataFilter1 = bottomChartData?.map((item: any) => {
                return {
                    "Salesperson Name": item?.salesperson,
                    Achievement: `${item?.achievement}%`,
                };
            });

            if (dataFilter?.length > 0 || dataFilter1?.length > 0) {
                const datas = [
                    { data: dataFilter, title: "Top 3 Performers" },
                    { data: dataFilter1, title: "Bottom 3 Performers" }
                ]
                downloadMultiExcel(datas, "Top 3 & Bottom 3 Performers Quantity target");
            }
        }
    };


    return (
        <div>
            <div className="flex justify-between mb-2 text-gray-500 border-b border-neutral-400 w-[96%] mx-5">
                <div className="flex gap-4">
                    <h3 onClick={() => handleRevenueChange('Collection')} className={`font-semibold cursor-pointer pb-2 ${activeTab === 'Collection' ? 'text-black border-b border-blue-600' : 'hover:text-gray-600 hover:border-gray-300 text-neutral-500 border-transparent'}`}>Collection target achievement % by Salesperson</h3>
                    <h3 onClick={() => handleRevenueChange('Quantity')} className={`font-semibold cursor-pointer pb-2 ${activeTab === 'Quantity' ? 'text-black border-b border-blue-600' : 'hover:text-gray-600 hover:border-gray-300 text-neutral-500 border-transparent'}`}>Quantity target achievement % by Salesperson</h3>
                </div>
                {(activeTab === "Collection" || activeTab === "Quantity") && <button
                    type="button"
                    disabled={
                        activeTab === "Collection"
                            ? !(topChartData?.length > 0)
                            : activeTab === "Quantity"
                                ? !(topChartData?.length > 0)
                                : true
                    }
                    onClick={() => handelOnDownload()}
                    className="inline-flex gap-1.5 items-center pr-5 text-sm font-normal text-[#181818] bg-transparent"
                >
                    <Image src={Download} className="h-4" alt="download icon" />
                    Download
                </button>}
            </div>
            <div className="flex flex-col lg:flex-row gap-4 mx-5 my-4">
                <div className="w-full">
                    <TopBottomChart activeTab={activeTab} topChartData={topChartData} setTopChartData={setTopChartData} bottomChartData={bottomChartData} setBottomChartData={setBottomChartData} />
                </div>
            </div>
        </div>
    )
}

export default TopPerformers
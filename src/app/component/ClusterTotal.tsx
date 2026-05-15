import React, { useState } from 'react'
import TopBottomChart from './TopBottomChart';
import ClusterTargetVsAchievedChart from './ClusterTargetVsAchievedChart';
import { downloadExcel } from '@/api/CommonData';
import Image from 'next/image';
import Download from "../../assets/download.svg";

const ClusterTotal = () => {
    const [activeTab, setActiveTab] = useState<string>('Collection');
    const [barChartData, setBarChartData] = useState<any>([]);
    const handleRevenueChange = (tabName: string) => {
        setActiveTab(tabName);
    };

    const handelOnDownload = () => {
        if (activeTab === "Collection") {
            const dataFilter = barChartData?.map((item: any) => {
                return {
                    Cluster: item?.cluster,
                    "Target Amount": item?.target,
                    "Achieved Amount": item?.achieved,
                };
            });

            if (dataFilter?.length > 0) {
                downloadExcel(dataFilter, "Cluster-wise Total target vs Achieved - Collection");
            }
        }
        if (activeTab === "Quantity") {
            const dataFilter = barChartData?.map((item: any) => {
                return {
                    Cluster: item?.cluster,
                    "Target Quantity": item?.target,
                    "Achieved Quantity": item?.achieved,
                };
            });
            if (dataFilter?.length > 0) {
                downloadExcel(dataFilter, "Cluster-wise Total target vs Achieved - Quantity");
            }
        }
    };

    return (
        <div>
            <div className="flex justify-between mb-2 text-gray-500 border-b border-neutral-400 w-[96%] mx-5">
                <div className="flex gap-4">
                    <h3 onClick={() => handleRevenueChange('Collection')} className={`font-semibold cursor-pointer pb-2 ${activeTab === 'Collection' ? 'text-black border-b border-blue-600' : 'hover:text-gray-600 hover:border-gray-300 text-neutral-500 border-transparent'}`}>Cluster-wise Total target vs Achieved - Collection</h3>
                    <h3 onClick={() => handleRevenueChange('Quantity')} className={`font-semibold cursor-pointer pb-2 ${activeTab === 'Quantity' ? 'text-black border-b border-blue-600' : 'hover:text-gray-600 hover:border-gray-300 text-neutral-500 border-transparent'}`}>Cluster-wise Total target vs Achieved - Quantity</h3>
                </div>
                {(activeTab === "Collection" || activeTab === "Quantity") && <button
                    type="button"
                    disabled={
                        activeTab === "Collection"
                            ? !(barChartData?.length > 0)
                            : activeTab === "Quantity"
                                ? !(barChartData?.length > 0)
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
                    <ClusterTargetVsAchievedChart activeTab={activeTab} setBarChartData={setBarChartData} />
                </div>
            </div>
        </div>
    )
}

export default ClusterTotal
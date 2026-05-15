"use client"

import { downloadExcel } from "@/api/CommonData"
import { getOverallRevenue, getOverallSales, getSalesRevenueDis, getSalesRevenueQty } from "@/lib/features/masterDash/masterDashSlice"
import { useAppDispatch, useAppSelector } from "@/lib/store"
import Image from "next/image"
import { useEffect, useState } from "react"
import {
    PieChart,
    Pie,
    Cell,
    ResponsiveContainer,
    Tooltip,
    PieLabelRenderProps,
} from "recharts"
import Download from "../../assets/download.svg";

interface ChartItem {
    name: string
    value: number
}

const data: ChartItem[] = [
    { name: "Srikakulam", value: 35 },
    { name: "Guntur", value: 25 },
    { name: "Vizag", value: 20 },
    { name: "Others", value: 20 },
    { name: "Vizag", value: 20 },
    { name: "Others", value: 20 },
    { name: "Vizag", value: 20 },
    { name: "Others", value: 20 },
]

const COLORS = [
    "#3b82f6", "#22c55e", "#f97316", "#eab308", "#ec4899", "#0ea5e9", "#a855f7", "#10b981",
    "#ef4444", "#14b8a6", "#8b5cf6", "#d946ef", "#f59e0b", "#6366f1", "#f43f5e", "#84cc16",
    "#0f766e", "#7c3aed", "#db2777", "#0284c7", "#059669", "#b91c1c", "#4f46e5", "#65a30d",
    "#c026d3", "#ea580c", "#991b1b", "#16a34a", "#2563eb", "#e11d48", "#15803d", "#facc15",
    "#1d4ed8", "#047857", "#f43f5e", "#5b21b6", "#7e22ce", "#dc2626", "#f97316", "#22d3ee",
    "#3b82f6", "#22c55e", "#f97316", "#eab308", "#ec4899", "#0ea5e9", "#a855f7", "#10b981",
    "#ef4444", "#14b8a6", "#8b5cf6", "#d946ef", "#f59e0b", "#6366f1", "#f43f5e", "#84cc16",
    "#0f766e", "#7c3aed", "#db2777", "#0284c7", "#059669", "#b91c1c", "#4f46e5", "#65a30d",
    "#c026d3", "#ea580c", "#991b1b", "#16a34a", "#2563eb", "#e11d48", "#15803d", "#facc15",
    "#1d4ed8", "#047857", "#f43f5e", "#5b21b6", "#7e22ce", "#dc2626", "#f97316", "#22d3ee"
];

const MONTHS = [
    { label: "Jan", value: 1 },
    { label: "Feb", value: 2 },
    { label: "Mar", value: 3 },
    { label: "Apr", value: 4 },
    { label: "May", value: 5 },
    { label: "Jun", value: 6 },
    { label: "Jul", value: 7 },
    { label: "Aug", value: 8 },
    { label: "Sep", value: 9 },
    { label: "Oct", value: 10 },
    { label: "Nov", value: 11 },
    { label: "Dec", value: 12 },
];

export default function RevenueDistributionChart({ activeTab }: { activeTab: string }) {
    const dispatch = useAppDispatch();
    const { salesRevenueDisData, salesRevenueQtyData } = useAppSelector((state) => state?.masterDash)
    const currentYear = new Date().getFullYear();
    const currentMonth = new Date().getMonth() + 1;
    const years = Array.from({ length: 10 }, (_, i) => currentYear - i);
    const [selectedYear, setSelectedYear] = useState(currentYear);
    const [selectedMonth, setSelectedMonth] = useState(currentMonth);
    const [selectedCluster, setSelectedCluster] = useState<string>("");
    const [chartData, setChartData] = useState<any>([]);

    useEffect(() => {
        if (selectedYear && selectedMonth) {
            if (activeTab === "RevenueTrend") {
                dispatch(getSalesRevenueDis({ month: selectedMonth, year: selectedYear?.toString()?.slice(2) }))
            } else {
                dispatch(getSalesRevenueQty({ month: selectedMonth, year: selectedYear?.toString()?.slice(2) }))
            }
        }
    }, [selectedYear, selectedMonth])

    const handelOnDownloadAll = () => {
        const allData = (activeTab === "RevenueTrend" ? data : data)?.map((item: any) => ({
            "Cluster Name": item.name,
            Achievement: `${item.value}%`,
        }));

        if (allData?.length > 0) {
            downloadExcel(allData, activeTab === "RevenueTrend" ? "All Cluster Sales Revenue" : "All Cluster Sales Quantity");
        }
    };


    const handelOnDownload = () => {
        if (activeTab === "RevenueTrend") {
            const dataFilter = chartData?.map((item: any) => {
                return {
                    "Salesperson Name": item?.SlpName,
                    Achievement: `${item?.Achieved}%`,
                };
            });

            if (dataFilter?.length > 0) {
                downloadExcel(dataFilter, "Sales Revenue Distribution");
            }
        }
        if (activeTab === "RevenueDistribution") {
            const dataFilter = chartData?.map((item: any) => {
                return {
                    "Salesperson Name": item?.SlpName,
                    Achievement: `${item?.Achieved}%`,
                };
            });
            if (dataFilter?.length > 0) {
                downloadExcel(dataFilter, "Sales Quantity Revenue Distribution");
            }
        }
    };

    const fetchRevenue = async () => {
        try {
            setChartData([]);

            if (activeTab === "RevenueTrend") {
                const response: any = await dispatch(
                    getOverallRevenue({
                        year: selectedYear?.toString()?.slice(2),
                        month: selectedMonth,
                        cluster: selectedCluster || undefined
                    })
                ).unwrap();

                const mapped = response?.data?.map((item: any) => ({
                    SlpName: item?.SlpName || "Unknown",
                    Achieved: item?.["Achieved %"] || 0,
                })) || [];
                setChartData(mapped);
            } else {
                const response1: any = await dispatch(
                    getOverallSales({
                        year: selectedYear?.toString()?.slice(2),
                        month: selectedMonth,
                        cluster: selectedCluster || undefined
                    })
                ).unwrap();

                const mapped1 = response1?.data?.map((item: any) => ({
                    SlpName: item?.["Sales Employee Name"] || "Unknown",
                    Achieved: item?.["ACHIEVED %"] || 0,
                })) || [];
                setChartData(mapped1);
            }
        } catch (err) {
            console.error("Failed to fetch revenue data:", err);
            setChartData([]);
        }
    };

    useEffect(() => {
        fetchRevenue()
    }, [selectedYear, selectedMonth, activeTab, selectedCluster])

    useEffect(() => {
        setSelectedCluster("")
    }, [activeTab])

    const data = (activeTab === "RevenueTrend" ? salesRevenueDisData : salesRevenueQtyData)?.clusterAverages?.map((item: any) => {
        return {
            name: item.Cluster,
            value: parseFloat(parseFloat(item?.AverageAchievedPct)?.toFixed(2))
        }
    })
    console.log("🚀 ~ RevenueDistributionChart ~ data:", data)

    const cData = chartData?.map((item: any) => {
        return {
            name: item.SlpName,
            value: parseFloat(parseFloat(item?.Achieved)?.toFixed(2))
        }
    })
    console.log("🚀 ~ RevenueDistributionChart ~ cData:", cData)


    const total = (selectedCluster ? cData : data)?.reduce((sum: any, item: any) => sum + item.value, 0);
    const renderLabel = ({
        cx,
        cy,
        midAngle,
        innerRadius,
        outerRadius,
        percent,
    }: PieLabelRenderProps) => {
        const RADIAN = Math.PI / 180

        // Convert to number before arithmetic
        const inner = Number(innerRadius)
        const outer = Number(outerRadius)
        const centerX = Number(cx)
        const centerY = Number(cy)

        const radius = inner + (outer - inner) / 2
        const x = centerX + radius * Math.cos(-midAngle! * RADIAN)
        const y = centerY + radius * Math.sin(-midAngle! * RADIAN)

        return (
            <text
                x={x}
                y={y}
                fill="#fff"
                textAnchor="middle"
                dominantBaseline="central"
                fontSize={10}
                fontWeight="bold"
            >
                {`${(percent! * 100).toFixed(0)}%`}
            </text>
        )
    }

    // Custom tooltip formatter to show name, value, and percentage
    const CustomTooltip = ({ active, payload }: any) => {
        if (active && payload && payload?.length) {
            const data = payload?.[0]?.payload;
            const percentage = ((data?.value / total) * 100).toFixed(0);

            return (
                <div className="bg-white p-2 border border-gray-200 shadow-lg rounded">
                    <p className="font-bold">{data?.name}</p>
                    <p>Value: {data?.value}</p>
                    <p>Percentage: {percentage}%</p>
                </div>
            );
        }
        return null;
    };


    return (
        <div className="bg-white rounded-xl border border-[#E5E7EB] px-7 py-5 h-full">
            <header className="flex justify-between items-center flex-wrap gap-3">
                <h3 className="font-semibold">Revenue Distribution</h3>

                <div className="flex flex-wrap justify-between gap-3 w-full">
                    <select
                        className="border outline-none px-2 py-1 rounded-md h-9 text-xs cursor-pointer"
                        value={selectedCluster}
                        onChange={(e) => setSelectedCluster(e.target.value)}
                    >
                        <option value={""}>Select Cluster</option>
                        {data?.map((item: any) => (
                            <option key={item?.name} value={item?.name}>
                                {item?.name}
                            </option>
                        ))}
                    </select>
                    <select
                        className="border outline-none px-2 py-1 rounded-md h-9 text-xs cursor-pointer"
                        value={selectedMonth}
                        onChange={(e) => setSelectedMonth(parseInt(e.target.value))}
                    >
                        {MONTHS?.map((item) => (
                            <option key={item?.value} value={item?.value}>
                                {item?.label}
                            </option>
                        ))}
                    </select>
                    <select
                        className="border outline-none px-2 py-1 rounded-md h-9 text-xs cursor-pointer"
                        value={selectedYear}
                        onChange={(e) => setSelectedYear(parseInt(e.target.value))}
                    >
                        {years?.map((year) => (
                            <option key={year} value={year}>
                                FYI {year} - {year + 1}
                            </option>
                        ))}
                    </select>

                    {!selectedCluster && (
                        <button
                            type="button"
                            disabled={!(data?.length > 0)}
                            onClick={handelOnDownloadAll}
                            className="inline-flex gap-1.5 items-center pr-5 text-sm font-normal text-[#181818] bg-transparent"
                        >
                            <Image src={Download} className="h-4" alt="download icon" />
                            Download
                        </button>
                    )}

                    {selectedCluster && (activeTab === "RevenueTrend" || activeTab === "RevenueDistribution") && <button
                        type="button"
                        disabled={
                            activeTab === "RevenueTrend"
                                ? !(chartData?.length > 0)
                                : activeTab === "RevenueDistribution"
                                    ? !(chartData?.length > 0)
                                    : true
                        }
                        onClick={() => handelOnDownload()}
                        className="inline-flex gap-1.5 items-center pr-5 text-sm font-normal text-[#181818] bg-transparent"
                    >
                        <Image src={Download} className="h-4" alt="download icon" />
                        Download
                    </button>}


                </div>
            </header>

            {/* Chart section */}
            <div className="w-full h-[260px]">
                {selectedCluster ? (cData?.length > 0 ?
                    <ResponsiveContainer width="100%" height="100%">
                        <PieChart>
                            <Pie
                                data={cData || []}
                                cx="50%"
                                cy="50%"
                                innerRadius={35}
                                outerRadius={100}
                                paddingAngle={2}
                                dataKey="value"
                                label={renderLabel}
                                labelLine={false} // remove outer label lines
                            >
                                {/* {data.map((entry, index) => (
                                <Cell key={`cell-${index}`} fill={entry.color} />
                            ))} */}

                                {cData?.map((entry: any, index: any) => (
                                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                                ))}

                            </Pie>
                            {/* <Tooltip formatter={(v) => `${v}`} /> */}
                            <Tooltip content={<CustomTooltip />} />
                        </PieChart>
                    </ResponsiveContainer> : <div className="justify-self-center pt-28">Data Not Found </div>)
                    : data?.length > 0 ? <ResponsiveContainer width="100%" height="100%">
                        <PieChart>
                            <Pie
                                data={data || []}
                                cx="50%"
                                cy="50%"
                                innerRadius={35}
                                outerRadius={100}
                                paddingAngle={2}
                                dataKey="value"
                                label={renderLabel}
                                labelLine={false} // remove outer label lines
                            >
                                {/* {data.map((entry, index) => (
                                <Cell key={`cell-${index}`} fill={entry.color} />
                            ))} */}

                                {data?.map((entry: any, index: any) => (
                                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                                ))}

                            </Pie>
                            {/* <Tooltip formatter={(v) => `${v}`} /> */}
                            <Tooltip content={<CustomTooltip />} />
                        </PieChart>
                    </ResponsiveContainer> :
                        <div className="justify-self-center pt-28">Data Not Found </div>
                }
            </div>

            {/* Legend Centered Below */}
            <div className="flex justify-center">
                <div className="mt-5 grid grid-cols-2 gap-y-2 gap-x-14">
                    {(selectedCluster ? cData : data)?.map((item: any, i: any) => {
                        const percentage = ((item.value / total) * 100).toFixed(0); // Round to whole percent
                        return (
                            <div key={i} className="flex items-center text-sm text-gray-700">
                                <div
                                    className="w-3 h-3 rounded-full mr-2"
                                    style={{ backgroundColor: COLORS[i % COLORS.length] }}
                                ></div>
                                {item.name} ({item.value} - {percentage}%)
                            </div>
                        )
                    })}
                </div>
            </div>
        </div>
    )
}

"use client";

import { formatIndianCurrency, MONTHS } from "@/api/CommonData";
import { getClusterCollection, getClusterQty, getOverallTopRevenue, getOverallTopSales } from "@/lib/features/masterDash/masterDashSlice";
import { useAppDispatch } from "@/lib/store";
import { useEffect, useState } from "react";
import {
    BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid, LabelList,
    Legend
} from "recharts";

const data = [
    {
        cluster: "TELANGANA",
        target: 7500000,
        achieved: 6000000,
    },
    {
        cluster: "TS–PROJECT",
        target: 7800000,
        achieved: 6200000,
    },
    {
        cluster: "AP CLUSTER 1",
        target: 5000000,
        achieved: 3500000,
    },
    {
        cluster: "AP CLUSTER 2",
        target: 4000000,
        achieved: 2800000,
    },
    {
        cluster: "AP CLUSTER 3",
        target: 3000000,
        achieved: 2100000,
    },
];

export default function ClusterTargetVsAchievedChart({ activeTab, setBarChartData }: { activeTab: string, setBarChartData: any }) {
    const dispatch = useAppDispatch();
    const [bottomMargin, setBottomMargin] = useState(0);
    const [chartWidth, setChartWidth] = useState(0);
    const currentMonth = new Date().getMonth() + 1;
    const currentYear = new Date().getFullYear(); // gives 25 ✅
    const years = Array.from({ length: 10 }, (_, i) => currentYear - i);
    const [selectedYear, setSelectedYear] = useState(currentYear); // send full year to API
    const [selectedMonth, setSelectedMonth] = useState(currentMonth);
    const [chartData, setChartData] = useState([]);

    useEffect(() => {
        const handleResize = () => {
            setChartWidth(window.innerWidth - 60);
        };
        if (chartWidth === 0) handleResize();

        window.addEventListener("resize", handleResize);
        return () => window.removeEventListener("resize", handleResize);
    }, [chartWidth]);

    const fetchRevenue = async () => {
        try {
            if (activeTab === "Collection") {
                const response: any = await dispatch(
                    getClusterCollection({
                        year: selectedYear?.toString()?.slice(2),
                        month: selectedMonth,
                    })
                ).unwrap();
                const mapped = response?.clusterData?.map((item: any) => ({
                    cluster: item?.Cluster,
                    target: item?.TotalTargetAmt,
                    achieved: item?.TotalAchievedAmt,
                })) || [];
                setChartData(mapped);
                setBarChartData(mapped);
            }
            else {
                const response: any = await dispatch(
                    getClusterQty({
                        year: selectedYear?.toString()?.slice(2),
                        month: selectedMonth,
                    })
                ).unwrap();
                const mapped = response?.clusterData?.map((item: any) => {
                    return ({
                        cluster: item?.Cluster,
                        target: item?.TotalAchievedQty,
                        achieved: item?.TotalTargetQty,
                    })
                }) || [];
                setChartData(mapped);
                setBarChartData(mapped);
            }
        } catch (err) {
            setChartData([]);
            setBarChartData([]);
        }
    };

    useEffect(() => {
        fetchRevenue();
    }, [selectedYear, selectedMonth, activeTab]);

    useEffect(() => {
        const maxLength = chartData?.reduce((max: any, item: any) => {
            const nameLength = item?.cluster?.length || 0;
            return nameLength > max ? nameLength : max;
        }, 0);

        setBottomMargin(maxLength * 7);
    }, [chartData]);

    return (
        <>
            <div className="flex gap-3 justify-end w-full px-6 mb-3">
                {/* Month Selector */}
                <select
                    title="selectedMonth"
                    className="border outline-none px-2 py-1 rounded-md h-9 text-xs cursor-pointer"
                    value={selectedMonth}
                    onChange={(e) => setSelectedMonth(parseInt(e.target.value))}
                >
                    {MONTHS?.map((item) => (
                        <option key={item.value} value={item.value}>
                            {item.label}
                        </option>
                    ))}
                </select>

                {/* Year Selector */}
                <select
                    title="selectedYear"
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
            </div>

            <div className="w-full  p-4 rounded-xl border shadow bg-white">
                <h2 className="text-center text-lg font-semibold mb-4">
                    Target vs Achieved {activeTab === "Collection" ? "Amount" : "Quantity"} by Cluster
                </h2>
                {chartData?.length > 0 ? <ResponsiveContainer width="100%" height={500}>
                    <BarChart
                        layout="vertical"
                        data={chartData}
                        margin={{ top: 20, right: 80, left: bottomMargin || 50, bottom: 20 }}
                    >
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis type="number" tickFormatter={(val) => formatIndianCurrency(val)} />
                        <YAxis dataKey="cluster" type="category" interval={0} minTickGap={0} tick={{ fontSize: 12 }} className="text-nowrap" />
                        <Tooltip formatter={(val: any) => formatIndianCurrency(val)} />
                        <Legend />
                        <Bar dataKey="target" fill="#2563eb" name="Target Amt">
                            <LabelList dataKey="target" position="right" formatter={(val: any) => formatIndianCurrency(val)} />
                        </Bar>
                        <Bar dataKey="achieved" fill="#10b981" name="Achieved Amt">
                            <LabelList dataKey="achieved" position="right" formatter={(val: any) => formatIndianCurrency(val)} />
                        </Bar>
                    </BarChart>
                </ResponsiveContainer> : <div className="justify-self-center py-48">Data Not Found </div>}
            </div>
        </>
    );
}

"use client";

import { MONTHS } from "@/api/CommonData";
import { getOverallTopRevenue, getOverallTopSales } from "@/lib/features/masterDash/masterDashSlice";
import { useAppDispatch } from "@/lib/store";
import { useEffect, useState } from "react";
import {
    BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid, LabelList
} from "recharts";

const data = [
    { salesperson: "T SATISH", achievement: 91.5 },
    { salesperson: "YESUKUMAR", achievement: 81.2 },
    { salesperson: "SURESH", achievement: 67.9 },
    { salesperson: "RAFEEQ", achievement: 44.7 },
    { salesperson: "SOHAIL", achievement: 39.6 },
    { salesperson: "CHARY", achievement: 35.2 }
];

const top3 = [...data].sort((a, b) => b.achievement - a.achievement).slice(0, 3);
const bottom3 = [...data].sort((a, b) => a.achievement - b.achievement).slice(0, 3);

export default function TopBottomChart({ activeTab, topChartData, setTopChartData, bottomChartData, setBottomChartData }: { activeTab: string, topChartData: any, setTopChartData: any, bottomChartData: any, setBottomChartData: any }) {
    const dispatch = useAppDispatch();
    const [bottomMargin, setBottomMargin] = useState(0);
    const [chartWidth, setChartWidth] = useState(0);
    const currentMonth = new Date().getMonth() + 1;
    const currentYear = new Date().getFullYear(); // gives 25 ✅
    const years = Array.from({ length: 10 }, (_, i) => currentYear - i);
    const [selectedYear, setSelectedYear] = useState(currentYear); // send full year to API
    const [selectedMonth, setSelectedMonth] = useState(currentMonth);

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
                    getOverallTopRevenue({
                        year: selectedYear?.toString()?.slice(2),
                        month: selectedMonth,
                    })
                ).unwrap();
                const mapped = response?.topPerformance?.map((item: any) => ({
                    salesperson: item?.SlpName || "Unknown",
                    achievement: item?.[`Achieved %`]?.toFixed(2) || 0,
                })) || [];
                setTopChartData(mapped);
                const mapped1 = response?.bottomPerformance?.map((item: any) => ({
                    salesperson: item?.SlpName || "Unknown",
                    achievement: item?.[`Achieved %`]?.toFixed(2) || 0,
                })) || [];
                setBottomChartData(mapped1);
            }
            else {
                const response: any = await dispatch(
                    getOverallTopSales({
                        year: selectedYear?.toString()?.slice(2),
                        month: selectedMonth,
                    })
                ).unwrap();
                const mapped = response?.topPerformance?.map((item: any) => {
                    const entries = Object.entries(item).map(([k, v]) => [k.toLowerCase(), v]);
                    const obj = Object.fromEntries(entries);
                    return ({
                        salesperson: obj?.["sales employee name"] || "Unknown",
                        achievement: parseFloat(obj?.["achieved %"]?.toFixed(2)) || 0,
                    })
                }) || [];
                setTopChartData(mapped);
                const mapped1 = response?.bottomPerformance?.map((item: any) => {
                    const entries = Object.entries(item).map(([k, v]) => [k.toLowerCase(), v]);
                    const obj = Object.fromEntries(entries);
                    return ({
                        salesperson: obj?.["sales employee name"] || "Unknown",
                        achievement: parseFloat(obj?.["achieved %"]?.toFixed(2)) || 0,
                    })
                }) || [];
                setBottomChartData(mapped1);
            }
        } catch (err) {
            setTopChartData([]);
            setBottomChartData([]);
        }
    };

    useEffect(() => {
        fetchRevenue();
    }, [selectedYear, selectedMonth, activeTab]);

    useEffect(() => {
        const maxLength = [...topChartData ?? [], ...bottomChartData ?? []].reduce((max: any, item: any) => {
            const nameLength = item?.salesperson?.length || 0;
            return nameLength > max ? nameLength : max;
        }, 0);

        setBottomMargin(maxLength * 7);
    }, [topChartData, bottomChartData]);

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

            <div className="w-full max-w-4xl mx-auto rounded-xl border p-4 shadow-sm bg-white">
                <h2 className="text-center text-lg font-semibold mb-4">Achievement %</h2>
                <div className="grid grid-cols-2 gap-4">
                    {/* Top 3 */}
                    <div className="border-r-2">
                        <h3 className="text-center font-medium mb-2">Top 3 Performers</h3>
                        {topChartData?.length > 0 ? <ResponsiveContainer width="100%" height={400} >
                            <BarChart data={topChartData} margin={{
                                top: 20,
                                right: 30,
                                left: 40,
                                bottom: bottomMargin || 60,
                            }}>
                                <CartesianGrid strokeDasharray="3 3" />
                                <XAxis dataKey="salesperson" interval={0} angle={-45} textAnchor="end" />
                                <YAxis domain={[0, 130]} tickFormatter={(val) => `${val}%`} />
                                <Tooltip formatter={(value: number) => `${value}%`} />
                                <Bar dataKey="achievement" fill="#34d399">
                                    <LabelList dataKey="achievement" position="top" formatter={(val: any) => `${val}%`} />
                                </Bar>
                            </BarChart>
                        </ResponsiveContainer> : <div className="justify-self-center py-36">Data Not Found </div>}
                    </div>

                    {/* Bottom 3 */}
                    <div>
                        <h3 className="text-center font-medium mb-2">Bottom 3 Performers</h3>
                        {bottomChartData?.length > 0 ? <ResponsiveContainer width="100%" height={400}>
                            <BarChart data={bottomChartData} margin={{
                                top: 20,
                                right: 30,
                                left: 40,
                                bottom: bottomMargin || 60,
                            }}>
                                <CartesianGrid strokeDasharray="3 3" />
                                <XAxis dataKey="salesperson" interval={0} angle={-45} textAnchor="end" />
                                <YAxis domain={[0, 130]} tickFormatter={(val) => `${val}%`} />
                                <Tooltip formatter={(value: number) => `${value}%`} />
                                <Bar dataKey="achievement" fill="#f87171">
                                    <LabelList dataKey="achievement" position="top" formatter={(val: any) => `${val}%`} />
                                </Bar>
                            </BarChart>
                        </ResponsiveContainer> : <div className="justify-self-center py-36">Data Not Found </div>}
                    </div>
                </div>
            </div>
        </>
    );
}

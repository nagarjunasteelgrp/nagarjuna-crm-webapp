"use client";

import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, LabelList, Cell } from "recharts";
import { useEffect, useState } from "react";
import { useAppDispatch } from "@/lib/store";
import { getOverallRevenue, getOverallSales, getsalesPerson } from "@/lib/features/masterDash/masterDashSlice";
import { MONTHS } from "@/api/CommonData";

interface DataItem {
    salesperson: string;
    achievement: number;
}

const getColor = (value: number) => {
    if (value >= 95) return "#4CAF50";
    if (value >= 85) return "#8BC34A";
    if (value >= 70) return "#FFEB3B";
    if (value >= 50) return "#9E9E9E";
    if (value >= 30) return "#F44336";
    return "#D32F2F";
};

const AchievementChart = ({ activeTab, setBarChartData }: { activeTab: string, setBarChartData: any }) => {
    // const [data, setData] = useState<DataItem[]>([]);

    // useEffect(() => {
    //     // Example mockup data – replace with API/data file
    //     const mock = [
    //         { salesperson: "T SATISH", achievement: 120 },
    //         { salesperson: "YESUKUMAR", achievement: 95 },
    //         { salesperson: "SURESH", achievement: 90.36 },
    //         { salesperson: "RUSENU", achievement: 87.9 },
    //         { salesperson: "BRAHMANAIDU", achievement: 90.08 },
    //         { salesperson: "DHUKKAPITAT", achievement: 66.16 },
    //         { salesperson: "GUINSHAKAR", achievement: 72.3 },
    //         { salesperson: "OMHA", achievement: 78.65 },
    //         { salesperson: "HAREESH", achievement: 73.92 },
    //         { salesperson: "VACANT", achievement: 52.86 },
    //         { salesperson: "SASIDHAR REDY", achievement: 50.27 },
    //         { salesperson: "Vacant", achievement: 32.73 },
    //         { salesperson: "MAHAMMAD RAFI", achievement: 18.2 },
    //         { salesperson: "NAVEENA CHARY", achievement: 50.01 },
    //     ];

    //     setData(mock);
    // }, []);
    const dispatch = useAppDispatch();

    const [chartWidth, setChartWidth] = useState(0);
    const [bottomMargin, setBottomMargin] = useState(0);

    const currentMonth = new Date().getMonth() + 1;
    const currentYear = new Date().getFullYear(); // gives 25 ✅
    const years = Array.from({ length: 10 }, (_, i) => currentYear - i);
    const [selectedYear, setSelectedYear] = useState(currentYear); // send full year to API
    const [selectedMonth, setSelectedMonth] = useState(currentMonth);
    const [selectedSalesPerson, setSelectedSalesPerson] = useState<number | "">("");
    const [selectedCluster, setSelectedCluster] = useState<string>("");
    const [chartData, setChartData] = useState([]);
    const [salesPersonList, setSalesPersonList] = useState([]);
    const [clusterList, setClusterList] = useState([]);

    const fetchRevenue = async () => {
        try {
            if (activeTab === "Collection") {
                const response: any = await dispatch(
                    getOverallRevenue({
                        year: selectedYear?.toString()?.slice(2),
                        month: selectedMonth,
                        slpCode: selectedSalesPerson || undefined,
                        cluster: selectedCluster || undefined
                    })
                ).unwrap();
                const mapped = response?.data?.map((item: any) => {
                    const entries = Object.entries(item).map(([k, v]) => [k.toLowerCase(), v]);
                    const obj = Object.fromEntries(entries);
                    return {
                        salesperson: obj?.["slpname"],
                        achievement: obj?.["achieved %"]?.toFixed(2) ?? 0,
                    };
                }) || [];
                setChartData(mapped);
                setBarChartData(mapped);
            } else {
                const response: any = await dispatch(
                    getOverallSales({
                        year: selectedYear?.toString()?.slice(2),
                        month: selectedMonth,
                        slpCode: selectedSalesPerson || undefined,
                        cluster: selectedCluster || undefined
                    })
                ).unwrap();
                const mapped = response?.data?.map((item: any) => {
                    const entries = Object.entries(item).map(([k, v]) => [k.toLowerCase(), v]);
                    const obj = Object.fromEntries(entries);
                    return {
                        salesperson: obj?.["sales employee name"],
                        achievement: obj?.["achieved %"]?.toFixed(2) ?? 0,
                    };
                }) || [];
                setChartData(mapped);
                setBarChartData(mapped);
            }
        } catch (err) {
            console.error("Failed to fetch revenue data:", err);
            setChartData([]);
            setBarChartData([]);
        }
    };

    const fetchSalesPerson = async () => {
        try {
            const response: any = await dispatch(
                getsalesPerson({
                    year: selectedYear?.toString()?.slice(2),
                    month: selectedMonth,
                })
            ).unwrap();
            setSalesPersonList(response?.collectionDrops?.salesPerson || []);
            setClusterList(response?.collectionDrops?.cluster || []);
        } catch (err) {
            setSalesPersonList([]);
        }
    };

    useEffect(() => {
        fetchSalesPerson();
    }, [selectedYear, selectedMonth]);

    useEffect(() => {
        fetchRevenue();
    }, [selectedYear, selectedMonth, selectedSalesPerson, selectedCluster, activeTab]);

    useEffect(() => {
        const maxLength = chartData.reduce((max: any, item: any) => {
            const nameLength = item?.salesperson?.length || 0;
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

                {/* cluster List Selector */}
                <select
                    title="cluster"
                    className="border outline-none px-2 py-1 rounded-md h-9 text-xs cursor-pointer"
                    value={selectedCluster}
                    onChange={(e) => setSelectedCluster(e.target.value ? e.target.value : "")}>
                    <option value="">Select cluster</option>
                    {clusterList.map((cluster: string) => (
                        <option key={cluster} value={cluster}>
                            {cluster}
                        </option>
                    ))}
                </select>
                {/* Sales Person Selector */}
                <select
                    title="salesPerson"
                    className="border outline-none px-2 py-1 rounded-md h-9 text-xs cursor-pointer"
                    value={selectedSalesPerson}
                    onChange={(e) =>
                        setSelectedSalesPerson(e.target.value ? parseInt(e.target.value) : "")
                    }
                >
                    <option value="">Select Sales Person</option>
                    {salesPersonList.map((person: any) => (
                        <option key={person?.SlpCode} value={person?.SlpCode}>
                            {person?.SlpName}
                        </option>
                    ))}
                </select>
            </div>
            <div className="w-full h-[600px] px-4">
                {chartData?.length > 0 ? <ResponsiveContainer width="100%" height="100%">
                    <BarChart
                        layout="vertical"
                        data={chartData?.sort((a: any, b: any) => b.achievement - a.achievement)}
                        margin={{ top: 20, right: 70, left: bottomMargin || 60, bottom: 50 }}
                    >
                        <XAxis
                            type="number"
                            domain={[0, 125]}
                            tickFormatter={(val) => `${val}%`}
                        />
                        <YAxis
                            type="category"
                            dataKey="salesperson"
                            tick={{ fontSize: 14 }}
                            tickFormatter={(name: string) => name.replace(/ /g, "\u00A0")}
                            interval={0}
                        // width={120}
                        />
                        <Tooltip
                            formatter={(value: number) => `${value}%`}
                            labelStyle={{ fontWeight: "bold" }}
                        />
                        <Bar dataKey="achievement" isAnimationActive>
                            {chartData?.map((entry: any, index) => (
                                <Cell key={`cell-${index}`} fill={getColor(entry.achievement)} />
                            ))}
                            <LabelList
                                dataKey="achievement"
                                position="right"
                                formatter={(val: number) => `${val}`}
                                style={{ fontWeight: 500 }}
                            />
                        </Bar>
                    </BarChart>
                </ResponsiveContainer> : <div className="justify-self-center py-48">Data Not Found </div>}
            </div>
        </>
    );
};

export default AchievementChart;

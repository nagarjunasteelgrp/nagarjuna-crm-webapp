"use client";

import { formatIndianCurrency, MONTHS } from "@/api/CommonData";
import { getOverallRevenue, getOverallSales, getsalesPerson } from "@/lib/features/masterDash/masterDashSlice";
import { useAppDispatch } from "@/lib/store";
import { useEffect, useState } from "react";
import {
    BarChart,
    Bar,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    Legend,
    ResponsiveContainer,
} from "recharts";

const data = [
    { product: "Matcha Latte", "2015": 43.3, "2016": 85.8 },
    { product: "Milk Tea", "2015": 83.1, "2016": 73.4 },
    { product: "Cheese Cocoa", "2015": 86.4, "2016": 65.2 },
    { product: "Walnut Brownie", "2015": 72.4, "2016": 53.9 },
];

const GroupedBarChart = ({ activeTab, setBarChartData }: { activeTab: string, setBarChartData: any }) => {

    const dispatch = useAppDispatch();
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
                const mapped = response?.data?.map((item: any) => ({
                    SlpName: item?.SlpName || "Unknown",
                    "Achieved Amt(Rs)": item?.["Achieved Amt (Rs)"] || 0,
                    "Target Amt (Rs)": item?.["Target Amt (Rs)"] || 0,
                })) || [];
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
                const mapped = response?.data?.map((item: any) => ({
                    SlpName: item?.["Sales Employee Name"] || "Unknown",
                    "Achieved Qty (MT)": item?.["Achieved Qty (MT)"] || 0,
                    "Target Qty (MT)": item?.["Target Qty (MT)"] || 0,
                })) || [];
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
            const nameLength = item?.SlpName?.length || 0;
            return nameLength > max ? nameLength : max;
        }, 0);

        setBottomMargin(maxLength * 6);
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
                    {MONTHS.map((item) => (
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
            <div className="w-full h-[450px] bg-white shadow rounded-lg p-4 pt-0">
                {chartData?.length > 0 ? <ResponsiveContainer width="100%" height="100%">
                    <BarChart
                        data={chartData}
                        margin={{
                            // top: 20,
                            right: 30,
                            left: 20,
                            bottom: bottomMargin || 60,
                        }}
                        height={450 + bottomMargin}
                    >
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="SlpName" angle={-30} textAnchor="end" interval={0} />
                        <YAxis
                            tick={{ fill: "#000000", fontSize: 14, fontWeight: 400 }}
                            axisLine={{ stroke: "#000000" }}
                            tickLine={false} // ✅ Removes those "-" tick marks next to numbers
                            tickFormatter={formatIndianCurrency}
                        />
                        <Tooltip />
                        <Bar dataKey={activeTab === "Collection" ? "Target Amt (Rs)" : "Target Qty (MT)"} fill="#4A90E2" />
                        <Bar dataKey={activeTab === "Collection" ? "Achieved Amt(Rs)" : "Achieved Qty (MT)"} fill="#2AC495" />
                        <Legend verticalAlign="top" align="right" height={50} />
                    </BarChart>
                </ResponsiveContainer> : <div className="justify-self-center py-36">Data Not Found </div>}
            </div>
        </>
    );
};

export default GroupedBarChart;

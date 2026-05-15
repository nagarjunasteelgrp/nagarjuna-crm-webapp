import { formatIndianCurrency, MONTHS } from "@/api/CommonData";
import { getOverallRevenue, getsalesPerson } from "@/lib/features/masterDash/masterDashSlice";
import { useAppDispatch } from "@/lib/store";
import React, { useEffect, useState } from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  LabelList,
} from "recharts";

interface DataItem {
  SlpName: string;
  "Achieved Amt(Rs)"?: number;
}

interface SalesPerson {
  SlpCode: number;
  SlpName: string;
}

const RotatedLabel: React.FC<any> = ({ x, y, value }) => (
  <text
    x={x}
    y={y}
    dy={-10}
    dx={10}
    textAnchor="middle"
    transform={`rotate(0, ${x}, ${y})`}
    fill="#000"
    fontSize={14}
  >
    {formatIndianCurrency(value)}
  </text>
);

const RevenueChart = ({ activeTab, setRevenueChartData }: { activeTab: string, setRevenueChartData: any }) => {
  const dispatch = useAppDispatch();
  const [chartWidth, setChartWidth] = useState(0);
  const [bottomMargin, setBottomMargin] = useState(0);
  const currentMonth = new Date().getMonth() + 1;
  const currentYear = new Date().getFullYear(); // gives 25 ✅
  const years = Array.from({ length: 10 }, (_, i) => currentYear - i);
  const [selectedYear, setSelectedYear] = useState(currentYear); // send full year to API
  const [selectedMonth, setSelectedMonth] = useState(currentMonth);
  const [selectedSalesPerson, setSelectedSalesPerson] = useState<number | "">("");
  const [chartData, setChartData] = useState<DataItem[]>([]);
  const [salesPersonList, setSalesPersonList] = useState<SalesPerson[]>([]);
  const [clusterList, setClusterList] = useState([]);
  const [selectedCluster, setSelectedCluster] = useState<string>("");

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
      setChartData([]);
      setRevenueChartData([]);
      const response: any = await dispatch(
        getOverallRevenue({
          year: selectedYear?.toString()?.slice(2),
          month: selectedMonth,
          slpCode: selectedSalesPerson || undefined,
          project: activeTab === "ProjectRevenue" ? true : false,
          cluster: selectedCluster || undefined
        })
      ).unwrap();

      const mapped = response?.data?.map((item: any) => ({
        SlpName: item?.SlpName || "Unknown",
        "Achieved Amt(Rs)": item?.["Achieved Amt (Rs)"] || 0,
      })) || [];

      setChartData(mapped);
      setRevenueChartData(mapped);
    } catch (err) {
      console.error("Failed to fetch revenue data:", err);
      setChartData([]);
      setRevenueChartData([]);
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
      setSalesPersonList(activeTab === "ProjectRevenue" ? response?.collectionDrops?.projects : response?.collectionDrops?.salesPerson || []);
      setClusterList(response?.collectionDrops?.cluster || []);
    } catch (err) {
      setSalesPersonList([]);
    }
  };

  useEffect(() => {
    fetchSalesPerson();
  }, [selectedYear, selectedMonth, activeTab]);

  useEffect(() => {
    fetchRevenue();
  }, [selectedYear, selectedMonth, selectedSalesPerson, selectedCluster, activeTab]);

  useEffect(() => {
    setSelectedSalesPerson("")
    setSelectedCluster("")
  }, [activeTab]);

  useEffect(() => {
    const maxLength = chartData.reduce((max: any, item: any) => {
      const nameLength = item?.SlpName?.length || 0;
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

        {/* Sales Person Selector */}
        <select
          title="salesPerson"
          className="border outline-none px-2 py-1 rounded-md h-9 text-xs cursor-pointer"
          value={selectedSalesPerson}
          onChange={(e) =>
            setSelectedSalesPerson(e.target.value ? parseInt(e.target.value) : "")
          }
        >
          <option value="">Select {activeTab === "ProjectRevenue" ? "Project" : "Sales Person"}</option>
          {salesPersonList?.map((person) => (
            <option key={person.SlpCode} value={person.SlpCode}>
              {person.SlpName}
            </option>
          ))}
        </select>

        {/* cluster List Selector */}
        {activeTab !== "ProjectRevenue" && <select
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
        </select>}
      </div>

      {chartData?.length > 0 ? <BarChart
        width={chartWidth}
        height={300 + bottomMargin}
        data={chartData}
        margin={{
          top: 20,
          right: 30,
          left: 40,
          bottom: bottomMargin || 60,
        }}
        barSize={20}
        reverseStackOrder
      >
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis dataKey="SlpName" interval={0} angle={-45} textAnchor="end" />
        <YAxis
          tick={{ fill: "#000000", fontSize: 14, fontWeight: 400 }}
          axisLine={{ stroke: "#000000" }}
          tickLine={false} // ✅ Removes those "-" tick marks next to numbers
          tickFormatter={formatIndianCurrency}
        />
        <Tooltip />
        <Bar dataKey="Achieved Amt(Rs)" stackId="a" fill="#459D55">
          <LabelList dataKey="Achieved Amt(Rs)" content={<RotatedLabel />} />
        </Bar>
      </BarChart> : <div className="justify-self-center py-28">Data Not Found </div>}
    </>
  );
};

export default RevenueChart;
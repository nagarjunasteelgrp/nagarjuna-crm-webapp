/* --- components/TotalSalesChart.jsx --- */
import { downloadExcel, formatIndianCurrency } from "@/api/CommonData";
import { getSalesRevenueTrend, getSalesRevenueTrendQty } from "@/lib/features/masterDash/masterDashSlice";
import { useAppDispatch, useAppSelector } from "@/lib/store";
import { useEffect, useState } from "react"
import { LineChart, Line, XAxis, YAxis, CartesianGrid, ResponsiveContainer, Tooltip } from "recharts"
import Image from "next/image";
import Download from "../../assets/download.svg";

export default function TotalSalesChart({ activeTab }: { activeTab: string }) {
  const dispatch = useAppDispatch();
  const { salesRevenueTrendData, salesRevenueTrendDataQty } = useAppSelector((state) => state?.masterDash)
  const currentYear = new Date().getFullYear();
  const years = Array.from({ length: 10 }, (_, i) => currentYear - i);
  const [selectedYear, setSelectedYear] = useState(currentYear);

  useEffect(() => {
    if (selectedYear) {
      if (activeTab === "RevenueTrend") {
        dispatch(getSalesRevenueTrend({ year: selectedYear?.toString()?.slice(2) }))
      } else {
        dispatch(getSalesRevenueTrendQty({ year: selectedYear?.toString()?.slice(2) }))
      }
    }
  }, [selectedYear])

  const MONTHS = [
    "Jan", "Feb", "Mar", "Apr", "May", "Jun",
    "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"
  ];

  const totalSalesData = MONTHS?.map(month => ({
    month,
    sales: salesRevenueTrendData?.achievedAmountSummary?.[month] || 0
  }));
  const totalSalesQtyData = MONTHS?.map(month => ({
    month,
    sales: salesRevenueTrendDataQty?.achievedQtySummary?.[month] || 0
  }));

  // ✅ Download CSV using common downloadExcel function
  const downloadCSV = () => {
    // Choose dataset
    const dataToExport = activeTab === "RevenueTrend" ? totalSalesData : totalSalesQtyData;

    // Map data to new headers
    const mappedData = dataToExport.map(item => ({
      "Month": item.month,
      [activeTab === "RevenueTrend" ? "Sales Revenue" : "Sales Quantity"]: item.sales
    }));

    // Use your common downloadExcel function
    downloadExcel(mappedData, activeTab === "RevenueTrend" ? `Sales Revenue Trend ${selectedYear}` :
      `Sales Quantity Trend ${selectedYear}`);
  };

  return (
    <div className="bg-white rounded-xl border border-[#E5E7EB] px-3 py-5 h-full">
      <header className="flex justify-between items-center flex-wrap gap-3">
        <h3 className="font-semibold">{activeTab === "RevenueTrend" ? " Sales Revenue Trend" : "Sales Quantity Trend"}</h3>

        <div className="flex items-center gap-2">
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

          {/* ✅ Download Button */}
          <button
            onClick={downloadCSV}
            className="inline-flex gap-1.5 items-center pr-5 text-sm font-normal text-[#181818] bg-transparent"
          >
            <Image src={Download} className="h-4" alt="download icon" />
            Download
          </button>
        </div>


      </header>

      <div className="h-[370px] w-full">
        {(activeTab === "RevenueTrend" ? totalSalesData?.length > 0 : totalSalesQtyData?.length > 0) ? <ResponsiveContainer width="100%" height="100%" >
          <LineChart
            data={activeTab === "RevenueTrend" ? totalSalesData : totalSalesQtyData}
            margin={{ top: 20, bottom: 10 }}
          >
            <CartesianGrid strokeDasharray="3 3" stroke="#ddd" />
            <XAxis
              dataKey="month"
              tick={{ fill: "#000000", fontSize: 14, fontWeight: 400 }}
              minTickGap={15}
              padding={{ left: 30, right: 90 }}
              axisLine={false}
              tickLine={false}
            />
            <YAxis
              // domain={[50, 100]}
              // ticks={[50, 60, 70, 80, 90, 100]}
              // tickFormatter={(v) => `${v}`}
              tick={{ fill: "#000000", fontSize: 14, fontWeight: 400 }}
              axisLine={{ stroke: "#000000" }}
              tickLine={false} // ✅ Removes those "-" tick marks next to numbers
              tickFormatter={formatIndianCurrency}
            />
            <Tooltip
              // formatter={(v) => `${v}`}
              formatter={(value: number) => [activeTab === "RevenueTrend" ? `₹${value}` : `${value} Qty`, "Sales"]}
            />
            <Line
              type="monotone"
              dataKey="sales"
              stroke="#22c55e"
              strokeWidth={2}
              dot={{ fill: "#22c55e", r: 4 }}
              activeDot={{ r: 6 }}
            />
          </LineChart>
        </ResponsiveContainer> : <div className="justify-self-center pt-28">Data Not Found </div>}
      </div>
    </div>
  )
}

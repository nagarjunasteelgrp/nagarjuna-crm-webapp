import React, { useEffect, useState } from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
} from "recharts";

interface DataItem {
  name: string;
  customer?: number;
  fabricator?: number;
  dealers?: number;
  engineers?: number;
  masons?: number;
}

interface BarChartComponentProps {
  data?: DataItem[];
}

const BarChat: React.FC<BarChartComponentProps> = ({ data = [] }) => {
  const [chartWidth, setChartWidth] = useState(0);
  const [bottomMargin, setBottomMargin] = useState(0);


  useEffect(() => {
    const handleResize = () => {
      setChartWidth(window.innerWidth - 60);
    };
    if (chartWidth === 0) {
      handleResize();
    }

    window.addEventListener("resize", handleResize);
    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, [chartWidth]);

  useEffect(() => {
    // Calculate maximum length of data keys
    const maxLength = data.reduce((max, item) => {
      return item.name.length > max ? item.name.length : max;
    }, 0);

    // Set the bottom margin dynamically
    const calculatedMargin = maxLength * 7; // Adjust multiplier as needed
    setBottomMargin(calculatedMargin);
  }, [data]);

  return (
    <>
      {data?.length > 0 ? < BarChart
        width={chartWidth}
        height={300 + bottomMargin}
        data={data}
        margin={{
          top: 20,
          right: 30,
          left: 40,
          bottom: bottomMargin ? bottomMargin : 60,
        }
        }
        barSize={20}
        reverseStackOrder
      >
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis dataKey="name" interval={0} angle={-45} textAnchor="end" />
        <YAxis />
        <Tooltip />
        {/* <Legend /> */}
        <Bar dataKey="customer" stackId="a" fill="#FF5630" />
        <Bar dataKey="fabricator" stackId="a" fill="#FFA600" />
        <Bar dataKey="dealers" stackId="a" fill="#56CCF2" />
        <Bar dataKey="engineers" stackId="a" fill="#3ad556" />
        <Bar dataKey="masons" stackId="a" fill="#5090DC" />
      </BarChart > : <div className="justify-self-center py-28">Data Not Found </div>}
    </>
  );
};

export default BarChat;

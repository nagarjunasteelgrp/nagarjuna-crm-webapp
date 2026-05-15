import { useRouter } from "next/navigation";
import React, { useEffect, useState } from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  LabelList,
} from "recharts";

interface DataItem {
  name: string;
  distance?: number;
}

interface BarChartComponentProps {
  data?: DataItem[];
  enrollment?: any;
}

// Custom label renderer for rotated labels
const RotatedLabel: React.FC<any> = ({ x, y, value }) => {
  return (
    <text
      x={x}
      y={y}
      dy={-10} // Fine-tune vertical alignment
      dx={10} // Optional: Fine-tune horizontal alignment
      textAnchor="middle" // Ensures text is centered horizontally
      transform={`rotate(0, ${x}, ${y})`} // Rotate around the label's center
      fill="#000" // Set label color
      fontSize={14} // Set label size
    >
      {value}
    </text>
  );
};

const DistanceChat: React.FC<BarChartComponentProps> = ({ data = [], enrollment }) => {
  const [chartWidth, setChartWidth] = useState(0);
  const [bottomMargin, setBottomMargin] = useState(0);
  const router = useRouter();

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


  const handleBarClick = (data: any) => {
    // Example: navigate to a new page using the name field
    if (data?.userId) {
      // router.push(`/map/${encodeURIComponent(data.userId)}?enrollment=${enrollment}`);
      window.location.replace(`/map/${encodeURIComponent(data.userId)}?enrollment=${enrollment}`);
    }
  };

  return (
    <>
      {data?.length > 0 ? <BarChart
        width={chartWidth}
        height={300 + bottomMargin}
        data={data}
        margin={{
          top: 20,
          right: 30,
          left: 40,
          bottom: bottomMargin ? bottomMargin : 60,
        }}
        barSize={20}
        reverseStackOrder
      >
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis dataKey="name" interval={0} angle={-45} textAnchor="end" />
        <YAxis />
        <Tooltip />
        {/* <Legend /> */}
        <Bar dataKey="distance" stackId="a" fill="#FF5630" onClick={handleBarClick} >
          <LabelList dataKey="distance" content={<RotatedLabel />} />
          {/* <LabelList
          dataKey="distance"
          position="insideTop"
          fill="#fff"
          fontSize={12}
        /> */}
        </Bar>
      </BarChart> : <div className="justify-self-center py-28">Data Not Found </div>}
    </>
  );
};

export default DistanceChat;

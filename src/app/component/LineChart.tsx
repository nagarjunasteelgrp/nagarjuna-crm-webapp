import React, { useEffect, useState } from "react";
import { AgChartsReact } from "ag-charts-react";
import { useAppSelector } from "@/lib/store";

interface DataPoint {
  week: string;
  dealers: number;
  customers: number;
  fabricators: number;
  engineers: number;
  masons: number;
}

const LineChart = () => {
  const [chartWidth, setChartWidth] = useState(0);
  const { newEnrollmentData } = useAppSelector((state) => state?.dashboard);

  const dataFilter = newEnrollmentData?.map(
    (item: {
      dayName: string;
      monthName: string;
      type: string;
      dealersCount: string;
      customersCount: string;
      fabricatorsCount: string;
      masonsCount: string;
      engineersCount: string;
    }) => {
      let weekData = item?.dayName
        ? item?.dayName
        : item?.monthName
          ? item?.monthName
          : item?.type;
      return {
        week: weekData,
        dealers: parseInt(item?.dealersCount),
        customers: parseInt(item?.customersCount),
        fabricators: parseInt(item?.fabricatorsCount),
        engineers: parseInt(item?.engineersCount),
        masons: parseInt(item?.masonsCount),
      };
    }
  );

  useEffect(() => {
    const handleResize = () => {
      setChartWidth(window.innerWidth * 0.35);
    };
    if (chartWidth === 0) {
      handleResize();
    }

    window.addEventListener("resize", handleResize);
    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  const getData: DataPoint[] =
    dataFilter?.length > 0
      ? dataFilter
      : [
        { week: "Mon", dealers: 0, customers: 0, fabricators: 0, masons: 0, engineers: 0 },
        { week: "Tue", dealers: 0, customers: 0, fabricators: 0, masons: 0, engineers: 0 },
        { week: "Wen", dealers: 0, customers: 0, fabricators: 0, masons: 0, engineers: 0 },
        { week: "Thus", dealers: 0, customers: 0, fabricators: 0, masons: 0, engineers: 0 },
        { week: "Fri", dealers: 0, customers: 0, fabricators: 0, masons: 0, engineers: 0 },
        { week: "Sat", dealers: 0, customers: 0, fabricators: 0, masons: 0, engineers: 0 },
        { week: "Sun", dealers: 0, customers: 0, fabricators: 0, masons: 0, engineers: 0 },
      ];
  const options: any = {
    // title: {
    //   text: "Annual Fuel Expenditure",
    // },
    width: chartWidth < 270 ? chartWidth * 2.3 : chartWidth,
    height: 300,
    data: getData,
    series: [
      {
        type: "line",
        xKey: "week",
        yKey: "dealers",
        yName: "Dealers",
        // stroke: "#56CCF2",
      },
      {
        type: "line",
        xKey: "week",
        yKey: "customers",
        yName: "Customers",
        // stroke: "#FF5630",
      },
      {
        type: "line",
        xKey: "week",
        yKey: "fabricators",
        yName: "Fabricators",
        // stroke: "#FFA600",
      },
      {
        type: "line",
        xKey: "week",
        yKey: "engineers",
        yName: "Engineers",
        // stroke: "#FFA600",
      },
      {
        type: "line",
        xKey: "week",
        yKey: "masons",
        yName: "Masons",
        // stroke: "#FFA600",
      },
    ],
  };

  return (
    <div>
      <AgChartsReact options={options} />
    </div>
  );
};

export default LineChart;

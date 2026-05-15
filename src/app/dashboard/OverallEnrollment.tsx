import React, { useEffect, useRef, useState } from "react";
import BarChat from "../component/BarChat";
import ToggleSwitch from "../component/ToggleSwitch";
import { useAppDispatch, useAppSelector } from "@/lib/store";
import { getOverAllDistance, getOverAllEnrollment } from "@/lib/features/dashboard/dashboardSlice";
import DistanceChat from "../component/DistanceChat";
import Image from "next/image";
import Download from "../../assets/download.svg";
import { downloadExcel } from "@/api/CommonData";
import { DateRangePicker } from "react-date-range";
import SingleBtn from "../component/SingleBtn";
import RevenueChat from "../component/RevenueChat";
import SaleChat from "../component/SaleChat";
import { isManager } from "@/assets/utils/auth.util";

interface checkbox {
  dealers: true;
  fabricator: true;
  customer: true;
  engineers: true;
  masons: true;
}
const OverallEnrollment = () => {
  const dispatch = useAppDispatch();
  const [isChecked, setIsChecked] = useState<checkbox>({
    dealers: true,
    fabricator: true,
    customer: true,
    engineers: true,
    masons: true,
  });
  const [enrollment, setEnrollment] = useState<any>({ period: "today", })
  const { overAllEnrollment } = useAppSelector((state) => state?.dashboard);
  const [activeTab, setActiveTab] = useState<string>('Enrollment');
  const [revenueChartData, setRevenueChartData] = useState<any>([]);
  const calenderbtn = useRef<HTMLDivElement>(null);
  const [selectionRange, setSelectionRange] = useState<any>({
    startDate: new Date(),
    endDate: new Date(),
    key: 'selection',
  });
  const [dateView, setDateView] = useState<boolean>(false);
  const { allUser, managerData } = useAppSelector((state) => state?.auth);
  const handleToggle = (e: { target: { name: string } }) => {
    const { name } = e?.target;
    setIsChecked((prev: any) => ({
      ...prev,
      [name?.toLowerCase()]: !prev?.[name?.toLowerCase()]
    }));
  };

  const data = overAllEnrollment?.map(
    (item: {
      username: string;
      name: string;
      userId: string;
      dealerCount: number;
      fabricatorCount: number;
      customerCount: number;
      engineersCount: number;
      masonsCount: number;
    }) => {
      return {
        name: item?.username ? item?.username + ` (${item?.name})` : item?.userId,
        dealers: item?.dealerCount ?? 0,
        fabricator: item?.fabricatorCount ?? 0,
        customer: item?.customerCount ?? 0,
        engineers: item?.engineersCount ?? 0,
        masons: item?.masonsCount ?? 0
      };
    }
  );

  const distanceData = overAllEnrollment?.map(
    (item: {
      username: string;
      name: string;
      userId: string;
      totalDistance: number;
    }) => {
      return {
        name: item?.username ? item?.username + ` (${item?.name})` : item?.userId,
        distance: item?.totalDistance ? item?.totalDistance?.toFixed(2) : 0,
        userId: item?.userId
      };
    }
  );

  const filterData = (
    data: any[],
    b: { dealers: boolean; fabricator: boolean; customer: boolean, engineers: boolean, masons: boolean }
  ) => {
    return data?.map((item: any) => {
      const filteredItem: any = { name: item.name };
      if (b.dealers) filteredItem.dealers = item.dealers;
      if (b.fabricator) filteredItem.fabricator = item.fabricator;
      if (b.customer) filteredItem.customer = item.customer;
      if (b.engineers) filteredItem.engineers = item.engineers;
      if (b.masons) filteredItem.masons = item.masons;
      return filteredItem;
    });
  };

  const handelOnFilter = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const { name, value } = e.target
    setEnrollment({ ...enrollment, [name]: name === "period" && value === "" ? [new Date(), new Date()] : value })
  };

  useEffect(() => {
    if (isManager()) {
      setEnrollment({
        ...enrollment, managerId: isManager()
      })
    }
  }, [])

  useEffect(() => {
    if (activeTab === "Enrollment") {
      dispatch(getOverAllEnrollment({ period: enrollment?.period, userId: enrollment?.userId, teamName: enrollment?.teamName, managerId: enrollment?.managerId }));
    } else {
      dispatch(getOverAllDistance({ period: enrollment?.period, userId: enrollment?.userId, teamName: enrollment?.teamName }));
    }
  }, [enrollment, activeTab])

  const handleTabChange = (tabName: string) => {
    setActiveTab(tabName);
  };

  const handelOnDownload = () => {
    if (activeTab === "Distance") {
      const dataFilter = distanceData?.map((item: any) => {
        return {
          Name: item?.name,
          Distance: item?.distance?.toString()
        };
      });

      if (dataFilter?.length > 0) {
        downloadExcel(dataFilter, "Overall Distance");
      }
    }
    if (activeTab === "Enrollment") {
      const dataFilter = filterData(data, isChecked)?.map((item: any) => {
        return {
          Name: item?.name,
          Dealers: item?.dealers?.toString(),
          Fabricator: item?.fabricator?.toString(),
          Customer: item?.customer?.toString(),
          Engineers: item?.engineers?.toString(),
          Masons: item?.masons?.toString(),
        };
      });

      if (dataFilter?.length > 0) {
        downloadExcel(dataFilter, "Overall Enrollment");
      }
    }
    if (activeTab === "Revenue") {
      const dataFilter = revenueChartData?.map((item: any) => {
        return {
          "Salesperson Name": item?.SlpName,
          "Achieved Amt(Rs)": item?.["Achieved Amt(Rs)"]
        };
      });

      if (dataFilter?.length > 0) {
        downloadExcel(dataFilter, "Overall Revenue");
      }
    }
    if (activeTab === "Sale") {
      const dataFilter = revenueChartData?.map((item: any) => {
        return {
          "Salesperson Name": item?.SlpName,
          "Achieved Qty (MT)": item?.["Achieved Qty (MT)"]
        };
      });

      if (dataFilter?.length > 0) {
        downloadExcel(dataFilter, "Overall Sale");
      }
    }
    if (activeTab === "ProjectSale") {
      const dataFilter = revenueChartData?.map((item: any) => {
        return {
          "Project Name": item?.SlpName,
          "Achieved Qty (MT)": item?.["Achieved Qty (MT)"]
        };
      });

      if (dataFilter?.length > 0) {
        downloadExcel(dataFilter, "Overall Project Sale in Quantity");
      }
    }
    if (activeTab === "ProjectRevenue") {
      const dataFilter = revenueChartData?.map((item: any) => {
        return {
          "Project Name": item?.SlpName,
          "Achieved Amt(Rs)": item?.["Achieved Amt(Rs)"]
        };
      });

      if (dataFilter?.length > 0) {
        downloadExcel(dataFilter, "Overall Project Revenue");
      }
    }
  };

  const handleSelect = (ranges: any) => {
    setSelectionRange(ranges.selection)
  }

  const handleApply = () => {
    if (selectionRange) {
      setEnrollment({ ...enrollment, ['period']: [selectionRange?.startDate, selectionRange?.endDate] })
      setDateView(false);
      setSelectionRange({
        startDate: new Date(),
        endDate: new Date(),
        key: 'selection',
      })
    }
  }

  const handleDateButtonClick = () => {
    setDateView(!dateView);
  };


  return (
    <div className="">
      <header className={`${(activeTab === "Distance" || activeTab === "Enrollment") ? "mb-5" : ""} flex justify-between items-center px-6 flex-wrap`}>
        <div className="flex justify-between mb-2 text-gray-500 border-b border-neutral-400 w-full">
          <div className="flex gap-4">
            <h3 onClick={() => handleTabChange('Enrollment')} className={`font-semibold cursor-pointer pb-2 ${activeTab === 'Enrollment' ? 'text-black border-b border-blue-600' : 'hover:text-gray-600 hover:border-gray-300 text-neutral-500 border-transparent'}`}>Overall Enrollment</h3>
            <h3 onClick={() => handleTabChange('Distance')} className={`font-semibold cursor-pointer pb-2 ${activeTab === 'Distance' ? 'text-black border-b border-blue-600' : 'hover:text-gray-600 hover:border-gray-300 text-neutral-500 border-transparent'}`}>Overall Distance</h3>
            <h3 onClick={() => handleTabChange('Revenue')} className={`font-semibold cursor-pointer pb-2 ${activeTab === 'Revenue' ? 'text-black border-b border-blue-600' : 'hover:text-gray-600 hover:border-gray-300 text-neutral-500 border-transparent'}`}>Overall Revenue</h3>
            <h3 onClick={() => handleTabChange('Sale')} className={`font-semibold cursor-pointer pb-2 ${activeTab === 'Sale' ? 'text-black border-b border-blue-600' : 'hover:text-gray-600 hover:border-gray-300 text-neutral-500 border-transparent'}`}>Overall Sale in Quantity</h3>
            <h3 onClick={() => handleTabChange('ProjectRevenue')} className={`font-semibold cursor-pointer pb-2 ${activeTab === 'ProjectRevenue' ? 'text-black border-b border-blue-600' : 'hover:text-gray-600 hover:border-gray-300 text-neutral-500 border-transparent'}`}>Overall Project Revenue</h3>
            <h3 onClick={() => handleTabChange('ProjectSale')} className={`font-semibold cursor-pointer pb-2 ${activeTab === 'ProjectSale' ? 'text-black border-b border-blue-600' : 'hover:text-gray-600 hover:border-gray-300 text-neutral-500 border-transparent'}`}>Overall Project Sale in Quantity</h3>
          </div>
          {(activeTab === "ProjectSale" || activeTab === "ProjectRevenue" || activeTab === "Distance" || activeTab === "Enrollment" || activeTab === "Revenue" || activeTab === "Sale") && <button
            type="button"
            disabled={
              activeTab === "Sale"
                ? !(revenueChartData?.length > 0)
                : activeTab === "ProjectSale"
                  ? !(revenueChartData?.length > 0)
                  : activeTab === "ProjectRevenue"
                    ? !(revenueChartData?.length > 0)
                    : activeTab === "Revenue"
                      ? !(revenueChartData?.length > 0)
                      : activeTab === "Enrollment"
                        ? !(filterData(data, isChecked)?.length > 0)
                        : activeTab === "Distance"
                          ? !(distanceData?.length > 0)
                          : true
            }
            onClick={() => handelOnDownload()}
            className="inline-flex gap-1.5 items-center pr-5 text-sm font-normal text-[#181818] bg-transparent"
          >
            <Image src={Download} className="h-4" alt="download icon" />
            Download
          </button>}
        </div>
        <div className="flex gap-5 items-center flex-wrap w-full justify-end">
          {activeTab === "Enrollment" && <div className="flex gap-5 items-center flex-wrap">
            <ToggleSwitch
              lable="Dealers"
              isChecked={isChecked?.dealers}
              handleToggle={handleToggle}
              color="sky"
            />
            <ToggleSwitch
              lable="Fabricator"
              isChecked={isChecked?.fabricator}
              handleToggle={handleToggle}
            />
            <ToggleSwitch
              lable="Customer"
              isChecked={isChecked?.customer}
              handleToggle={handleToggle}
              color="red"
            />
            <ToggleSwitch
              lable="Engineers"
              isChecked={isChecked?.engineers}
              handleToggle={handleToggle}
              color="green"
            />
            <ToggleSwitch
              lable="Masons"
              isChecked={isChecked?.masons}
              handleToggle={handleToggle}
              color="blue"
            />
          </div>}
          {(activeTab === "Distance" || activeTab === "Enrollment") && (<div className="relative self-center">
            {dateView && (
              <div
                ref={calenderbtn}
                className="mt-2 z-50 right-0 top-6 absolute bg-white shadow-md border rounded"
              >
                <DateRangePicker
                  ranges={[selectionRange]}
                  onChange={handleSelect}
                />
                <div className="flex justify-end mb-2 mx-2">
                  <div className="w-20">
                    <SingleBtn name="Apply" color="sky" onClick={handleApply} />
                  </div>
                </div>
              </div>
            )}
            <div className="w-16 h-fit">
              <SingleBtn name="Date" color="sky" onClick={handleDateButtonClick} />
            </div>
          </div>)}
          {(activeTab === "Distance" || activeTab === "Enrollment") && <select
            className="border outline-none px-2 py-1 rounded-md h-9 text-xs"
            name="teamName"
            onChange={(e) => handelOnFilter(e)}
          >
            <option value="">All</option>
            <option value="NSPL,NSE">NS</option>
            <option value="MSPL,MSE">MS</option>
            <option value="NSE">NSE</option>
          </select>}
          {(activeTab === "Distance" || activeTab === "Enrollment") && <select
            className="border outline-none px-2 py-1 rounded-md h-9 text-xs"
            name="period"
            value={enrollment?.period}
            onChange={(e) => handelOnFilter(e)}
          >
            <option value="">Date</option>
            <option value="today">Today</option>
            <option value="week">Week</option>
            <option value="month">Month</option>
            <option value="year">Year</option>
          </select>}
          {!isManager() && activeTab === "Enrollment" && <select
            className="border outline-none px-2 py-1 rounded-md h-9 text-xs"
            name="managerId"
            onChange={(e) => handelOnFilter(e)}
          >
            <option value="">Select</option>
            {managerData?.users?.map((item: { id: string | number | readonly string[] | undefined; username: string | number | boolean | React.ReactElement<any, string | React.JSXElementConstructor<any>> | Iterable<React.ReactNode> | React.ReactPortal | Promise<React.AwaitedReactNode> | null | undefined; name: string | number | boolean | React.ReactElement<any, string | React.JSXElementConstructor<any>> | Iterable<React.ReactNode> | React.ReactPortal | Promise<React.AwaitedReactNode> | null | undefined; }) => {
              return <option value={item?.id}>{`${item?.username + " (" + item?.name + ")"}`}</option>
            })}
          </select>}
          {(activeTab === "Distance" || activeTab === "Enrollment") && <select
            className="border outline-none px-2 py-1 rounded-md h-9 text-xs"
            name="userId"
            onChange={(e) => handelOnFilter(e)}
          >
            <option value="">Select</option>
            {allUser?.users?.filter((i: any) => (isManager() ? i?.role === "salesperson" && i?.managerId === isManager() : i?.role !== "admin"))?.map((item: { id: string | number | readonly string[] | undefined; username: string | number | boolean | React.ReactElement<any, string | React.JSXElementConstructor<any>> | Iterable<React.ReactNode> | React.ReactPortal | Promise<React.AwaitedReactNode> | null | undefined; name: string | number | boolean | React.ReactElement<any, string | React.JSXElementConstructor<any>> | Iterable<React.ReactNode> | React.ReactPortal | Promise<React.AwaitedReactNode> | null | undefined; }) => {
              return <option value={item?.id}>{`${item?.username + " (" + item?.name + ")"}`}</option>
            })}
          </select>}
        </div>
      </header>
      {/* {activeTab === "Enrollment" ? <BarChat data={filterData(data, isChecked)} /> : <DistanceChat data={distanceData} enrollment={typeof enrollment?.period === "object" ? enrollment?.period?.[0] : new Date()} />} */}
      {
        activeTab === "Enrollment" ? (
          <BarChat data={filterData(data, isChecked)} />
        ) : activeTab === "Distance" ? (
          <DistanceChat
            data={distanceData}
            enrollment={
              typeof enrollment?.period === "object"
                ? enrollment?.period?.[0]
                : new Date()
            }
          />
        ) : activeTab === "Revenue" || activeTab === "ProjectRevenue" ? (
          <RevenueChat activeTab={activeTab} setRevenueChartData={setRevenueChartData} />
        ) : activeTab === "Sale" || activeTab === "ProjectSale" ? (
          <SaleChat activeTab={activeTab} setRevenueChartData={setRevenueChartData} />
        ) : null
      }

    </div>
  );
};

export default OverallEnrollment;

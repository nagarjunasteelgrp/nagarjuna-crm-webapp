"use client";
import React, { useEffect, useMemo, useRef, useState } from "react";
import ReportPage from "./ReportPage";
import NewEnrollment from "./NewEnrollment";
import Employees from "./Employees";
import Communication from "./Communication";
import OverallEnrollment from "./OverallEnrollment";
import { useAppDispatch } from "@/lib/store";
import {
  getAttendanceCount,
  getCommunication,
  getFollowUps,
  getMessage,
  getMyEmployees,
  getNewEnrollment,
  getOverAllEnrollment,
  getReport,
  getTasks,
  getUsers,
} from "@/lib/features/dashboard/dashboardSlice";
import { getManagerData, roleWiseGetUser } from "@/lib/features/auth/authSlice";
import { getUserID } from "../../assets/utils/auth.util";
import moment from "moment";
import Tasks from "./Tasks";
import Message from "./Message";
import User from "./user";
import CreateUser from "./CreateUser";
import UpdateUser from "./UpdateUser";
import FollowUps from './FollowUps';
import { DateRangePicker } from "react-date-range";
import SingleBtn from "../component/SingleBtn";
import Download from "../../assets/download.svg";
import { downloadExcel, useOnClickOutsideMultiple } from "@/api/CommonData";
import Image from "next/image";
import CreateFollowUps from "./CreateFollowUps";
import TotalSalesChart from "../component/TotalSalesChart";
import RevenueDistributionChart from "../component/RevenueDistributionChart";
import SalespersonsTargetVsAchieved from "../component/SalespersonsTargetVsAchieved";
import TargetVsAchievedPercentage from "../component/TargetVsAchievedPercentage";
import TopPerformers from "../component/TopPerformers";
import ClusterTotal from "../component/ClusterTotal";
interface FollowUpsDetail {
  status: string;
  period: any;
}

const Page = () => {
  const [tableStatus, setTableStatus] = useState<string>("emp");
  const [status, setStatus] = useState<string>("week");
  const [followUpsDetail, setFollowUpsDetail] = useState<FollowUpsDetail>({
    status: "",
    period: "today",
  });
  const [selectionRange, setSelectionRange] = useState<any>({
    startDate: new Date(),
    endDate: new Date(),
    key: 'selection',
  });
  const calenderbtn = useRef<HTMLDivElement>(null);
  const [dateView, setDateView] = useState<boolean>(false);
  const [createUser, setCreateUser] = useState(false);
  const [createFollowUps, setCreateFollowUps] = useState(false);
  const [updateUser, setUpdateUser] = useState(false);
  const [selectedUser, setSelectedUser] = useState<any>(null);
  const [selectedCell, setSelectedCell] = useState<any>([]);
  const [activeTab, setActiveTab] = useState<string>('RevenueTrend');
  const dispatch = useAppDispatch();

  const handleClickOutside = (event: MouseEvent | TouchEvent) => {
    setDateView(false);
  };

  useOnClickOutsideMultiple(
    [calenderbtn],
    handleClickOutside
  );

  useEffect(() => {
    dispatch(roleWiseGetUser("salesperson"));
    dispatch(getCommunication());
    dispatch(getAttendanceCount());
    dispatch(getTasks());
    dispatch(getMessage());
    dispatch(getManagerData());
    dispatch(getUsers());

    const fromDate = moment(new Date()).subtract(0, "day").format("YYYY-MM-DD");
    const toDate = moment(new Date()).add(0, "days").format("YYYY-MM-DD");
    const data = { id: getUserID(), period: "today", fromDate, toDate };
    dispatch(getReport(data));
    dispatch(getNewEnrollment("week"));
    dispatch(getOverAllEnrollment({ period: "week" }));
    handelOnEmployee("week");
  }, [dispatch]);

  const handelOnEmployee = (data?: any) => {
    setStatus(data);
    dispatch(getMyEmployees(data));
  };

  const handelOnFollowups = (e: { target: { name: any; value: any; } }) => {
    const { name, value } = e.target;
    setFollowUpsDetail({ ...followUpsDetail, [name]: value })
  }

  const handleSelect = (ranges: any) => {
    setSelectionRange(ranges.selection)
  }

  const handleDateButtonClick = () => {
    setDateView(!dateView);
  };

  const handleApply = () => {
    if (selectionRange) {
      setFollowUpsDetail({ ...followUpsDetail, period: [selectionRange?.startDate, selectionRange?.endDate] })
      setDateView(false);
      setSelectionRange({
        startDate: new Date(),
        endDate: new Date(),
        key: 'selection',
      })
    }
  }

  const handleCreateUser = () => {
    setCreateUser(true);
  };
  const handleCreateFollowUps = () => {
    setCreateFollowUps(true);
  };

  const handleRowClick = (user: any) => {
    setSelectedUser(user);
    setUpdateUser(true);
  };

  useEffect(() => {
    const data = {
      status: followUpsDetail?.status,
      period: followUpsDetail?.period,
      // start: followUpsDetail?.startDate,
      // end: followUpsDetail?.endDate
    }
    dispatch(getFollowUps(data))
  }, [followUpsDetail])


  const handelOnDownload = () => {
    const dataFilter = selectedCell?.map((item: any) => {
      return {
        "Dealer Name": item?.dealerName,
        "Salesperson Name": item?.userName,
        "Created Date": moment.utc(item?.createdAt).format("DD/MM/YYYY"),
        "Follow-Up Date": moment.utc(item?.followUpDate).format("DD/MM/YYYY"),
        Status: item?.status,
        Notes: item?.notes,
      };
    });

    if (dataFilter?.length > 0) {
      downloadExcel(dataFilter, "Follow Ups");
    }
  };

  const handleRevenueChange = (tabName: string) => {
    setActiveTab(tabName);
  };

  return (
    <div className="lg:w-full">
      <div className="mx-5 my-2.5 py-2.5 shadow-lg border-2 bg-[#FFF] rounded-lg">
        <section className="flex justify-between flex-wrap md:flex-nowrap w-full px-6 py-10 gap-10">
          <ReportPage />
          <NewEnrollment />
        </section>
        <div className="flex justify-between mb-2 text-gray-500 border-b border-neutral-400 w-[96%] mx-5">
          <div className="flex gap-4">
            <h3 onClick={() => handleRevenueChange('RevenueTrend')} className={`font-semibold cursor-pointer pb-2 ${activeTab === 'RevenueTrend' ? 'text-black border-b border-blue-600' : 'hover:text-gray-600 hover:border-gray-300 text-neutral-500 border-transparent'}`}>Sales Revenue Trend</h3>
            <h3 onClick={() => handleRevenueChange('RevenueDistribution')} className={`font-semibold cursor-pointer pb-2 ${activeTab === 'RevenueDistribution' ? 'text-black border-b border-blue-600' : 'hover:text-gray-600 hover:border-gray-300 text-neutral-500 border-transparent'}`}> Sales Quantity Trend</h3>
            {/* <h3 onClick={() => handleRevenueChange('Revenue')} className={`font-semibold cursor-pointer pb-2 ${activeTab === 'Revenue' ? 'text-black border-b border-blue-600' : 'hover:text-gray-600 hover:border-gray-300 text-neutral-500 border-transparent'}`}>Overall Revenue</h3> */}
          </div>
        </div>
        <div className="flex flex-col lg:flex-row gap-4 mx-5 my-4">
          <div className="w-full xl:w-[68%]">
            <TotalSalesChart activeTab={activeTab} />
          </div>
          <div className="w-full xl:w-[32%]">
            <RevenueDistributionChart activeTab={activeTab} />
          </div>
        </div>


        <section className="mt-8">
          <OverallEnrollment />
        </section>
        <SalespersonsTargetVsAchieved />
        <TargetVsAchievedPercentage />
        <TopPerformers />
        <ClusterTotal />



        <section className="px-6">
          <div className="flex justify-between">
            <div className="flex gap-5">
              <h4
                className={`${tableStatus === "emp"
                  ? "font-semibold"
                  : "text-gray-500 hover:font-medium"
                  } cursor-pointer`}
                onClick={() => setTableStatus("emp")}
              >
                My Employees
              </h4>
              <h4
                className={`${tableStatus === "tasks"
                  ? "font-semibold"
                  : "text-gray-500 hover:font-medium"
                  } cursor-pointer`}
                onClick={() => setTableStatus("tasks")}
              >
                Tasks
              </h4>
              <h4
                className={`${tableStatus === "communication"
                  ? "font-semibold"
                  : "text-gray-500 hover:font-medium"
                  } cursor-pointer`}
                onClick={() => setTableStatus("communication")}
              >
                Communication
              </h4>
              <h4
                className={`${tableStatus === "message"
                  ? "font-semibold"
                  : "text-gray-500 hover:font-medium"
                  } cursor-pointer`}
                onClick={() => setTableStatus("message")}
              >
                Message
              </h4>
              <h4
                className={`${tableStatus === "followUps"
                  ? "font-semibold"
                  : "text-gray-500 hover:font-medium"
                  } cursor-pointer`}
                onClick={() => setTableStatus("followUps")}
              >
                Follow Ups
              </h4>
              <h4
                className={`${tableStatus === "user"
                  ? "font-semibold"
                  : "text-gray-500 hover:font-medium"
                  } cursor-pointer`}
                onClick={() => setTableStatus("user")}
              >
                Users
              </h4>
            </div>
            {tableStatus === "emp" && (
              <div>
                <select
                  value={status}
                  onChange={(e) => handelOnEmployee(e.target.value)}
                  className="border outline-none px-2 py-1 rounded-md h-9 text-xs"
                >
                  <option value="week">Week</option>
                  <option value="month">Month</option>
                  <option value="year">Year</option>
                </select>
              </div>
            )}

            {tableStatus === "user" && (
              <button
                className="btn text-sm text-white bg-green-500 px-2 py-1  rounded-md"
                onClick={handleCreateUser}
              >
                Create User
              </button>
            )}

            {tableStatus === "followUps" && (
              <div className="flex gap-4">
                <div className="relative self-center">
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
                </div>

                <select
                  value={followUpsDetail?.period}
                  name="period"
                  onChange={(e: any) => handelOnFollowups(e)}
                  className="border outline-none px-2 py-1 rounded-md h-9 text-xs"
                >
                  <option value="">Select Date</option>
                  <option value="today">Today</option>
                  <option value="week">Week</option>
                  <option value="month">Month</option>
                </select>
                <select
                  value={followUpsDetail?.status}
                  name="status"
                  onChange={(e: any) => handelOnFollowups(e)}
                  className="border outline-none px-2 py-1 rounded-md h-9 text-xs"
                >
                  <option value="all">Select</option>
                  <option value="pending">Pending</option>
                  <option value="done">Done</option>
                </select>

                <button
                  type="button"
                  disabled={selectedCell?.length > 0 ? false : true}
                  onClick={() => handelOnDownload()}
                  className="inline-flex gap-1.5 items-center py-2 text-sm font-normal text-[#181818] bg-transparent "
                >
                  <Image src={Download} className="h-4" alt="download icon" />
                  Download
                </button>

                <button
                  className="btn text-sm text-white bg-green-500 px-2 py-1  rounded-md"
                  onClick={handleCreateFollowUps}
                >
                  Create FollowUps
                </button>
              </div>
            )}
          </div>
          <div className="mt-5">
            {tableStatus === "emp" ? (
              <Employees />
            ) : tableStatus === "tasks" ? (
              <Tasks />
            ) : tableStatus === "message" ? (
              <Message />
            ) : tableStatus === "communication" ? (
              <Communication />
            ) : tableStatus === "followUps" ?
              <FollowUps setSelectedCell={setSelectedCell} />
              : (
                <User onRowClick={handleRowClick} />
              )}
          </div>
        </section>
      </div>
      {createUser && <CreateUser onClose={() => setCreateUser(false)} />}
      {createFollowUps && <CreateFollowUps onClose={() => setCreateFollowUps(false)} />}
      {updateUser && selectedUser && (
        <UpdateUser user={selectedUser} onClose={() => setUpdateUser(false)} />
      )}
    </div>
  );
};

export default Page;
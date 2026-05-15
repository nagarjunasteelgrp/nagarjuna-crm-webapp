import { formatIndianCurrency, useOnClickOutsideMultiple } from "@/api/CommonData";
import { getUserID } from "@/assets/utils/auth.util";
import { getReport } from "@/lib/features/dashboard/dashboardSlice";
import { getSalesRevenueReport } from "@/lib/features/masterDash/masterDashSlice";
import { useAppDispatch, useAppSelector } from "@/lib/store";
import moment from "moment";
import Image from "next/image";
import React, { useEffect, useRef, useState } from "react";
import { DateRangePicker } from "react-date-range";
import SingleBtn from "../component/SingleBtn";
import Down_Icon from "../../assets/downarrow.svg";
import Loader from "../component/Loader";

const ReportPage = () => {
  const dispatch = useAppDispatch();
  const { reportData, isLoader } = useAppSelector((state) => state?.dashboard);
  const { salesRevenueReport } = useAppSelector((state) => state?.masterDash)
  const currentYear = new Date().getFullYear();
  const years = Array.from({ length: 10 }, (_, i) => currentYear - i);
  const MONTHS = [
    "Jan", "Feb", "Mar", "Apr", "May", "Jun",
    "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"
  ];
  const [selectedMonth, setSelectedMonth] = useState("");
  const [selectedYear, setSelectedYear] = useState(currentYear);
  const [filter, setFilter] = useState<boolean>(false);
  const [date, setDate] = useState<string | number | undefined>("today");
  const [dateView, setDateView] = useState<boolean>(false);
  const [selectionRange, setSelectionRange] = useState<any>({
    startDate: new Date(),
    endDate: new Date(),
    key: 'selection',
  });
  const filterbtn = useRef<HTMLDivElement>(null);
  const calenderbtn = useRef<HTMLDivElement>(null);

  const handleClickOutside = (event: MouseEvent | TouchEvent) => {
    setFilter(false);
    setDateView(false);
  };

  useOnClickOutsideMultiple(
    [filterbtn, calenderbtn],
    handleClickOutside
  );


  useEffect(() => {
    if (selectedYear) {
      dispatch(getSalesRevenueReport({ year: selectedYear?.toString()?.slice(2) }))
    }
  }, [selectedYear])

  const handelOnFilter = (value: string) => {
    type DurationUnit = "day" | "week" | "months" | "year";
    const isValidDurationUnit = (value: string): value is DurationUnit => {
      return ["day", "week", "months", "year"].includes(value);
    };

    let daat: DurationUnit = "day"; // Default value

    setDate(value);
    setFilter(false);
    // if (date?.length < 3) {
    //   setDateView(false);
    // }
    if (isValidDurationUnit(value)) {
      daat = value;
    }

    let fromDate: string = moment(new Date())
      .subtract(1, daat)
      .format("YYYY-MM-DD");
    let toDate = moment(new Date()).format("YYYY-MM-DD");

    if (value === "day") {
      fromDate = moment(new Date()).format("YYYY-MM-DD");
      toDate = moment(new Date()).format("YYYY-MM-DD");
    }

    if (value === "date") {
      const data = { id: getUserID(), period: value ? value : "today", fromDate: selectionRange?.startDate, toDate: selectionRange?.endDate };
      dispatch(getReport(data));
    } else {
      const data = { id: getUserID(), period: value ? value : "today", fromDate, toDate };
      dispatch(getReport(data));
    }
  };

  const handleSelect = (ranges: any) => {
    setSelectionRange(ranges.selection)
  }

  const handleApply = () => {
    if (selectionRange) {
      handelOnFilter("date")
      setDateView(false);
      setSelectionRange({
        startDate: new Date(),
        endDate: new Date(),
        key: 'selection',
      })
    }
  }

  return (
    <div className="grid gap-12 lg:gap-14 w-full md:w-3/5 shadow-md px-7 pt-7 pb-9 rounded-lg">
      <header className="flex justify-between flex-wrap gap-3">
        <h3 className="font-semibold">Today's Report</h3>
        {/* <select
          onChange={(e) => handelOnFilter(e.target.value)}
          className="border outline-none px-2 py-1 rounded-md h-9 text-xs"
        >
          <option value="today">Today</option>
          <option value="week">Week</option>
          <option value="month">Month</option>
          <option value="year">Year</option>
        </select> */}
        <div ref={filterbtn} className="relative">
          <button
            onClick={() => setFilter(!filter)}
            // disabled={isLoader}
            className="flex items-center gap-2 px-4 h-8 justify-center rounded-md border border-neutral-400 p-1 text-sm font-normal leading-6 "
          >
            {date == 'year'
              ? "Year"
              : date == 'week'
                ? "Week"
                : date == 'month'
                  ? "Month"
                  : date == 'today'
                    ? "Today"
                    : date
                      ? "Date"
                      : "Filter"}{" "} {isLoader ? <Loader /> : ""}
            <Image src={Down_Icon} alt="down arrow" />
          </button>

          {dateView && <div ref={calenderbtn} className="mt-2 z-50 -left-36 absolute bg-white">
            <DateRangePicker
              ranges={[selectionRange]}
              onChange={handleSelect}
            />
            <div className="flex justify-end mb-2 mx-2">
              <div className="w-20">
                <SingleBtn
                  name="Apply"
                  color="sky"
                  onClick={handleApply}
                />
              </div>
            </div>
          </div>}
          {filter && (
            <div className="z-10 absolute right-0 top-9 bg-white divide-y-2 divide-neutral-400 border border-neutral-400 shadow w-24">
              <ul
                className="text-sm text-gray-700"
                aria-labelledby="dropdownMenuIconHorizontalButton"
              >
                <li
                  className={`border-b border-b-neutral-300 cursor-pointer py-2`}
                  onClick={() => {
                    setDateView(!dateView);
                    setFilter(!filter);
                    setDate("date");
                  }}
                >
                  <span className="px-3 capitalize">Date</span>
                </li>
                <li
                  className={`border-b border-b-neutral-300 cursor-pointer py-2`}
                  onClick={() => handelOnFilter("today")}
                >
                  <span className="px-3">Today</span>
                </li>
                <li
                  className={`border-b border-b-neutral-300 cursor-pointer py-2`}
                  onClick={() => handelOnFilter("week")}
                >
                  <span className="px-3">Week</span>
                </li>
                <li
                  className={`border-b border-b-neutral-300 cursor-pointer py-2`}
                  onClick={() => handelOnFilter("month")}
                >
                  <span className="px-3">Month</span>
                </li>
                <li
                  className={`border-b border-b-neutral-300 cursor-pointer py-2`}
                  onClick={() => handelOnFilter("year")}
                >
                  <span className="px-3">Year</span>
                </li>
              </ul>
            </div>
          )}
        </div>
      </header>
      <section className="flex w-full gap-10 flex-wrap">

        <div className="p-5 bg-amber-400 grid gap-1.5 rounded-md h-24 min-w-40">
          <p className="text-sm font-medium text-white">Total Visits</p>
          <h4 className="font-semibold text-base text-white">
            {reportData?.visitsCount ?? 0}
          </h4>
        </div>
        <div className="p-5 bg-red-500 grid gap-1.5 rounded-md h-24 min-w-40">
          <p className="text-sm font-medium text-white">New Enrollments</p>
          <h4 className="font-semibold text-base text-white">
            {reportData?.newEnrollments ?? 0}
          </h4>
        </div>
        <div className="p-5 bg-blue-500 grid gap-1.5 rounded-md h-24 min-w-40">
          <p className="text-sm font-medium text-white">Salespersons</p>
          <h4 className="font-semibold text-base text-white">
            {reportData?.presentCount ?? 0}/{reportData?.salesPersonCount ?? 0}
          </h4>
        </div>
        <div className="p-5 bg-orange-500 grid gap-1.5 rounded-md h-24 min-w-40">
          <p className="text-sm font-medium text-white">Total Distance</p>
          <h4 className="font-semibold text-base text-white">
            {reportData?.totalDistance ? Number.parseFloat(reportData?.totalDistance).toFixed(2) : 0}
          </h4>
        </div>
        <div className="p-5 bg-teal-500 grid gap-1.5 rounded-md h-24 min-w-40">
          <p className="text-sm font-medium text-white">Total Enrolments</p>
          <h4 className="font-semibold text-base text-white">
            {reportData?.totalEnrollments ?? 0}
          </h4>
        </div>

        {/* <div className="p-4 bg-green-100 grid gap-2 rounded-md">
          <div className="flex justify-center items-center bg-green-500 p-2.5 h-10 w-10 rounded-full">
            <IoIosPricetag className="text-white" />
          </div>
          <h4 className="font-semibold">40</h4>
          <p className="text-sm">Assigned Tasks</p>
        </div>
        <div className="p-4 bg-purple-100 grid gap-2 rounded-md">
          <div className="flex justify-center items-center bg-purple-400 p-2.5 h-10 w-10 rounded-full">
            <BsFillPersonPlusFill className="text-white" />
          </div>
          <h4 className="font-semibold">40</h4>
          <p className="text-sm">Assigned Tasks</p>
        </div> */}
      </section>
      <section>
        <div className="flex justify-end gap-2">
          <select
            className="border outline-none px-2 py-1 rounded-md h-9 text-xs cursor-pointer"
            value={selectedMonth}
            onChange={(e) => setSelectedMonth(e.target.value)}
          >
            <option value={""}>
              Select Month
            </option>
            {MONTHS?.map((month) => (
              <option key={month} value={month}>
                {month}
              </option>
            ))}
          </select>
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
        </div>

        <div className="p-5 bg-[#459D55] grid gap-1 rounded-md h-24 min-w-40 max-w-44">
          <p className="text-sm font-medium text-white">Total Revenue <br /> (FYI {selectedYear} - {selectedYear + 1})</p>
          <h4 className="font-semibold text-base text-white">
            {formatIndianCurrency(selectedMonth ? salesRevenueReport?.achievedAmountSummary?.[selectedMonth] : salesRevenueReport?.totalAchieved)}
          </h4>
        </div>
      </section>
    </div>
  );
};

export default ReportPage;

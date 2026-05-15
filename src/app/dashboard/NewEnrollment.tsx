import React from "react";
import LineChart from "../component/LineChart";
import { useAppDispatch } from "@/lib/store";
import { getNewEnrollment } from "@/lib/features/dashboard/dashboardSlice";

const NewEnrollment = () => {
  const dispatch = useAppDispatch();

  const handelOnFilter = (value: string) => {
    dispatch(getNewEnrollment(value));
  };

  return (
    <div className="w-full md:w-2/5 shadow-md px-7 pt-7 rounded-lg">
      <header className="flex justify-between">
        <h3 className="font-semibold">New Enrollment</h3>
        <select
          onChange={(e) => handelOnFilter(e.target.value)}
          className="border outline-none px-2 py-1 rounded-md h-9 text-xs"
        >
          <option value="week">Week</option>
          <option value="month">Month</option>
          <option value="year">Year</option>
        </select>
      </header>
      <div className="flex justify-center mt-2">
        <LineChart />
      </div>
    </div>
  );
};

export default NewEnrollment;

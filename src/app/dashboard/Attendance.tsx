import React from "react";
import PieChart from "../component/PieChart";

const Attandance = () => {
  return (
    <div className="w-full md:w-1/2 shadow-md px-7 pt-7 rounded-lg">
      <header className="flex justify-between">
        <h3 className="font-semibold">Attandance</h3>
      </header>
      <div className="flex justify-center mt-2 lg:-mt-12">
        <PieChart />
      </div>
    </div>
  );
};

export default Attandance;

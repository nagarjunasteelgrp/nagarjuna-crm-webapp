"use client";

import React, { useRef } from "react";
import { AgGridReact } from "ag-grid-react";
import { ColDef } from "ag-grid-community";
import "ag-grid-community/styles/ag-grid.css";
import "ag-grid-community/styles/ag-theme-alpine.css";
import { SalesPerformance } from "../component/SalespersonType";

const SalespersonCard = ({ data }: { data: SalesPerformance[] }) => {
  const gridRef = useRef<any>(null);

  const columnDefs: ColDef[] = [
    { field: "rank", headerName: "Rank", width: 100 },
    { field: "employeeCode", headerName: "Employee Code", width: 150 },
    { field: "salespersonName", headerName: "Salesperson Name", width: 200 },
    { field: "managerName", headerName: "Manager Name", width: 170 },
    { field: "targetQuantity", headerName: "Target Quantity", width: 300 },
    {
      field: "collectionTarget",
      headerName: "Collection Target (₹)",
      valueFormatter: (params) => params.value.toLocaleString(),
      width: 300,
    },
    {
      field: "achievedAmount",
      headerName: "Achieved Amount (₹)",
      valueFormatter: (params) => params.value.toLocaleString(),
      width: 300,
    },
    {
      field: "balanceAmount",
      headerName: "Balance Amount (₹)",
      valueFormatter: (params) => params.value.toLocaleString(),
      width: 300,
    },
  ];

  const defaultColDef: ColDef = {
    sortable: true,
    resizable: true,
    filter: true,
    cellStyle: {
      fontSize: "14px",
      fontFamily: "Inter",
    },
  };

  return (
    <>
      {data?.length > 0 ? (
        <div className="ag-theme-alpine w-full h-[70vh]">
          <AgGridReact
            ref={gridRef}
            rowData={data}
            columnDefs={columnDefs}
            defaultColDef={defaultColDef}
            pagination={true}
            paginationAutoPageSize={true}
            suppressRowClickSelection={true}
            domLayout="autoHeight"
          />
        </div>
      ) : (
        <div className="flex justify-center h-[70vh] w-full items-center text-gray-600">
          Contact data not found
        </div>
      )}
    </>
  );
};

export default SalespersonCard;

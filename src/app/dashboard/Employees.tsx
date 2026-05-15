import React from "react";
import Table from "../component/Table";
import { ColDef } from "ag-grid-community";
import { useAppSelector } from "@/lib/store";

const Employees = () => {
  const initialColumnDefs: ColDef[] = [
    {
      field: "empId",
      headerName: "Id",
      minWidth: 150,
      maxWidth: 200,
      checkboxSelection: true,
      headerCheckboxSelection: true,
      // cellRenderer: (params: { data: any }) => {
      //   const data = params.data;
      //   return (
      //     <a
      //       href={`${
      //         process.env.NEXT_PUBLIC_API_BASE_URL +
      //         "calls/download?fileName=" +
      //         data?.filename
      //       }`}
      //       target="_self"
      //       className="flex items-center gap-2 text-sky-600 cursor-pointer "
      //     >
      //       {data?.filename ? data?.filename : "-"}
      //     </a>
      //   );
      // },
    },
    {
      field: "name",
      headerName: "Name",
      minWidth: 210,
      maxWidth: 300,
      //   cellRenderer: (params: { data: any }) => {
      //     const data = params.data;
      //     return (
      //       <div className="flex items-center gap-2 capitalize ">
      //         {data?.createdAt
      //           ? moment(data?.createdAt).format("DD/MM/YYYY, h:mm A")
      //           : "-"}
      //       </div>
      //     );
      //   },
    },
    {
      field: "taskCount",
      headerName: "Tasks Count",
      minWidth: 150,
      maxWidth: 250,
    },
    {
      field: "contactCount",
      headerName: "Contact Count",
      minWidth: 150,
      maxWidth: 280,
    },
    // {
    //   field: "totalEnrollment",
    //   headerName: "Total Enrollment",
    //   minWidth: 150,
    //   maxWidth: 280,
    // },
    {
      field: "presentDays",
      headerName: "Present Days",
      minWidth: 150,
      maxWidth: 280,
    },
    {
      field: "absentDays",
      headerName: "Absent Days",
      minWidth: 150,
      maxWidth: 280,
    },
  ];

  const { myEmployees } = useAppSelector((state) => state?.dashboard);

  return (
    <div>
      <Table initialColumnDefs={initialColumnDefs} datas={myEmployees} />
    </div>
  );
};

export default Employees;

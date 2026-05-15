"use client";

import { useRef } from "react";
import { AgGridReact } from "ag-grid-react";
import { ColDef } from "ag-grid-community";
import "ag-grid-community/styles/ag-grid.css";
import "ag-grid-community/styles/ag-theme-alpine.css";
import { useAppSelector } from "@/lib/store";
import moment from "moment";

const RecentMessages = () => {
  const gridRef = useRef<any>(null);
  const { wpMessageData } = useAppSelector((state: any) => state?.whatsapp);

  const columnDefs: ColDef[] = [
    {
      field: "msgId", headerName: "Message ID", minWidth: 600,
      maxWidth: 800,
    },
    {
      field: "msgStatus", headerName: "Status", minWidth: 200,
      maxWidth: 300,
    },
    {
      field: "createdAt", headerName: "Sent Time", minWidth: 220,
      maxWidth: 300,
         cellRenderer: (params: { data: any }) => {
          const data = params.data;
          return (
            <div className="flex items-center gap-2 capitalize ">
              {data?.createdAt
                ? moment(data?.createdAt).format("DD/MM/YYYY, h:mm A")
                : "-"}
            </div>
          );
        },
    },
  ];

  const defaultColDef: ColDef = {
    // sortable: true,
    // resizable: true,
    // filter: true,
    cellStyle: {
      fontSize: "14px",
      fontFamily: "Inter",
    },
  };



  return (
    <div
      className="bg-white rounded-lg p-6 shadow-sm"
      style={{
        backgroundColor: "#FFFFFF",
        borderRadius: "12px",
        boxShadow: "-1px 0px 10px rgba(0, 0, 0, 0.1), 1px 1px 10px rgba(0, 0, 0, 0.1)",
      }}
    >
      <h2 className="text-lg font-bold mb-4">Recent Messages</h2>

      {wpMessageData?.messages?.length > 0 ? (
        <div className="ag-theme-alpine w-full h-[370px]">
          <AgGridReact
            ref={gridRef}
            rowData={wpMessageData?.messages}
            columnDefs={columnDefs}
            defaultColDef={defaultColDef}
            pagination={true}
            paginationPageSize={6}
            // paginationAutoPageSize={true}
            // suppressRowClickSelection={true}
            // domLayout="autoHeight"
          />
        </div>
      ) : (
        <div className="flex justify-center items-center text-gray-600 h-32">
          No Messages Found
        </div>
      )}
    </div>
  );
};

export default RecentMessages;

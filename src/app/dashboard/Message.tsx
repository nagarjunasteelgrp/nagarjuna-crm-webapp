import React from "react";
import Table from "../component/Table";
import { ColDef } from "ag-grid-community";
import { useAppSelector } from "@/lib/store";
import moment from "moment";

const Message = () => {
  const initialColumnDefs: ColDef[] = [
    {
      field: "user",
      headerName: "Recipient",
      minWidth: 150,
      maxWidth: 200,
      cellRenderer: (params: { data: any }) => {
        const data = params.data;
        return (
          <div className="flex items-center gap-2 capitalize ">
            {data?.user?.username ? data?.user?.username : "-"}
          </div>
        );
      },
    },
    {
      field: "date",
      headerName: "Date",
      minWidth: 210,
      maxWidth: 300,
      cellRenderer: (params: { data: any }) => {
        const data = params.data;
        return (
          <div className="flex items-center gap-2 capitalize ">
            {data?.createdAt
              ? moment(data?.createdAt).format("DD/MM/YYYY hh:mm A")
              : "-"}
          </div>
        );
      },
    },
    {
      field: "message",
      headerName: "Message",
      minWidth: 900,
      maxWidth: 1600,
    },
  ];
  const { messageData } = useAppSelector((state) => state?.dashboard);

  return (
    <div>
      <Table
        initialColumnDefs={initialColumnDefs}
        datas={messageData?.messages}
        noDataFoundMsg="Message data not found"
      />
    </div>
  );
};

export default Message;

import React, { useState } from "react";
import Table from "../component/Table";
import { ColDef } from "ag-grid-community";
import { TfiPencil } from "react-icons/tfi";
import CreateTask from "./CreateTask";
import { useAppSelector } from "@/lib/store";
import CreateCommunication from "./CreateCommunication";

const Communication = () => {
  const initialColumnDefs: ColDef[] = [
    {
      field: "titleType",
      headerName: "Title Type",
      minWidth: 150,
      maxWidth: 250,
    },
    {
      field: "users",
      headerName: "Recipient",
      minWidth: 150,
      maxWidth: 350,
      cellRenderer: (params: { data: any }) => {
        const data = params.data;
        return (
          <div className="flex items-center gap-2">
            {data?.users?.length > 0
              ? data?.users
                  ?.map((item: { name: any }) => {
                    return item.name;
                  })
                  ?.join(",")
              : "-"}
          </div>
        );
      },
    },
    {
      field: "description",
      headerName: "Description",
      minWidth: 900,
      maxWidth: 1500,
    },
  ];

  const [taskModel, setTaskModel] = useState<boolean>(false);
  const { communicationData, isLoader } = useAppSelector(
    (state) => state?.dashboard
  );

  const handelOnTask = () => {
    setTaskModel(!taskModel);
  };

  return (
    <div>
      {taskModel && <CreateCommunication handelOnTask={handelOnTask} />}

      <>
        <div className="relative">
          <Table
            initialColumnDefs={initialColumnDefs}
            datas={communicationData?.communications}
            isLoader={isLoader}
          />
          <div
            onClick={() => handelOnTask()}
            className="absolute bottom-16 right-5 bg-white p-4 shadow-xl border rounded-3xl cursor-pointer"
          >
            <TfiPencil className="text-green-700 h-7 w-7" />
          </div>
        </div>
      </>
    </div>
  );
};

export default Communication;

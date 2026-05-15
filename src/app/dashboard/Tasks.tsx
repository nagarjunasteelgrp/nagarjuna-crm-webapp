import React, { useState } from "react";
import Table from "../component/Table";
import { ColDef } from "ag-grid-community";
import { TfiPencil } from "react-icons/tfi";
import CreateTask from "./CreateTask";
import { useAppSelector } from "@/lib/store";
import moment from "moment";

const Tasks = () => {
  const initialColumnDefs: ColDef[] = [
    {
      field: "user",
      headerName: "Recipient",
      minWidth: 180,
      maxWidth: 250,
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
      field: "createdAt",
      headerName: "Created Date",
      minWidth: 170,
      maxWidth: 280,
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
      field: "title",
      headerName: "Task Title",
      minWidth: 180,
      maxWidth: 280,
    },
    {
      field: "description",
      headerName: "Description",
      minWidth: 500,
      maxWidth: 900,
    },
    {
      field: "status",
      headerName: "Task Status",
      minWidth: 150,
      maxWidth: 280,
    },
  ];

  const [taskModel, setTaskModel] = useState<boolean>(false);
  const { taskData, isLoader } = useAppSelector((state) => state?.dashboard);

  const handelOnTask = () => {
    setTaskModel(!taskModel);
  };

  return (
    <div>
      {taskModel && <CreateTask handelOnTask={handelOnTask} />}
      <>
        <div className="relative">
          <Table
            isLoader={isLoader}
            initialColumnDefs={initialColumnDefs}
            noDataFoundMsg="Task data not found"
            datas={taskData?.tasks}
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

export default Tasks;

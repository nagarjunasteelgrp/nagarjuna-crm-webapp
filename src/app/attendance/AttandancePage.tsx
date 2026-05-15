"use client";
import * as React from "react";
import Attendance from "../../assets/attendance.svg";
import { AgGridReact } from "ag-grid-react";
import {
  CellClickedEvent,
  ColDef,
  SelectionChangedEvent,
} from "ag-grid-community";
import { useRef, useState } from "react";
import TableHeader from "../component/TableHeader";
import { AttendanceRowData, HostItem } from "../component/ContactType";
import { useAppDispatch, useAppSelector } from "@/lib/store";
import {
  deleteAttendanceData,
  getAttendanceData,
  getAttendanceIdData,
} from "@/lib/features/attendance/attendanceSlice";
import moment from "moment";
import Loader from "../component/Loader";
import { dataFilter, downloadExcel, filterId } from "@/api/CommonData";
import { toast } from "react-toastify";
import { getUser } from "@/lib/features/auth/authSlice";
import { isManager } from "@/assets/utils/auth.util";

const initialColumnDefs: ColDef[] = [
  {
    field: "id",
    headerName: "Name",
    minWidth: 250,
    maxWidth: 500,
    checkboxSelection: true,
    headerCheckboxSelection: true,
    cellRenderer: (params: { data: any }) => {
      const data = params.data;
      return (
        <div className="flex items-center gap-2">
          {data?.user?.name ? data?.user?.name : "-"}
        </div>
      );
    },
  },
  {
    field: "clockIn",
    headerName: "Check In",
    minWidth: 250,
    maxWidth: 500,
    cellRenderer: (params: { data: any }) => {
      const data = params.data;
      return (
        <div className="flex items-center gap-2">
          {data?.clockIn
            ? moment.utc(data?.clockIn, "DD/MM/YYYY, h:mm:ss a").format("DD/MM/YYYY h:mm a")
            : "-"
          }
        </div>
      );
    },
  },
  {
    field: "clockOut",
    headerName: "Check out",
    minWidth: 250,
    maxWidth: 500,
    cellRenderer: (params: { data: any }) => {
      const data = params.data;
      return (
        <div className="flex items-center gap-2">
          {data?.clockOut
            ? moment.utc(data?.clockOut, "DD/MM/YYYY, h:mm:ss a").format("DD/MM/YYYY h:mm a")
            : "-"
          }
          {/* {data?.clockOut
            ? moment.utc(data?.clockOut).format("DD/MM/YYYY h:mm A")
            : "-"} */}
        </div>
      );
    },
  },
  {
    field: "workingHours",
    headerName: "Working Hours",
    minWidth: 200,
    maxWidth: 500,
    cellRenderer: (params: { data: any }) => {
      const data = params.data;
      return (
        <div className="flex items-center gap-2">
          {data?.workingHours ? data?.workingHours?.toFixed(3) : "-"}
        </div>
      );
    },
  },
];

const AttandancePage = ({
  handelOnSet,
}: {
  handelOnSet: (id: number, data: AttendanceRowData[]) => void;
}) => {
  const dispatch = useAppDispatch();
  const tableRef = useRef<any>(null);
  const [fieldStatus, setFieldStatus] = useState<Boolean>(true);
  const [selectedCell, setSelectedCell] = useState<any>([]);
  const [setDate, setSetDate] = useState<any>({
    startDate: moment(new Date()).format("YYYY-MM-DD"), endDate: moment(new Date())
      .add(1, "days")
      .format("YYYY-MM-DD")
  });
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [columnDefs] = useState<ColDef[]>(initialColumnDefs);
  const [value, setValue] = useState({ lable: "", value: "" });
  const [searchValue, setSearchValue] = useState<string>("");
  const { allUser } = useAppSelector((state) => state?.auth);
  const userData: HostItem[] = allUser?.users?.filter((i: any) => (isManager() ? i?.role === "salesperson" && i?.managerId === isManager() : i?.role !== "admin"))?.map((item: any) => {
    return { lable: item?.id, value: item?.name };
  });

  const { AttendanceData, isLoader } = useAppSelector(
    (state) => state?.attendance
  );

  React.useEffect(() => {
    // dispatch(getAttendanceData());
    handelOnDateFilter(`${new Date()}`)
    dispatch(getUser());
  }, []);

  const defaultColDef = {
    sortable: true,
    flex: 1,
    headerComponentParams: { placeholder: "Enter Member ID" },
    resizable: true,
    suppressMovable: true,
    //cellClass: "uppercase",
    cellStyle: {
      color: "#181818",
      fontSize: "14px",
      fontStyle: "normal",
      fontWeight: "400",
      fontFamily: "Inter",
    },
    headerClass: "whitespace-normal",
    wrapText: true,
    autoHeight: true,
    wrapHeaderText: true,
    autoHeaderHeight: true,
  };

  const handleCellClicked = (param: CellClickedEvent<any, any>) => {
    if (param?.rowIndex !== null && param?.data !== undefined) {
      //  handelOnSet(param?.data?.userId, [param?.data])
    }
  };

  const gridOptions = {
    rowClass: "custom-row-hover",
    // domLayout: 'autoHeight',
  };

  const onGridReady = (params: { api: any }) => {
    tableRef.current = params.api;
  };

  const handleSelectionChanged = (
    e: SelectionChangedEvent<AttendanceRowData>
  ) => {
    const selectedData = e.api.getSelectedRows();
    if (selectedData.length > 0) {
      setFieldStatus(false);
      setSelectedCell(selectedData);
    } else {
      setFieldStatus(true);
      setSelectedCell([]);
    }
  };

  const handelOnDelete = () => {
    setIsLoading(true);
    dispatch(deleteAttendanceData(filterId(selectedCell)))
      .unwrap()
      .then((res: any) => {
        if (res) {
          toast.success(
            res?.data?.message
              ? res?.data?.message
              : "Attendance Delete Successfully"
          );
          handelOnFilter()
          // handelOnDateFilter(`${new Date()}`)
          setFieldStatus(true);
        }
      })
      .catch((err: any) => {
        const error = JSON.parse(err?.message);
        toast.error(error?.message ? error?.message : "Something went wrong");
      })
      .finally(() => {
        setIsLoading(false);
      });
  };

  const DropDownClick = (data: any) => {
    setValue(data);
    // data && dispatch(getAttendanceIdData(data?.lable));
  };


  const handelOnFilter = () => {
    if (setDate || value?.lable) {
      dispatch(
        getAttendanceData(`${setDate ? `startTime=${setDate?.startDate}&endTime=${setDate?.endDate}` : ""}${value?.lable ? `&userId=${value?.lable}` : ""}`)
      )
    }
  }

  React.useMemo(() => {
    handelOnFilter()
  }, [setDate, value])

  const handelOnSearch = (e: {
    target: { value: React.SetStateAction<string> };
  }) => {
    setSearchValue(e?.target.value);
  };

  const filteredActivities = React.useMemo(() => {
    // Memoize the result of dataFilter based on activitiesData and searchValue
    if (AttendanceData?.attendance?.length > 0) {
      if (searchValue) {
        return dataFilter(
          AttendanceData?.attendance.map((item: any) => ({
            ...item,
            name: item?.user?.name,
          })),
          searchValue,
          ["name"]
        );
      } else {
        return AttendanceData?.attendance;
      }
    } else {
      return [];
    }
  }, [AttendanceData, searchValue]);

  const handelOnDownload = () => {
    const dataFilter = selectedCell?.map((item: any) => {
      return {
        Name: item?.user?.name,
        "Check In":
          item?.clockIn && moment.utc(item?.clockIn, "DD/MM/YYYY, h:mm:ss a").format("DD/MM/YYYY h:mm a"),
        "Check out":
          item?.clockOut &&
          moment.utc(item?.clockOut, "DD/MM/YYYY, h:mm:ss a").format("DD/MM/YYYY h:mm a"),
        "Working Hours": item?.workingHours && item?.workingHours?.toFixed(3),
      };
    });
    if (dataFilter?.length > 0) {
      downloadExcel(dataFilter, "attendance");
    }
  };

  const filterDataByRange = (
    startDate: Date | string,
    endDate: Date | string
  ) => {
    const filterData = AttendanceData?.attendance?.filter((item: any) => {
      const itemDate = new Date(item?.createdAt);
      const start = new Date(startDate);
      const end = new Date(endDate);
      return itemDate >= end && itemDate <= start;
    });
    return filterData;
  };

  const dataInRange = (month: number) => {
    return filterDataByRange(
      moment(new Date()).add(1, "days").format("YYYY-MM-DD"),
      moment(new Date()).subtract(month, "months").format("YYYY-MM-DD")
    );
  };

  const handelOnDaynamicDownload = (month: number) => {
    const dataFilter = dataInRange(month)?.map((item: any) => {
      return {
        Name: item?.user?.name,
        "Check In":
          item?.clockIn && moment.utc(item?.clockIn, "DD/MM/YYYY, h:mm:ss a").format("DD/MM/YYYY h:mm a"),
        "Check out":
          item?.clockOut &&
          moment.utc(item?.clockOut, "DD/MM/YYYY, h:mm:ss a").format("DD/MM/YYYY h:mm a"),
        "Working Hours": item?.workingHours && item?.workingHours?.toFixed(3),
      };
    });
    if (dataFilter?.length > 0) {
      downloadExcel(dataFilter, "attendance");
    }
  };

  const handelOnDateFilter = (date: any) => {
    if (date?.key) {
      const startDate = moment(new Date(date?.startDate)).format("YYYY-MM-DD");
      const endDate = moment(new Date(date?.endDate))
        .add(1, "days")
        .format("YYYY-MM-DD");
      setSetDate({ startDate, endDate, date });
      // dispatch(
      //   getAttendanceData(
      //     `${`startTime=${startDate}&endTime=${endDate}`}`
      //   )
      // );
    } else {
      const startDate = moment(new Date())
        .subtract(date, "months")
        .format("YYYY-MM-DD");
      const endDate = moment(new Date()).add(1, "days").format("YYYY-MM-DD");
      setSetDate({ startDate, endDate, date });
      // dispatch(
      //   getAttendanceData(`${`startTime=${startDate}&endTime=${endDate}`}`)
      // );
    }
  };

  return (
    <div className="lg:w-full">
      <div className="mx-5 my-2.5 py-2.5 shadow-lg border-2 bg-[#FFF] rounded-lg">
        <TableHeader
          handelOnDownload={handelOnDownload}
          handelOnDateFilter={handelOnDateFilter}
          headerFilter={true}
          searchValue={searchValue}
          handelOnSearch={handelOnSearch}
          placeholder="Name"
          dropDownValue={value}
          dropDownView={true}
          dropDownOption={userData}
          dropDownOnChange={DropDownClick}
          headerImg={Attendance}
          headerLable="Attendance"
          deletBtnStatus={fieldStatus}
          isdelLoader={isLoading}
          handelOnDelete={handelOnDelete}
          headerAction={true}
          handelOnDaynamicDownload={handelOnDaynamicDownload}
          dateKey={typeof setDate?.date === 'string' ? setDate?.date : ''}
        />
        <div className="w-full px-5 gap-6 xl:h-full">
          <div
            className={`flex ${isLoader ? "w-[fit-content]" : "w-full"
              } min-h-[72vh] xl:min-h-[73vh] xl:h-full  mx-auto ag-theme-alpine`}
          >
            {isLoader ? (
              <Loader size={10} />
            ) : (
              <div className="relative overflow-auto" style={{ width: "100%" }}>
                <AgGridReact
                  ref={tableRef}
                  rowData={filteredActivities}
                  columnDefs={columnDefs}
                  defaultColDef={defaultColDef}
                  enableBrowserTooltips={true}
                  //tooltipShowDelay={{ tooltipShowDelay: 2 }}
                  rowSelection="multiple"
                  pagination={true}
                  onCellClicked={handleCellClicked}
                  gridOptions={gridOptions}
                  paginationPageSize={50}
                  onSelectionChanged={(e) => handleSelectionChanged(e)}
                  onGridReady={onGridReady}
                  animateRows={true}
                  suppressRowClickSelection={true}
                  overlayNoRowsTemplate={"Attendance data no found"}
                />
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AttandancePage;

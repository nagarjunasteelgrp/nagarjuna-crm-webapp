"use client";
import * as React from "react";
import Tracking from "../../assets/tracking.svg";
import { AgGridReact } from "ag-grid-react";
import { ColDef, SelectionChangedEvent } from "ag-grid-community";
import { useRef, useState } from "react";
import TableHeader from "../component/TableHeader";
import { HostItem, TrackingRowData } from "../component/ContactType";
import { deleteTackingData } from "@/lib/features/tracking/trackingSlice";
import { useAppDispatch, useAppSelector } from "@/lib/store";
import moment from "moment";
import Loader from "../component/Loader";
import { toast } from "react-toastify";
import {
  copyData,
  dataFilter,
  downloadExcel,
  filterId,
} from "@/api/CommonData";
import {
  getActivitiesData,
  getActivitiesUserIDData,
} from "@/lib/features/activities/activitiesSlice";
import { roleWiseGetUser } from "@/lib/features/auth/authSlice";
import { isManager } from "@/assets/utils/auth.util";

const initialColumnDefs: ColDef[] = [
  {
    field: "name",
    headerName: "Salesperson Name",
    minWidth: 210,
    maxWidth: 400,
    checkboxSelection: true,
    headerCheckboxSelection: true,
    // cellRenderer: (params: { data: any }) => {
    //   const data = params.data;
    //   return (
    //     <div className="flex items-center gap-2">
    //       {data?.user?.name ? data?.user?.name : "-"}
    //     </div>
    //   );
    // },
  },
  {
    field: "createdAt",
    headerName: "Date & Time",
    minWidth: 200,
    maxWidth: 380,
    cellRenderer: (params: { data: any }) => {
      const data = params.data;
      return (
        <div className="flex items-center gap-2">
          {moment(data?.createdAt).format("DD/MM/YYYY h:mm A")}
        </div>
      );
    },
  },
  {
    field: "address",
    headerName: "Location",
    minWidth: 450,
    maxWidth: 480,
  },
  {
    field: "distance",
    headerName: "Distance",
    minWidth: 150,
    maxWidth: 300,
    cellRenderer: (params: { data: any }) => {
      const data = params.data;
      return (
        <div className="flex items-center gap-2 capitalize">
          {data?.distance !== null ? parseFloat(data?.distance)?.toFixed(3) + " km" : "-"}
        </div>
      );
    },
  },
  {
    field: "trackingType",
    headerName: "Type",
    minWidth: 200,
    maxWidth: 300,
    cellRenderer: (params: { data: any }) => {
      const data = params.data;
      return (
        <div className="flex items-center gap-2 capitalize">
          {data?.trackingType ? data?.trackingType : "-"}
        </div>
      );
    },
  },
  {
    field: "latitude",
    headerName: "latitude",
    minWidth: 200,
    maxWidth: 300,
  },
  {
    field: "longitude",
    headerName: "longitude",
    minWidth: 200,
    maxWidth: 300,
  },
];
const TrackingPage = ({
  handelOnSet,
}: {
  handelOnSet: (id: number, data: TrackingRowData[]) => void;
}) => {
  const dispatch = useAppDispatch();
  const tableRef = useRef<any>(null);
  const [fieldStatus, setFieldStatus] = useState<Boolean>(true);
  const [selectedCell, setSelectedCell] = useState<any>([]);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [columnDefs] = useState<ColDef[]>(initialColumnDefs);
  const { activitiesData, isLoader } = useAppSelector(
    (state) => state?.activities
  );
  const [value, setValue] = useState({ lable: true, value: "" });
  const [searchValue, setSearchValue] = useState<string>("");
  const { allUser } = useAppSelector((state) => state?.auth);
  const userData: HostItem[] = allUser?.users?.filter((i: any) => (isManager() ? i?.role === "salesperson" && i?.managerId === isManager() : i?.role !== "admin"))?.map((item: any) => {
    return { lable: item?.id, value: item?.name };
  });
  const [trackingType, setTrackingType] = useState<string>("captured");
  const [sDate, setSDate] = useState<string>(`${moment(new Date()).subtract(`${new Date()}`, "months").format("YYYY-MM-DD")}`);
  const [eDate, setEDate] = useState<string>(`${moment(new Date()).add(1, "days").format("YYYY-MM-DD")}`);

  React.useEffect(() => {
    dispatch(roleWiseGetUser("salesperson"));
  }, []);

  React.useEffect(() => {
    if (trackingType) {
      // dispatch(
      //   getActivitiesData(
      //     `${trackingType === "all" ? "" : `trackingType=${trackingType}`}`
      //   )
      // );
      // handelOnDateFilter(`${new Date()}`)
      handelOnDateFilter({ key: true, startDate: sDate, endDate: eDate })
    }
  }, [trackingType]);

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

  const handleCellClicked = (param: any) => {
    if (param?.rowIndex !== null && param?.data !== undefined) {
      //handelOnSet(param?.data?.userId, [param?.data])
      if (
        param?.column?.colId === "latitude" ||
        param?.column?.colId === "longitude" ||
        param?.column?.colId === "address"
      ) {
        copyData(param?.value);
      }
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
    e: SelectionChangedEvent<TrackingRowData>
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
    dispatch(deleteTackingData(filterId(selectedCell)))
      .unwrap()
      .then((res: any) => {
        if (res) {
          toast.success("Tracking Delete Successfully");
          handelOnDateFilter({ key: true, startDate: sDate, endDate: eDate })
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
    data && dispatch(getActivitiesUserIDData(data?.lable));
  };

  const handelOnSearch = (e: {
    target: { value: React.SetStateAction<string> };
  }) => {
    setSearchValue(e?.target.value);
  };


  const totalDistances = (selectedCell: any) => {
    // Calculate total distances grouped by userId
    const distances = selectedCell?.reduce((acc: any, item: any) => {
      if (!acc[item.userId]) {
        acc[item.userId] = {
          name: item.user.name,
          totalDistance: 0,
        };
      }
      acc[item.userId].totalDistance += item.distance;
      return acc;
    }, {});
    return Object.values(distances);
  }


  const filteredActivities = React.useMemo(() => {
    // Memoize the result of dataFilter based on activitiesData and searchValue
    if (activitiesData?.activity?.length > 0) {
      if (searchValue) {
        return dataFilter(
          activitiesData.activity.map((item: any) => ({
            ...item,
            name: item?.user?.name,
          })),
          searchValue,
          ["name", "address"]
        );
      } else {
        return activitiesData.activity.map((item: any) => ({
          ...item,
          name: item?.user?.name,
        }));
      }
    } else {
      return [];
    }
  }, [activitiesData, searchValue]);

  const handelOnDownload = (i?: string) => {
    // totalDistances()
    if (i === "distances") {
      const dataFilter = totalDistances(selectedCell)?.map((item: any) => {
        return {
          "Salesperson Name": item?.name,
          "Total Distance": item?.totalDistance?.toFixed(3) + " Km",
        };
      });
      if (dataFilter?.length > 0) {
        downloadExcel(dataFilter, "distances");
      }
    } else {
      const dataFilter = selectedCell?.map((item: any) => {
        return {
          "Salesperson Name": item?.user?.name,
          "Date & Time": moment(item?.createdAt).format("DD/MM/YYYY h:mm A"),
          Location: item?.address,
          Type: item?.trackingType,
          Distance: item?.distance + " Km",
          Latitude: item?.latitude,
          Longitude: item?.longitude,
        };
      });
      if (dataFilter?.length > 0) {
        downloadExcel(dataFilter, "tracking");
      }
    }
  };

  const handelOnDateFilter = (date: any) => {
    if (date?.key) {
      const startDate = moment(new Date(date?.startDate)).format("YYYY-MM-DD");
      const endDate = moment(new Date(date?.endDate))
        .add(1, "days")
        .format("YYYY-MM-DD");
      setSDate(date?.startDate)
      setEDate(date?.endDate)
      dispatch(
        getActivitiesData(
          `${value?.value && `userId=${value?.lable}&`
          }startTime=${startDate}&endTime=${endDate}${trackingType === "all" ? "" : `&trackingType=${trackingType}`
          }`
        )
      );
    } else {
      const startDate = moment(new Date())
        .subtract(date, "months")
        .format("YYYY-MM-DD");
      const endDate = moment(new Date()).add(1, "days").format("YYYY-MM-DD");
      setSDate(date)
      setEDate(date)
      dispatch(
        getActivitiesData(
          `${value?.value && `userId=${value?.lable}&`
          }startTime=${startDate}&endTime=${endDate}${trackingType === "all" ? "" : `&trackingType=${trackingType}`
          }`
        )
      );
    }
  };

  const filterDataByRange = (
    startDate: Date | string,
    endDate: Date | string
  ) => {
    const filterData = activitiesData?.activity?.filter((item: any) => {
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

  const handelOnDaynamicDownload = (month: number, i?: string) => {
    if (i === "distances") {
      const dataFilter = totalDistances(dataInRange(month))?.map((item: any) => {
        return {
          "Salesperson Name": item?.name,
          "Total Distance": item?.totalDistance?.toFixed(3) + " Km",
        };
      });
      if (dataFilter?.length > 0) {
        downloadExcel(dataFilter, "distances details");
      }
    }
    else {
      const dataFilter = dataInRange(month)?.map((item: any) => {
        return {
          "Dealer Name": item?.dealer?.companyName,
          "Date & Time": moment(item?.createdAt).format("DD/MM/YYYY h:mm A"),
          "Contact Type": item?.dealer?.contactType,
          Salesperson: item?.user?.name,
          Notes: item?.trackingNotes
            ?.map((i: any, index: number) => {
              return index + 1 + "." + " " + i?.description;
            })
            ?.join(","),
          Distance: item?.distance,
          Latitude: item?.latitude,
          Longitude: item?.longitude,
          Location: item?.address,
        };
      });
      if (dataFilter?.length > 0) {
        downloadExcel(dataFilter, "activitie details");
      }
    }
  }


  return (
    <>
      <TableHeader
        headerFilter={true}
        handelOnDateFilter={handelOnDateFilter}
        handelOnDownload={handelOnDownload}
        searchValue={searchValue}
        handelOnSearch={handelOnSearch}
        placeholder="Salesperson Name"
        dropDownValue={value}
        dropDownView={true}
        dropDownOption={userData}
        dropDownOnChange={DropDownClick}
        headerImg={Tracking}
        headerLable="Tracking"
        deletBtnStatus={fieldStatus}
        isdelLoader={isLoading}
        handelOnDelete={handelOnDelete}
        headerFilterType={true}
        setTrackingType={setTrackingType}
        trackingType={trackingType}
        headerAction={true}
        handelOnDaynamicDownload={handelOnDaynamicDownload}
      />
      <div className="w-full px-5 gap-6 xl:h-full">
        <div
          className={`flex w-${isLoader ? "[fit-content]" : "full"
            } min-h-[71vh] xl:min-h-[73vh] xl:h-full  mx-auto ag-theme-alpine`}
        >
          {isLoader ? ( // Check if contactData is null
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
                overlayNoRowsTemplate={"Tracking data no found"}
              />
            </div>
          )}
        </div>
      </div>
    </>
  );
};

export default TrackingPage;

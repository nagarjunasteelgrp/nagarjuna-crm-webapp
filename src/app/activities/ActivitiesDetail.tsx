"use client";
import * as React from "react";
import Task from "../../assets/task.svg";
import { AgGridReact } from "ag-grid-react";
import {
  CellClickedEvent,
  ColDef,
  SelectionChangedEvent,
} from "ag-grid-community";
import { useRef, useState, useEffect } from "react";
import TableHeader from "../component/TableHeader";
import { TaskRowData } from "../component/ContactType";
import { useAppDispatch, useAppSelector } from "@/lib/store";
import moment from "moment";
import { dataFilter, downloadExcel, filterId } from "@/api/CommonData";
import { toast } from "react-toastify";
import Loader from "../component/Loader";
import ActivitiesTrackingDetail from "./ActivitiesTrackingDetail";
import {
  deleteActivitiesData,
  getActivitiesData,
  getActivitiesDealerIdData,
  getActivitiesUserIDData,
  setPagination,
} from "@/lib/features/activities/activitiesSlice";

const initialColumnDefs: ColDef[] = [
  {
    field: "dealer",
    headerName: "Dealer Name",
    minWidth: 250,
    maxWidth: 320,
    checkboxSelection: true,
    headerCheckboxSelection: true,
    cellRenderer: (params: { data: any }) => {
      const data = params.data;
      return (
        <div className="flex items-center gap-2">
          {data?.dealer?.companyName ? data?.dealer?.companyName : "-"}
        </div>
      );
    },
  },
  {
    field: "createdAt",
    headerName: "Date & Time",
    minWidth: 200,
    maxWidth: 300,
    cellRenderer: (params: { data: any }) => {
      const data = params.data;
      return (
        <div className="flex items-center gap-2">
          {data?.createdAt
            ? moment(data?.createdAt).format("DD/MM/YYYY h:mm A")
            : "-"}
        </div>
      );
    },
  },
  {
    field: "trackingType",
    headerName: "Contact Type",
    minWidth: 150,
    maxWidth: 200,
    cellRenderer: (params: { data: any }) => {
      const data = params.data;
      return (
        <div className="flex items-center gap-2 capitalize">
          {data?.dealer?.contactType ? data?.dealer?.contactType : "-"}
        </div>
      );
    },
  },
  {
    field: "userId",
    headerName: "Salesperson",
    minWidth: 180,
    maxWidth: 300,
    cellRenderer: (params: { data: any }) => {
      const data = params.data;
      return (
        <div className="flex items-center gap-2 capitalize">
          {data?.user?.name ? data?.user?.name : "-"}
        </div>
      );
    },
  },
  {
    field: "id",
    headerName: "Notes",
    minWidth: 700,
    maxWidth: 1000,
    cellRenderer: (params: { data: any }) => {
      const data = params.data;
      return (
        <>
          {data?.trackingNotes?.length > 0
            ? data?.trackingNotes?.map((item: any, index: number) => {
              return (
                <>
                  <div>{index + 1 + "." + " " + item?.description}</div>
                </>
              );
            })
            : "-"}
        </>
      );
    },
  },
];
const ActivitiesDetail = () => {
  const tableRef = useRef<any>(null);
  const [fieldStatus, setFieldStatus] = useState<Boolean>(true);
  const [selectedCell, setSelectedCell] = useState<any>([]);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [searchValue, setSearchValue] = useState<string>("");
  const [trackingType, setTrackingType] = useState<string>("captured");
  const [columnDefs] = useState<ColDef[]>(initialColumnDefs);
  const [id, setID] = useState<number>(-1);
  const [sDate, setSDate] = useState<string>(`${moment(new Date()).subtract(`${new Date()}`, "months").format("YYYY-MM-DD")}`);
  const [eDate, setEDate] = useState<string>(`${moment(new Date()).add(1, "days").format("YYYY-MM-DD")}`);

  const dispatch = useAppDispatch();

  const { activitiesData, isLoader, pagination } = useAppSelector(
    (state: any) => state?.activities
  );

  const handelOnSet = (id: number) => {
    setID(id)
    if (id !== -1) {
      dispatch(getActivitiesUserIDData(id))
    }
  }

  const onFirstDataRendered = React.useCallback((params: { api: { paginationGoToPage: (arg0: number) => void; }; }) => {
    params.api.paginationGoToPage(pagination);
  }, [pagination]);

  const paginationNumberFormatter = React.useCallback((params: {
    api: any; value: { toLocaleString: () => string; };
  }) => {
    if (params.api.paginationProxy.currentPage) {
      dispatch(setPagination(params.api.paginationProxy.currentPage === 0 ? pagination : params.api.paginationProxy.currentPage))
    }
    return params.value.toLocaleString();
  }, []);

  useEffect(() => {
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

  const handleCellClicked = (param: CellClickedEvent<any, any>) => {
    if (param?.rowIndex !== null && param?.data !== undefined) {
      setID(param?.data?.dealerId);
      dispatch(getActivitiesDealerIdData(param?.data?.dealerId));
    }
  };

  const gridOptions = {
    rowClass: "custom-row-hover",
    // domLayout: 'autoHeight',
  };

  const onGridReady = (params: { api: any }) => {
    tableRef.current = params.api;
  };

  const handleSelectionChanged = (e: SelectionChangedEvent<TaskRowData>) => {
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
    dispatch(deleteActivitiesData(filterId(selectedCell)))
      .unwrap()
      .then((res: any) => {
        if (res) {
          toast.success(
            res?.data?.message
              ? res?.data?.message
              : "Activity Delete Successfully"
          );
          handelOnDateFilter({ key: true, startDate: sDate, endDate: eDate })
          //dispatch(getActivitiesUserIDData(activitiesData?.activity?.[0]?.userId))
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

  const handelOnBack = (data: number) => {
    setID(-1);
    if (data) {
      dispatch(setPagination(data))
    }
  };
  const handelOnSearch = (e: {
    target: { value: React.SetStateAction<string> };
  }) => {
    dispatch(setPagination(0))
    setSearchValue(e?.target.value);
  };

  const filteredActivities = React.useMemo(() => {
    // Memoize the result of dataFilter based on activitiesData and searchValue
    if (activitiesData?.activity?.length > 0) {
      if (searchValue) {
        return dataFilter(
          activitiesData?.activity?.map((item: any) => ({
            ...item,
            name: item?.dealer?.personName,
            companyName: item?.dealer?.companyName,
            userName: item?.user?.name,
            contactType: item?.dealer?.contactType,
          })),
          searchValue,
          ["companyName", "name", "contactType", "userName", "createdAt", "address"]
        );
      } else {
        return activitiesData?.activity;
      }
    } else {
      return [];
    }
  }, [activitiesData, searchValue]);

  const handelOnDownload = () => {
    const dataFilter = selectedCell?.map((item: any) => {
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
        Latitude: item?.latitude,
        Longitude: item?.longitude,
        Location: item?.address,
      };
    });
    if (dataFilter?.length > 0) {
      downloadExcel(dataFilter, "activitie details");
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
    dispatch(setPagination(0))
    return filterDataByRange(
      moment(new Date()).add(1, "days").format("YYYY-MM-DD"),
      moment(new Date()).subtract(month, "months").format("YYYY-MM-DD")
    );
  };
  const handelOnDaynamicDownload = (month: number) => {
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
        Latitude: item?.latitude,
        Longitude: item?.longitude,
        Location: item?.address,
      };
    });
    if (dataFilter?.length > 0) {
      downloadExcel(dataFilter, "activitie details");
    }
  };

  const handelOnDateFilter = (date: any) => {
    if (date?.key) {
      const startDate = moment(new Date(date?.startDate)).format("YYYY-MM-DD");
      const endDate = date?.key === true ? moment(new Date(date?.endDate))
        .format("YYYY-MM-DD") : moment(new Date(date?.endDate))
          .add(1, "days")
          .format("YYYY-MM-DD");
      setSDate(startDate)
      setEDate(endDate)
      dispatch(
        getActivitiesData(
          `startTime=${startDate}&endTime=${endDate}${trackingType === "all" ? "" : `&trackingType=${trackingType}`
          }`
        )
      );
    } else {
      const startDate = moment(new Date())
        .subtract(date, "months")
        .format("YYYY-MM-DD");
      const endDate = moment(new Date()).add(1, "days").format("YYYY-MM-DD");
      setSDate(startDate)
      setEDate(endDate)
      dispatch(
        getActivitiesData(
          `startTime=${startDate}&endTime=${endDate}${trackingType === "all" ? "" : `&trackingType=${trackingType}`
          }`
        )
      );
    }
    dispatch(setPagination(0))
  };

  return (
    <>
      {id === -1 ? (
        <div className="lg:w-full">
          <div className="mx-5 my-2.5 py-2.5 shadow-lg border-2 bg-[#FFF] rounded-lg">
            <TableHeader
              isLoader={isLoader}
              headerFilter={true}
              handelOnDateFilter={handelOnDateFilter}
              headerAction={true}
              handelOnDaynamicDownload={handelOnDaynamicDownload}
              handelOnDownload={handelOnDownload}
              searchValue={searchValue}
              handelOnSearch={handelOnSearch}
              handelOnBack={() => handelOnSet(-1)}
              headerImg={Task}
              headerLable="Activities"
              deletBtnStatus={fieldStatus}
              isdelLoader={isLoading}
              handelOnDelete={handelOnDelete}
              headerFilterType={true}
              setTrackingType={setTrackingType}
              trackingType={trackingType}
            />
            <div className="w-full px-5 gap-6 xl:h-full">
              <div
                className={`flex ${isLoader ? "w-[fit-content]" : "w-full"
                  } min-h-[72vh] xl:min-h-[73vh] xl:h-full  mx-auto ag-theme-alpine`}
              >
                {isLoader ? (
                  <Loader size={10} />
                ) : (
                  <div
                    className="relative overflow-auto"
                    style={{ width: "100%" }}
                  >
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
                      overlayNoRowsTemplate={"Activitie detail data no found"}
                      onFirstDataRendered={onFirstDataRendered}
                      paginationNumberFormatter={paginationNumberFormatter}
                    />
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      ) : (
        <ActivitiesTrackingDetail handelOnBack={handelOnBack} pagination={pagination} />
      )}
    </>
  );
};

export default ActivitiesDetail;

"use client";
import * as React from "react";
import Salesperson from "../../assets/Salesperson.svg";
import { AgGridReact } from "ag-grid-react";
import {
  CellClickedEvent,
  ColDef,
  SelectionChangedEvent,
} from "ag-grid-community";
import { useRef, useState, useEffect } from "react";
import { RowData } from "../component/ContactType";
import TableHeader from "../component/TableHeader";
import Loader from "../component/Loader";
import { useAppDispatch } from "@/lib/store";
import {
  deleteContactsData,
  getContactData,
} from "@/lib/features/contact/contactSlice";
import { toast } from "react-toastify";
import { dataFilter, downloadExcel, filterId } from "@/api/CommonData";
import { getUser } from "@/lib/features/auth/authSlice";
import moment from "moment";
import CreateSalesperson from "./CreateSalesperson";
import SalespersonBulkUpdate from "./SalespersonBulkUpdate";
import SalespersonCard from "./SalespersonCard";
import { performanceData, staticContactData } from "@/api/CommonData";

const initialColumnDefs: ColDef[] = [
  {
    field: "salespersonName",
    headerName: "Salesperson Name",
    minWidth: 230,
    maxWidth: 350,
    checkboxSelection: true,
    headerCheckboxSelection: true,
  },
  {
    field: "manager",
    headerName: "Manager",
    minWidth: 230,
    maxWidth: 350,
  },
  {
    field: "phone",
    headerName: "Phone Number",
    minWidth: 220,
    maxWidth: 370,
  },
  {
    field: "email",
    headerName: "Email",
    minWidth: 300,
    maxWidth: 400,
  },
    {
    field: "territory",
    headerName: "Territory",
    minWidth: 300,
    maxWidth: 400,
  },
];
const SalespersonPage = ({
  handelOnSet, setPagination, pagination = 0
}: {
  handelOnSet: (id: number, data: RowData[]) => void, pagination: number, setPagination?: any
}) => {
  const dispatch = useAppDispatch();
  const tableRef = useRef<any>(null);
  const [contactModel, setContactModel] = useState<Boolean>(false);
  const [fieldStatus, setFieldStatus] = useState<Boolean>(true);
  const [selectedCell, setSelectedCell] = useState<any>([]);
  const [existingData, setExistingDatal] = useState<any>([]);
    const [existingData1, setExistingDatal1] = useState<any>([]);

  // const { contact } = useAppSelector((state) => state);
  const contact = staticContactData;

  const [searchValue, setSearchValue] = useState<string>("");
  const [active, setActive] = useState<string>("table");
  const [target, setTarget] = useState<string>("table");
  const [bulkUpdate, setBulkUpdate] = useState<Boolean>(false);

  useEffect(() => {
    handelOnDateFilter('1')
  }, []);

    useEffect(() => {
    setExistingDatal1(performanceData);
  }, []);

  const onFirstDataRendered = React.useCallback((params: { api: { paginationGoToPage: (arg0: number) => void; }; }) => {
    params.api.paginationGoToPage(pagination);
  }, []);

  const paginationNumberFormatter = React.useCallback((params: {
    api: any; value: { toLocaleString: () => string; };
  }) => {
    setPagination(params.api.paginationProxy.currentPage)
    return params.value.toLocaleString();
  }, []);

  const [columnDefs] = useState<ColDef[]>(initialColumnDefs);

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

  const handleCellClicked = (param: CellClickedEvent<RowData, any>) => {
    if (param?.rowIndex !== null && param?.data !== undefined) {
      handelOnSet(param?.rowIndex, [param?.data]);
    }
  };

  const gridOptions = {
    rowClass: "custom-row-hover",
    // domLayout: 'autoHeight',
  };

  const onGridReady = (params: { api: any }) => {
    tableRef.current = params.api;
  };

  const handleSelectionChanged = (e: SelectionChangedEvent<RowData>) => {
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
    dispatch(deleteContactsData(filterId(selectedCell)))
      .unwrap()
      .then((res: any) => {
        if (res) {
          toast.success(
            res?.data?.message
              ? res?.data?.message
              : "Contact Delete Successfully"
          );
          handelOnDateFilter('1')
          setFieldStatus(true);
        }
      })
      .catch((err: any) => {
        const error = JSON.parse(err?.message);
        toast.error(error?.message ? error?.message : "Something went wrong");
      });
  };
  const handelOnBulkUpdate = () => {
    setBulkUpdate(true)
    dispatch(getUser());
  };

  const handelOnContactModel = () => {
    setContactModel(!contactModel);
    dispatch(getUser());
  };

  const handelOnSave = () => {
    handelOnContactModel();
    handelOnDateFilter('1')
  };

  const handelOnSearch = (e: {
    target: { value: React.SetStateAction<string> };
  }) => {
    setExistingDatal([]);
    setSearchValue(e?.target.value);
    setPagination(0)
  };

  const filteredActivities = React.useMemo(() => {
    if (contact?.ContactData?.contacts?.length > 0) {
      if (searchValue && searchValue?.length > 0) {
        return dataFilter(
          contact?.ContactData?.contacts?.map((item: any) => ({
            ...item,
            name: item?.user?.name,
          })),
          searchValue,
          ["companyName", "personName", "phone", "contactType", "name"]
        );
      } else {
        return contact?.ContactData?.contacts;
      }
    } else {
      return [];
    }
  }, [contact?.ContactData, searchValue]);

  useEffect(() => {
    if (active === "card") {
      setExistingDatal([]);
      pushDataInBatches(filteredActivities);
    }

    return () => {
      setExistingDatal([]);
    };
  }, [active, filteredActivities]);

   useEffect(() => {
    if (target === "card") {
      setExistingDatal([]);
      pushDataInBatches(filteredActivities);
    }

    return () => {
      setExistingDatal([]);
    };
  }, [active, filteredActivities]);

  const handelOnDownload = () => {
    const dataFilter = selectedCell?.map((item: any) => {
      return {
        "Company Name": item?.companyName,
        "Person Name": item?.personName,
        "Contact Type": item?.contactType,
        Email: item?.email,
        Phone: item?.phone,
        Salesperson: item?.user?.name,
      };
    });

    if (dataFilter?.length > 0) {
      downloadExcel(dataFilter, "contact");
    }
  };

  const pushDataInBatches = (activities: any[]) => {
    let currentIndex = 0;
    const batchSize = 100;

    const intervalId = setInterval(() => {
      if (currentIndex >= activities.length) {
        clearInterval(intervalId);
        return;
      }

      const batch = activities.slice(currentIndex, currentIndex + batchSize);
      setExistingDatal((prevData: any[]) =>
        [...prevData, ...batch].slice(0, filteredActivities?.length ?? 0)
      );
      currentIndex += batchSize;

      // Simulate a random delay between 2 to 3 seconds for the next batch
      clearInterval(intervalId);
      setTimeout(() => {
        pushDataInBatches(activities.slice(currentIndex));
      }, Math.random() * 1000 + 10000);
    }, 0);
  };

  const handelOnDateFilter = (date: any) => {
    if (date?.key) {
      const startDate = moment(new Date(date?.startDate)).format("YYYY-MM-DD");
      const endDate = moment(new Date(date?.endDate))
        .add(1, "days")
        .format("YYYY-MM-DD");
      dispatch(
        getContactData(
          `${`startTime=${startDate}&endTime=${endDate}`}`
        )
      );
    } else {
      const startDate = moment(new Date())
        .subtract(date, "months")
        .format("YYYY-MM-DD");
      const endDate = moment(new Date()).add(1, "days").format("YYYY-MM-DD");
      dispatch(
        getContactData(`${`startTime=${startDate}&endTime=${endDate}`}`)
      );
    }
  };

  return (
    <div className="lg:w-full">
      <div className="mx-5 my-2.5 py-2.5 shadow-lg border-2 bg-[#FFF] rounded-lg">
        <TableHeader
          cardView={false}
          TargetsView={true}
          handelOnDateFilter={handelOnDateFilter}
          headerFilter={true}
          searchValue={searchValue}
          handelOnDownload={handelOnDownload}
          handelOnSearch={handelOnSearch}
          headerImg={Salesperson}
          headerLable="Salesperson"
          headerBtnOnClick={handelOnContactModel}
          deletBtnStatus={fieldStatus}
          isdelLoader={contact?.isdelLoader}
          handelOnDelete={handelOnDelete}
          handelOnBulkUpdate={handelOnBulkUpdate}
          bulkUpdateBtn={true}
          setActive={setActive}
          active={active}
          target={target}
          setTarget={setTarget}
        />
        <div className="w-full px-5 gap-6 xl:h-full">
          <div
            className={`flex min-h-[70vh] xl:min-h-[73vh] xl:h-full w-${contact?.isLoader ? "[fit-content]" : "full"
              } mx-auto ag-theme-alpine`}
          >
            {contact?.isLoader ? ( // Check if contactData is null
              <Loader size={10} />
            ) : active === "table" ? (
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
                  paginationAutoPageSize={true}
                  onSelectionChanged={(e) => handleSelectionChanged(e)}
                  onGridReady={onGridReady}
                  animateRows={true}
                  suppressRowClickSelection={true}
                  overlayNoRowsTemplate={"Contacts data no found"}
                  onFirstDataRendered={onFirstDataRendered}
                  paginationNumberFormatter={paginationNumberFormatter}
                />
              </div>
            ) : (
              <SalespersonCard
                data={existingData1.slice(0, filteredActivities?.length ?? 0)}
              />
            )}
          </div>
        </div>
      </div>
      {contactModel && (
        <CreateSalesperson
          handelOnContactModel={handelOnContactModel}
          handelOnSave={handelOnSave}
        />
      )}
      {bulkUpdate && (
        <SalespersonBulkUpdate
          handelOnContactModel={() => setBulkUpdate(false)}
          selectedCell={selectedCell}
          handelOnDateFilter={handelOnDateFilter}
          setFieldStatus={setFieldStatus}
        />
      )}
    </div>
  );
};

export default SalespersonPage;

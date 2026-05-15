import React, { useRef, useState, useMemo } from "react";
import Loader from "./Loader";
import { AgGridReact } from "ag-grid-react";
import { dataFilter } from "@/api/CommonData";
import { ColDef } from "ag-grid-community";
import { useDispatch } from "react-redux";
import updateUser from "../dashboard/UpdateUser";

const Table = ({
  isLoader,
  initialColumnDefs,
  datas,
  searchValue,
  noDataFoundMsg,
  setSelectedCell,
  onRowClicked,
}: {
  isLoader?: boolean;
  initialColumnDefs?: any;
  datas?: any;
  searchValue?: string;
  noDataFoundMsg?: string;
  setSelectedCell?: any;
  onRowClicked?: (data: any) => void;
}) => {
  const tableRef = useRef<any>(null);
  const dispatch = useDispatch();
  const [columnDefs] = useState<ColDef[]>(initialColumnDefs);

  const filteredActivities = useMemo(() => {
    if (datas?.length > 0) {
      if (searchValue) {
        return dataFilter(
          datas?.map((item: any) => ({
            ...item,
          })),
          searchValue,
          [
            "name",
            "techStack",
            "phone",
            "classMode",
            "leadStatus",
            "username",
            "empCode",
            "email",
            "mobile",
            "role",
          ]
        );
      } else {
        return datas;
      }
    } else {
      return [];
    }
  }, [datas, searchValue]);

  const defaultColDef = {
    sortable: true,
    flex: 1,
    headerComponentParams: { placeholder: "Enter Member ID" },
    resizable: true,
    suppressMovable: true,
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
      onRowClicked?.(param.data);
    }
  };

  const handleSelectionChanged = (e: any) => {
    const selectedData = e.api.getSelectedRows();
    if (selectedData.length > 0) {
      setSelectedCell(selectedData);
    } else {
      setSelectedCell([]);
    }
  };

  const onGridReady = (params: { api: any }) => {
    tableRef.current = params.api;
  };

  return (
    <div className="w-full gap-6 xl:h-full">
      <div
        className={`flex min-h-[68vh] xl:min-h-[70vh] xl:h-full w-${
          isLoader ? "[fit-content]" : "full"
        } mx-auto ag-theme-alpine`}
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
              rowSelection="multiple"
              pagination={true}
              onCellClicked={handleCellClicked}
              // paginationAutoPageSize={true}
              paginationPageSize={10}
              onSelectionChanged={handleSelectionChanged}
              onGridReady={onGridReady}
              animateRows={true}
              suppressRowClickSelection={true}
              overlayNoRowsTemplate={
                noDataFoundMsg ? noDataFoundMsg : "data no found"
              }
            />
          </div>
        )}
      </div>
    </div>
  );
};

export default Table;
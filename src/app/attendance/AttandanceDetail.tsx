import React, { useRef, useState } from 'react'
import { AttendanceRowData } from '../component/ContactType'
import Contact from "../../assets/employee_contact.svg"
import Image from 'next/image';
import { useAppSelector } from '@/lib/store';
import Loader from '../component/Loader';
import moment from 'moment';
import { MdOutlineArrowBackIosNew } from 'react-icons/md';
import { AgGridReact } from 'ag-grid-react';
import { CellClickedEvent, ColDef, SelectionChangedEvent } from 'ag-grid-community';

const initialColumnDefs: ColDef[] = [
    {
        field: 'clockIn', headerName: "Check In",
        minWidth: 200, maxWidth: 500,
        cellRenderer: (params: { data: any; }) => {
            const data = params.data;
            return (
                <div className='flex items-center gap-2'>
                    {data?.clockIn ? moment(data?.clockIn).format('MM/DD/YYYY h:mm A') : "-"}
                </div>
            );
        },
    },
    {
        field: 'clockOut', headerName: "Check out",
        minWidth: 200, maxWidth: 500,
        cellRenderer: (params: { data: any; }) => {
            const data = params.data;
            return (
                <div className='flex items-center gap-2'>
                    {data?.clockOut ? moment(data?.clockOut).format("DD/MM/YYYY h:mm A") : "-"}
                </div>
            );
        },
    },
    {
        field: 'workingHours', headerName: "Working Hours",
        minWidth: 450, maxWidth: 850,
        cellRenderer: (params: { data: any; }) => {
            const data = params.data;
            return (
                <div className='flex items-center gap-2'>
                    {data?.workingHours ? data?.workingHours?.toFixed(2) : "-"}
                </div>
            );
        },
    },
];

const AttandanceDetail = ({ handelOnSet }: { handelOnSet: (id: number, data: AttendanceRowData[]) => void }) => {
    const tableRef = useRef<any>(null);
    const [columnDefs] = useState<ColDef[]>(initialColumnDefs)

    const { AttendanceDetail, isLoader } = useAppSelector((state) => state?.attendance)

    const defaultColDef = {
        sortable: true,
        flex: 1,
        headerComponentParams: { placeholder: 'Enter Member ID' },
        resizable: true,
        suppressMovable: true,
        //cellClass: "uppercase",
        cellStyle: {
            color: '#181818',
            fontSize: '14px',
            fontStyle: 'normal',
            fontWeight: '400',
            fontFamily: 'Inter',
        },
        headerClass: "whitespace-normal",
        wrapText: true,
        autoHeight: true,
        wrapHeaderText: true,
        autoHeaderHeight: true,
    }

    const handleCellClicked = (param: CellClickedEvent<any, any>) => {

    }

    const gridOptions = {
        rowClass: 'custom-row-hover',
        // domLayout: 'autoHeight',
    };

    const onGridReady = (params: { api: any }) => {
        tableRef.current = params.api;
    };

    const handleSelectionChanged = (e: SelectionChangedEvent<AttendanceRowData>) => {
        const selectedData = e.api.getSelectedRows();
    }

    return (
        <div>
            {isLoader ? <div className="h-[80vh] flex justify-center"> <Loader size={10} /> </div> :
                <>
                    <div className="m-5 rounded-lg sborder-4 border-zinc-100 shadow-lg">
                        <div className="flex gap-3 items-center px-5 py-2 border-b border-b-neutral-400">
                            <div onClick={() => handelOnSet(-1, [])} className="flex gap-1 cursor-pointer"><MdOutlineArrowBackIosNew size={25} /> Back</div>
                            <div className="flex gap-3 items-center">
                                <Image src={Contact} alt="Contact icon" />
                                <h2 className="text-black text-lg font-semibold">{''}</h2>
                            </div>

                        </div>
                        <div className="py-2 px-14 flex flex-wrap justify-between">
                            <div className="min-w-48 mb-2">
                                <p className="text-black mb-1 text-base font-medium">Phone</p>
                                <span className="text-sky-600 text-sm font-semibold">+91 {'-'}</span>
                            </div>
                            <div className="min-w-48 mb-2">
                                <p className="text-black mb-1 text-base font-medium">Email</p>
                                <span className="text-sky-600 text-sm font-semibold">{"-"}</span>
                            </div>
                            <div className="min-w-48 mb-2">
                                <p className="text-black mb-1 text-base font-medium">Status</p>
                                <span className="text-green-500 text-sm font-semibold ">Active</span>
                            </div>
                        </div>
                    </div>
                    <div className="mx-5 my-2.5 py-2.5 shadow-lg border-2 bg-[#FFF] rounded-lg">
                        <div className="w-full px-5 gap-6 xl:h-full">
                            <div className={`flex w-${isLoader ? '[fit-content]' : 'full'} min-h-[68vh] xl:h-full  mx-auto ag-theme-alpine`}>
                                {isLoader ? ( // Check if contactData is null
                                    <Loader size={10} />
                                ) :
                                    <div className='relative overflow-auto' style={{ width: "100%" }}>
                                        <AgGridReact
                                            ref={tableRef}
                                            rowData={AttendanceDetail?.attendance?.length > 0 ? AttendanceDetail?.attendance : []}
                                            columnDefs={columnDefs}
                                            defaultColDef={defaultColDef}
                                            enableBrowserTooltips={true}
                                            //tooltipShowDelay={{ tooltipShowDelay: 2 }}
                                            rowSelection='multiple'
                                            pagination={true}
                                            onCellClicked={handleCellClicked}
                                            gridOptions={gridOptions}
                                            paginationAutoPageSize={true}
                                            onSelectionChanged={(e) => handleSelectionChanged(e)}
                                            onGridReady={onGridReady}
                                            animateRows={true}
                                            suppressRowClickSelection={true}
                                            overlayNoRowsTemplate={'Tasks data no found'}
                                        />
                                    </div>}
                            </div>
                        </div>
                    </div>
                </>
            }
        </div >
    )
}

export default AttandanceDetail
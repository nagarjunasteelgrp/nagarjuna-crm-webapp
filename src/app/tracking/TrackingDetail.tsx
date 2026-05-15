import React, { useRef, useState } from 'react'
import { TrackingRowData } from '../component/ContactType'
import Contact from "../../assets/employee_contact.svg"
import Image from 'next/image';
import { useAppSelector } from '@/lib/store';
import Loader from '../component/Loader';
import moment from 'moment';
import { MdOutlineArrowBackIosNew } from 'react-icons/md';
import { AgGridReact } from 'ag-grid-react';
import { useAppDispatch } from '../../lib/store';
import { CellClickedEvent, ColDef, SelectionChangedEvent } from 'ag-grid-community';

const initialColumnDefs: ColDef[] = [
    {
        field: 'createdAt', headerName: "Date",
        minWidth: 200, maxWidth: 380,
        cellRenderer: (params: { data: any; }) => {
            const data = params.data;
            return (
                <div className='flex items-center gap-2'>
                    {moment(data?.createdAt).format("DD/MM/YYYY")}
                </div>
            );
        },
    },
    {
        field: 'createdAt', headerName: "Time",
        minWidth: 200, maxWidth: 380,
        cellRenderer: (params: { data: any; }) => {
            const data = params.data;
            return (
                <div className='flex items-center gap-2'>
                    {moment(data?.createdAt).format("h:mm A")}
                </div>
            );
        },
    },
    {
        field: 'address', headerName: "Location",
        minWidth: 450, maxWidth: 480
    },
    {
        field: 'latitude', headerName: "latitude",
        minWidth: 200, maxWidth: 300
    },
    {
        field: 'longitude', headerName: "longitude",
        minWidth: 200, maxWidth: 300
    },
];

const TrackingDetail = ({ handelOnSet }: { handelOnSet: (id: number, data: TrackingRowData[]) => void }) => {
    const tableRef = useRef<any>(null);
    const [columnDefs] = useState<ColDef[]>(initialColumnDefs);


    const { TrackingDetailData, isLoader } = useAppSelector((state) => state?.tracking)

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
        if (param?.rowIndex !== null && param?.data !== undefined) {
        }
    }

    const gridOptions = {
        rowClass: 'custom-row-hover',
        // domLayout: 'autoHeight',
    };

    const onGridReady = (params: { api: any }) => {
        tableRef.current = params.api;
    };

    const handleSelectionChanged = (e: SelectionChangedEvent<TrackingRowData>) => {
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
                                <span className="text-sky-600 text-sm font-semibold">{TrackingDetailData?.trackingInfo?.[0]?.user?.email}</span>
                            </div>
                            <div className="min-w-48 mb-2">
                                <p className="text-black mb-1 text-base font-medium">Status</p>
                                <span className="text-green-500 text-sm font-semibold ">Active</span>
                            </div>
                        </div>
                    </div>
                    <div className="mx-5 my-2.5 py-2.5 shadow-lg border-2 bg-[#FFF] rounded-lg">
                        <div className="w-full px-5 gap-6 xl:h-full">
                            <div className={`flex w-${isLoader ? '[fit-content]' : 'full'} min-h-[71vh] xl:min-h-[73vh] xl:h-full  mx-auto ag-theme-alpine`}>
                                {isLoader ? ( // Check if contactData is null
                                    <Loader size={10} />
                                ) :
                                    <div className='relative overflow-auto' style={{ width: "100%" }}>
                                        <AgGridReact
                                            ref={tableRef}
                                            rowData={TrackingDetailData?.trackingInfo?.length > 0 ? TrackingDetailData?.trackingInfo : []}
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

export default TrackingDetail
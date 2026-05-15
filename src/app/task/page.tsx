'use client'
import * as React from 'react'
import Task from "../../assets/task.svg"
import { AgGridReact } from 'ag-grid-react';
import { CellClickedEvent, ColDef, SelectionChangedEvent } from 'ag-grid-community';
import { useRef, useState, useEffect } from 'react'
import TableHeader from '../component/TableHeader'
import { TaskRowData } from '../component/ContactType';
import CreateTask from './CreateTask';
import { useAppDispatch, useAppSelector } from '@/lib/store';
import { deleteTaskData, getTaskData } from '@/lib/features/task/taskSlice';
import moment from 'moment';
import { filterId } from '@/api/CommonData';
import { toast } from 'react-toastify';
import { getContactData } from '@/lib/features/contact/contactSlice';
import Loader from '../component/Loader';
import { getUser } from '@/lib/features/auth/authSlice';

const initialColumnDefs: ColDef[] = [
    {
        field: 'subject', headerName: "Subject",
        minWidth: 400, maxWidth: 700,
        checkboxSelection: true,
        headerCheckboxSelection: true
    },
    {
        field: 'dueDate', headerName: "Due Date",
        minWidth: 200, maxWidth: 380,
        cellRenderer: (params: { data: any; }) => {
            const data = params.data;
            return (
                <div className='flex items-center gap-2'>
                    {data?.dueDate ? moment(data?.dueDate).format("DD/MM/YYYY") : "-"}
                </div>
            );
        },
    },
    {
        field: 'priority', headerName: "Priority",
        minWidth: 200, maxWidth: 380
    },
    {
        field: 'userId', headerName: "Owner",
        minWidth: 220, maxWidth: 400,
        cellRenderer: (params: { data: any; }) => {
            const data = params.data;
            return (
                <div className='flex items-center gap-2'>
                    {data?.dealer?.personName ? data?.dealer?.personName : "-"}
                </div>
            );
        },
    },
];
const page = () => {

    const tableRef = useRef<any>(null);
    const [contactModel, setContactModel] = useState<Boolean>(false);
    const [fieldStatus, setFieldStatus] = useState<Boolean>(true);
    const [selectedCell, setSelectedCell] = useState<any>([]);
    const [isLoading, setIsLoading] = useState<boolean>(false);
    const [columnDefs] = useState<ColDef[]>(initialColumnDefs);
    const dispatch = useAppDispatch()

    const { taskData, isLoader } = useAppSelector((state) => state?.task)

    useEffect(() => {
        dispatch(getTaskData())
        dispatch(getUser())
    }, [])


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

    const handleCellClicked = (param: CellClickedEvent<TaskRowData, any>) => {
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

    const handleSelectionChanged = (e: SelectionChangedEvent<TaskRowData>) => {
        const selectedData = e.api.getSelectedRows();
        if (selectedData.length > 0) {
            setFieldStatus(false)
            setSelectedCell(selectedData)
        } else {
            setFieldStatus(true)
            setSelectedCell([])
        }
    }

    const handelOnDelete = () => {
        setIsLoading(true);
        dispatch(deleteTaskData(filterId(selectedCell))).unwrap().then((res: any) => {
            if (res) {
                toast.success(res?.data?.message ? res?.data?.message : "Task Delete Successfully");
                dispatch(getTaskData())
                setFieldStatus(true)
            }
        })
            .catch((err: any) => {
                const error = JSON.parse(err?.message)
                toast.error(error?.message ? error?.message : "Something went wrong");
            }).finally(() => {
                setIsLoading(false);
            });

    }
    const handelOnContactModel = () => {
        setContactModel(!contactModel);
    }
    return (
        <div className="lg:w-full">
            <div className="mx-5 my-2.5 py-2.5 shadow-lg border-2 bg-[#FFF] rounded-lg">
                <TableHeader headerImg={Task} headerLable="Tasks" headerBtnLable="Create Task" headerBtnOnClick={handelOnContactModel} deletBtnStatus={fieldStatus} isdelLoader={isLoading} handelOnDelete={handelOnDelete} />
                <div className="w-full px-5 gap-6 xl:h-full">
                    <div className={`flex ${isLoader ? 'w-[fit-content]' : 'w-full'} min-h-[72vh] xl:min-h-[73vh] xl:h-full  mx-auto ag-theme-alpine`}>
                        {isLoader ? (
                            <Loader size={10} />
                        ) : <div className='relative overflow-auto' style={{ width: "100%" }}>
                            <AgGridReact
                                ref={tableRef}
                                rowData={taskData?.tasks?.length > 0 ? taskData?.tasks : []}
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
            {
                contactModel && <CreateTask handelOnContactModel={handelOnContactModel} />
            }
        </div>
    )
}

export default page
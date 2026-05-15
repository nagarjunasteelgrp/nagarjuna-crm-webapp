'use client'
import * as React from 'react'
import Task from "../../assets/task.svg"
import { AgGridReact } from 'ag-grid-react';
import { CellClickedEvent, ColDef, SelectionChangedEvent } from 'ag-grid-community';
import { useRef, useState, useEffect } from 'react'
import TableHeader from '../component/TableHeader'
import { TaskRowData } from '../component/ContactType';
import { useAppDispatch, useAppSelector } from '@/lib/store';
import moment from 'moment';
import { dataFilter, downloadExcel, filterId } from '@/api/CommonData';
import { toast } from 'react-toastify';
import { getContactData } from '@/lib/features/contact/contactSlice';
import Loader from '../component/Loader';
import { getUser, roleWiseGetUser } from '@/lib/features/auth/authSlice';
import { deleteActivitiesData, getActivitiesData } from '@/lib/features/activities/activitiesSlice';

const initialColumnDefs: ColDef[] = [
    {
        field: 'empId', headerName: "Salesperson ID",
        minWidth: 250, maxWidth: 400,
        //checkboxSelection: true,
        //headerCheckboxSelection: true
    },
    {
        field: 'username', headerName: "User Name",
        minWidth: 250, maxWidth: 400,
    },
    {
        field: 'name', headerName: "Salesperson",
        minWidth: 250, maxWidth: 400,
    },
    {
        field: 'email', headerName: "Email",
        minWidth: 250, maxWidth: 400,

    },
    {
        field: 'mobile', headerName: "Phone Number",
        minWidth: 250, maxWidth: 650,
    },

];
const ActivitiesPage = ({ handelOnSet }: { handelOnSet: (id: number) => void }) => {

    const tableRef = useRef<any>(null);
    const [fieldStatus, setFieldStatus] = useState<Boolean>(true);
    const [selectedCell, setSelectedCell] = useState<any>([]);
    const [isLoading, setIsLoading] = useState<boolean>(false);
    const [columnDefs] = useState<ColDef[]>(initialColumnDefs);
    const [searchValue, setSearchValue] = useState<string>('');
    const dispatch = useAppDispatch()

    const { activitiesData, isLoader } = useAppSelector((state) => state?.activities)

    const { allUser } = useAppSelector((state) => state?.auth);

    useEffect(() => {
        dispatch(getActivitiesData())
        dispatch(roleWiseGetUser('salesperson'))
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

    const handleCellClicked = (param: CellClickedEvent<any, any>) => {
        if (param?.rowIndex !== null && param?.data !== undefined) {
            handelOnSet(param?.data?.id)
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
        dispatch(deleteActivitiesData(filterId(selectedCell))).unwrap().then((res: any) => {
            if (res) {
                toast.success(res?.data?.message ? res?.data?.message : "Activity Delete Successfully");
                dispatch(getActivitiesData())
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
    const handelOnSearch = (e: { target: { value: React.SetStateAction<string>; }; }) => {
        setSearchValue(e?.target.value)
    }

    const filteredActivities = React.useMemo(() => {
        // Memoize the result of dataFilter based on activitiesData and searchValue
        if (allUser?.users?.length > 0) {
            if (searchValue) {
                return dataFilter(
                    allUser?.users?.map((item: any) => ({
                        ...item
                    })),
                    searchValue,
                    ['empId', 'username', 'name', 'mobile', 'email']
                );
            } else {
                return allUser?.users;
            }
        } else {
            return [];
        }
    }, [allUser, searchValue]);


    const handelOnDownload = () => {
        const dataFilter = filteredActivities?.map((item: any) => {
            return {
                'Salesperson ID': item?.empId, 'User Name': item?.username, 'Salesperson': item?.name, 'Email': item?.email, 'Phone Number': item?.mobile,
            }
        })
        if (dataFilter?.length > 0) {
            downloadExcel(dataFilter, 'activities')
        }
    }

    const handelOnAllDownload = () => {
        const dataFilter = activitiesData?.activity?.map((item: any) => {
            return {
                'Dealer Name': item?.dealer?.companyName, 'Date & Time': moment(item?.createdAt).format("DD/MM/YYYY h:mm A"), 'Contact Type': item?.dealer?.contactType, 'Salesperson': item?.user?.name, 'Notes': item?.trackingNotes?.map((i: any, index: number) => {
                    return ((index + 1) + '.' + ' ' + i?.description
                    )
                })?.join(','), 'Latitude': item?.latitude, 'Longitude': item?.longitude, 'Location': item?.address
            }
        })
        if (dataFilter?.length > 0) {
            downloadExcel(dataFilter, 'all user activitie details')
        }
    }


    return (
        <div className="lg:w-full">
            <div className="mx-5 my-2.5 py-2.5 shadow-lg border-2 bg-[#FFF] rounded-lg">
                <TableHeader allDownload='All User Activities Download' handelOnAllDownload={handelOnAllDownload} handelOnDownload={handelOnDownload} deleteStatus={false} searchValue={searchValue} handelOnSearch={handelOnSearch} headerImg={Task} headerLable="Activities" deletBtnStatus={fieldStatus} isdelLoader={isLoading} handelOnDelete={handelOnDelete} />
                <div className="w-full px-5 gap-6 xl:h-full">
                    <div className={`flex ${isLoader ? 'w-[fit-content]' : 'w-full'} min-h-[72vh] xl:min-h-[73vh] xl:h-full  mx-auto ag-theme-alpine`}>
                        {isLoader ? (
                            <Loader size={10} />
                        ) : <div className='relative overflow-auto' style={{ width: "100%" }}>
                            <AgGridReact
                                ref={tableRef}
                                rowData={filteredActivities}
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
                                overlayNoRowsTemplate={'Activities data no found'}
                            />
                        </div>}
                    </div>
                </div>
            </div>
        </div>
    )
}

export default ActivitiesPage
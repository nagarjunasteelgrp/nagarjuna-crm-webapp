import { AgGridReact } from 'ag-grid-react'
import React, { useRef, useState } from 'react'
import { RelatedContactsRowData } from '../component/ContactType';
import { CellClickedEvent, ColDef, SelectionChangedEvent } from 'ag-grid-community';
import { useAppDispatch } from '@/lib/store';
import { deleteRelatedContactsData } from '@/lib/features/contact/contactSlice';
import { filterId } from '@/api/CommonData';
import { toast } from 'react-toastify';
import CreateRelatedContact from './CreateRelatedContact';
import { monthlyCollectionData } from '@/api/CommonData';

const initialColumnDefs: ColDef[] = [
    {
        field: 'month', headerName: "Month",
        minWidth: 220, maxWidth: 380,
        checkboxSelection: true,
        headerCheckboxSelection: true
    },
      {
        field: 'targetQuantity', headerName: "Target Quantity",
        minWidth: 200, maxWidth: 300,
    },
    {
        field: 'collectionTarget', headerName: "Collection Target",
        minWidth: 200, maxWidth: 300,
    },
    {
        field: 'collectedAmount', headerName: "Collected Amount",
        minWidth: 220, maxWidth: 380
    },
    {
        field: 'dueAmount', headerName: "Due Amount",
        minWidth: 350, maxWidth: 750, headerClass: "whitespace-normal",
        wrapText: true,
        autoHeight: true,
    },
];

const TargetSalesperson = () => {
    const tableRef = useRef<any>(null);
    const dispatch = useAppDispatch()
    const [contactModel, setContactModel] = useState<Boolean>(false);
    const [fieldStatus, setFieldStatus] = useState<Boolean>(true);
    const [selectedCell, setSelectedCell] = useState<any>([]);
    const [columnDefs] = useState<ColDef[]>(initialColumnDefs);
    // const { contact, isdelLoader } = useAppSelector((state) => state?.contact)
    //   const contact = staticContactGridData;
      const [rowData, setRowData] = useState(monthlyCollectionData);
    

    const handelOnDelete = () => {
        dispatch(deleteRelatedContactsData(filterId(selectedCell))).unwrap().then((res: any) => {
            if (res) {
                toast.success(res?.data?.message ? res?.data?.message : "Related Contact Delete Successfully");
                // dispatch(getSingleContact(contact?.id))
            }
        })
            .catch((err) => {
                const error = JSON.parse(err?.message)
                toast.error(error?.message ? error?.message : "Something went wrong");
            })

    }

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

    const handleCellClicked = (param: CellClickedEvent<RelatedContactsRowData, any>) => {
        if (param?.rowIndex !== null && param?.data !== undefined) {
            //setSelectedCell(param?.data)
            //handelOnSet(param?.rowIndex, [param?.data]);
        }
    }

    const gridOptions = {
        rowClass: 'custom-row-hover',
        // domLayout: 'autoHeight',
    };

    const onGridReady = (params: { api: any }) => {
        tableRef.current = params.api;
    };

    const handleSelectionChanged = (e: SelectionChangedEvent<RelatedContactsRowData>) => {
        const selectedData = e.api.getSelectedRows();
        if (selectedData.length > 0) {
            setSelectedCell(selectedData)
            setFieldStatus(false)
        } else {
            setFieldStatus(true)
            setSelectedCell([])
        }
    }

    const handelOnContactModel = () => {
        setContactModel(!contactModel);
    }

    return (
        <div>
            <div className="w-full px-5 gap-6 xl:h-full">
                {/* <div className="flex gap-6 justify-end mb-5">
                    <div className="w-24">
                        <SingleBtn name="Delete" disable={fieldStatus} loader={isdelLoader} color="red" onClick={handelOnDelete} />
                    </div>
                    <div className="w-44">
                        <SingleBtn name="Create Related Contact" bgcolor="sky" onClick={handelOnContactModel} />
                    </div>
                </div> */}
                <div className="flex w-full min-h-[40vh] xl:min-h-[50vh] xl:h-full mx-auto ag-theme-alpine overflow-auto ">
                    <div className='relative overflow-auto' style={{ width: "100%" }}>
                        <AgGridReact
                            ref={tableRef}
                            // rowData={contact?.relatedContacts?.length > 0 ? contact?.relatedContacts : []}
                            rowData={rowData}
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
                            overlayNoRowsTemplate={'Contacts data no found'}
                        />
                    </div>
                </div>
            </div>
            {contactModel && <CreateRelatedContact handelOnClose={handelOnContactModel} />}
        </div>
    )
}

export default TargetSalesperson
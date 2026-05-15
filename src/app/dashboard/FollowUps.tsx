import React, { useEffect, useState } from "react";
import Table from "../component/Table";
import { ColDef } from "ag-grid-community";
import { useAppDispatch, useAppSelector } from "@/lib/store";
import moment from "moment";
import { getFollowUps } from "@/lib/features/dashboard/dashboardSlice";
import CreateFollowUps from "./CreateFollowUps";

const FollowUps = ({ setSelectedCell }: { setSelectedCell: any }) => {
    const dispatch = useAppDispatch();
    const [updateData, setUpdateData] = useState(false)

    useEffect(() => {
        const data = { period: "today" }
        dispatch(getFollowUps(data));
    }, [dispatch]);


    const initialColumnDefs: ColDef[] = [
        {
            field: "dealerName",
            headerName: "Dealer Name",
            minWidth: 150,
            maxWidth: 200,
            checkboxSelection: true,
            headerCheckboxSelection: true,
            cellRenderer: (params: { data: any }) => {
                const data = params.data;
                return (
                    <div className="flex items-center gap-2 capitalize ">
                        {data?.dealerName ? data?.dealerName : "-"}
                    </div>
                );
            },
        },
        {
            field: "createdAt",
            headerName: "Created Date",
            minWidth: 190,
            maxWidth: 250,
            cellRenderer: (params: { data: any }) => {
                const data = params.data;
                return (
                    <div className="flex items-center gap-2 capitalize ">
                        {data?.createdAt
                            ? moment(data?.createdAt).format("DD/MM/YYYY hh:mm A")
                            : "-"}
                    </div>
                );
            },
        },
        {
            field: "followUpDate",
            headerName: "Follow-Up Date",
            minWidth: 190,
            maxWidth: 250,
            cellRenderer: (params: { data: any }) => {
                const data = params.data;
                return (
                    <div className="flex items-center gap-2 capitalize ">
                        {data?.followUpDate
                            ? moment.utc(data?.followUpDate).format("DD/MM/YYYY")
                            : "-"}
                    </div>
                );
            },
        },
        {
            field: "userName",
            headerName: "Salesperson Name",
            minWidth: 250,
            maxWidth: 300,
            cellRenderer: (params: { data: any }) => {
                const data = params.data;
                return (
                    <div className="flex items-center gap-2 capitalize ">
                        {data?.userName ? data?.userName : "-"}
                    </div>
                );
            },
        },
        {
            field: "status",
            headerName: "Status",
            minWidth: 150,
            maxWidth: 200,
            cellRenderer: (params: { data: any }) => {
                const data = params.data;
                return (
                    <div className="flex items-center gap-2 capitalize ">
                        {data?.status ? data?.status : "-"}
                    </div>
                );
            },
        },
        {
            field: "notes",
            headerName: "Notes",
            minWidth: 600,
            maxWidth: 700,
        }, {
            field: "status",
            headerName: "Action",
            minWidth: 100,
            maxWidth: 150,
            cellRenderer: (params: { data: any }) => {
                const data = params.data;
                return (
                    <div className="flex items-center gap-2 capitalize ">
                        <button onClick={() => setUpdateData(data)}>Edit</button>
                    </div>
                );
            },
        },

    ];
    const { followUpsData, loading, error } = useAppSelector((state) => state?.dashboard);

    if (loading === "pending") {
        return <div>Loading...</div>;
    }
    if (error) {
        return <div>Error: {error}</div>;
    }

    return (
        <div>
            <Table
                initialColumnDefs={initialColumnDefs}
                datas={followUpsData}
                noDataFoundMsg="Follow ups data not found"
                setSelectedCell={setSelectedCell}
            />

            {updateData && <CreateFollowUps updateData={updateData} onClose={() => setUpdateData(false)} />}
        </div>
    );
};

export default FollowUps;

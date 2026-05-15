// import React, { useEffect, useState } from "react";
// import Table from "../component/Table";
// import { useAppDispatch, useAppSelector } from "@/lib/store";
// import { deleteUser, getUsers } from "@/lib/features/dashboard/dashboardSlice";
// import { FaTrash } from "react-icons/fa";
// import UpdateUser from "./UpdateUser";

// const User = () => {
//   const dispatch = useAppDispatch();
//   const { users, loading, error } = useAppSelector((state) => state.dashboard);
//   const [selectedUser, setSelectedUser] = useState<any>(null);

//   useEffect(() => {
//     dispatch(getUsers());
//   }, [dispatch]);

//   const initialColumnDefs = [
//     { field: "empId", headerName: "ID", minWidth: 150, maxWidth: 200 },
//     { field: "name", headerName: "Name", minWidth: 210, maxWidth: 300 },
//     { field: "username", headerName: "Username", minWidth: 150, maxWidth: 200 },
//     { field: "mobile", headerName: "Mobile", minWidth: 150, maxWidth: 200 },
//     { field: "email", headerName: "Email", minWidth: 210, maxWidth: 300 },
//     { field: "role", headerName: "Role", minWidth: 150, maxWidth: 200 },
//     {
//       field: "manager.name",
//       headerName: "Manager",
//       minWidth: 210,
//       maxWidth: 300,
//     },
//   ];

//   const handleDelete = (id: number) => {
//     if (window.confirm("Are you sure you want to delete this user?")) {
//       dispatch(deleteUser(id));
//     }
//   };

//   const handleRowClick = (user: any) => {
//     setSelectedUser(user);
//   };

//   const handleCloseUpdate = () => {
//     setSelectedUser(null);
//   };

//   if (loading === "pending") {
//     return <div>Loading...</div>;
//   }

//   if (error) {
//     return <div>Error: {error}</div>;
//   }

//   return (
//     <div>
//       <Table
//         key="user-table"
//         initialColumnDefs={initialColumnDefs}
//         datas={users}
//         searchValue=""
//         noDataFoundMsg="No users found"
//         setSelectedCell={() => {}}
//         onRowClicked={handleRowClick}
//       />
//       {selectedUser && (
//         <UpdateUser user={selectedUser} onClose={handleCloseUpdate} />
//       )}
//     </div>
//   );
// };

// export default User;





import React, { useEffect, useState } from "react";
import Table from "../component/Table";
import { useAppDispatch, useAppSelector } from "@/lib/store";
import { deleteUser, getUsers } from "@/lib/features/dashboard/dashboardSlice";
import { dataFilter, downloadExcel } from "@/api/CommonData";
import { IoIosSearch } from "react-icons/io";
import Image from "next/image";
import Download from "../../assets/download.svg";
import { isManager } from "@/assets/utils/auth.util";

const User = ({ onRowClick }: { onRowClick: (user: any) => void }) => {
  const dispatch = useAppDispatch();
  const [searchValue, setSearchValue] = useState<string>("");
  const [selectedCell, setSelectedCell] = useState([])
  const { users, loading, error } = useAppSelector((state) => state.dashboard);

  useEffect(() => {
    dispatch(getUsers(isManager() ? isManager() : null));
  }, [dispatch]);

  const filteredActivities = React.useMemo(() => {
    // Memoize the result of dataFilter based on activitiesData and searchValue
    if (users?.length > 0) {
      if (searchValue) {
        return dataFilter(
          users,
          searchValue,
          ["username", "name", "email", "empId", "empmId", "slpId", "mobile"]
          // ["name"]
        );
      } else {
        return users;
      }
    } else {
      return [];
    }
  }, [users, searchValue]);

  const initialColumnDefs = [
    {
      field: "empId", headerName: "ID", minWidth: 150, maxWidth: 200,
      checkboxSelection: true,
      headerCheckboxSelection: true,
    },
    { field: "slpId", headerName: "Sales Employee Code", minWidth: 150, maxWidth: 200 },
    { field: "empmId", headerName: "Employee Master Code", minWidth: 150, maxWidth: 200 },
    { field: "name", headerName: "Name", minWidth: 210, maxWidth: 300 },
    { field: "username", headerName: "Username", minWidth: 150, maxWidth: 200 },
    { field: "mobile", headerName: "Mobile", minWidth: 150, maxWidth: 200 },
    { field: "email", headerName: "Email", minWidth: 210, maxWidth: 300 },
    { field: "role", headerName: "Role", minWidth: 150, maxWidth: 200 },
    { 
      field: "tags", 
      headerName: "Tags", 
      minWidth: 150, 
      maxWidth: 200,
      valueFormatter: (params: any) => {
        if (params.value && Array.isArray(params.value)) {
          return params.value.join(", ");
        }
        return "";
      }
    },
    {
      field: "manager.name",
      headerName: "Manager",
      minWidth: 210, maxWidth: 300,
    },
  ];

  const handleRowClickInternal = (user: any) => {
    onRowClick(user);
  };

  if (loading === "pending") {
    return <div>Loading...</div>;
  }

  if (error) {
    return <div>Error: {error}</div>;
  }

  const handelOnSearch = (e: {
    target: { value: React.SetStateAction<string> };
  }) => {
    setSearchValue(e?.target.value);
  };


  const handelOnDaynamicDownload = () => {
    const dataFilter = selectedCell?.map((item: any) => {
      return {
        "Employee Code(Id)": item?.empId,
        "Sales Employee Code": item?.slpId,
        "Employee Master Code": item?.empmId,
        Name: item?.name,
        Username: item?.username,
        Mobile: item?.mobile,
        Email: item?.email,
        Role: item?.role,
        Tags: item?.tags ? item.tags.join(", ") : "",
        Manager: item?.manager?.name,
      };
    });
    if (dataFilter?.length > 0) {
      downloadExcel(dataFilter, "Users List");
    }
  }


  return (
    <div>
      <div className="flex justify-between">
        <div className="w-72 relative mb-2">
          <IoIosSearch
            size={18}
            className="absolute top-2 left-2 text-[#969492]"
          />
          <input
            value={searchValue}
            onChange={handelOnSearch}
            type="search"
            className="block w-full h-8 rounded-md border border-[#969492] pl-8 p-1.5 text-gray-900"
            placeholder="Search"
          />
        </div>
        <button
          type="button"
          onClick={handelOnDaynamicDownload}
          disabled={selectedCell?.length > 0 ? false : true}
          className="inline-flex border px-3 gap-3 items-center py-1 mb-2 text-base font-normal text-[#181818] bg-transparent rounded-md"
        >
          <Image src={Download} alt="download icon" className="h-5 w-5" />
          Download
        </button>
      </div>
      <Table
        key="user-table"
        initialColumnDefs={initialColumnDefs}
        // datas={users}
        datas={filteredActivities}
        searchValue=""
        noDataFoundMsg="No users found"
        onRowClicked={handleRowClickInternal}
        setSelectedCell={setSelectedCell}
      />
    </div>
  );
};

export default User;
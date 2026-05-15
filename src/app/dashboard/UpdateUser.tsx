// import React, { useEffect, useState } from "react";
// import { useAppDispatch, useAppSelector } from "@/lib/store";
// import {
//   deleteUser,
//   getUsers,
//   updateUser,
// } from "@/lib/features/dashboard/dashboardSlice";
// import { toast } from "react-toastify";

// const UpdateUser = ({ user, onClose }: { user: any; onClose: () => void }) => {
//   const dispatch = useAppDispatch();
//   const users = useAppSelector((state) => state.dashboard.users);

//   const [formData, setFormData] = useState({
//     empId: user.empId || "",
//     name: user.name || "",
//     email: user.email || "",
//     mobile: user.mobile || "",
//     username: user.username || "",
//     role: user.role || "",
//     managerId: user.manager ? user.manager.id : "", // Assuming user.manager has an id field
//   });

//   useEffect(() => {
//     dispatch(getUsers());
//   }, [dispatch]);

//   const handleChange = (
//     e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
//   ) => {
//     setFormData({
//       ...formData,
//       [e.target.name]: e.target.value,
//     });
//   };

//   const handleSubmit = async (e: React.FormEvent) => {
//     e.preventDefault();
//     const { empId, ...userData } = formData;
//     // await dispatch(updateUser({ id: user.id, userData }));
//     dispatch(updateUser({ id: user.id, userData: formData }));
//     toast.success("User updated successfully!");
//     onClose();
//     dispatch(getUsers()); // Fetch updated user list after user update
//   };

//   const handleDelete = (id: number) => {
//     if (window.confirm("Are you sure you want to delete this user?")) {
//       dispatch(deleteUser(id));
//     }
//   };

//   const managerOptions = users.filter(
//     (user: { role: string }) => user.role === "manager"
//   );

//   return (
//     <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-50">
//       <div className="bg-white p-8 rounded-lg shadow-lg w-1/2">
//         <button onClick={onClose} className="text-black text-2xl float-right">
//           &times;
//         </button>
//         <form onSubmit={handleSubmit}>
//           <div className="grid grid-cols-2 gap-4">
//             <div>
//               <label htmlFor="name">Name</label>
//               <input
//                 type="text"
//                 name="name"
//                 id="name"
//                 onChange={handleChange}
//                 value={formData.name}
//                 className="border rounded-md w-full p-2"
//                 required
//               />
//             </div>
//             <div>
//               <label htmlFor="email">Email Id</label>
//               <input
//                 type="email"
//                 name="email"
//                 id="email"
//                 onChange={handleChange}
//                 value={formData.email}
//                 className="border rounded-md w-full p-2"
//                 required
//               />
//             </div>
//             <div>
//               <label htmlFor="mobile">Mobile Number</label>
//               <input
//                 type="text"
//                 name="mobile"
//                 id="mobile"
//                 onChange={handleChange}
//                 value={formData.mobile}
//                 className="border rounded-md w-full p-2"
//                 required
//               />
//             </div>
//             <div>
//               <label htmlFor="empId">Employee Id</label>
//               <input
//                 type="text"
//                 name="empId"
//                 id="empId"
//                 onChange={handleChange}
//                 value={formData.empId}
//                 className="border rounded-md w-full p-2"
//                 required
//               />
//             </div>
//             <div>
//               <label htmlFor="username">Username</label>
//               <input
//                 type="text"
//                 name="username"
//                 id="username"
//                 onChange={handleChange}
//                 value={formData.username}
//                 className="border rounded-md w-full p-2"
//                 required
//               />
//             </div>
//             <div>
//               <label htmlFor="role">Role</label>
//               <select
//                 name="role"
//                 id="role"
//                 onChange={handleChange}
//                 value={formData.role}
//                 className="border rounded-md w-full p-2"
//                 required
//               >
//                 <option value="">Select a role</option>
//                 <option value="admin">Admin</option>
//                 <option value="salesperson">Salesperson</option>
//                 <option value="manager">Manager</option>
//               </select>
//             </div>
//             <div>
//               <label htmlFor="managerId">Manager</label>
//               <select
//                 name="managerId"
//                 id="managerId"
//                 onChange={handleChange}
//                 value={formData.managerId}
//                 className="border rounded-md w-full p-2"
//                 required
//               >
//                 <option value="">Select a manager</option>
//                 {managerOptions.map((manager: { id: number; name: string }) => (
//                   <option key={manager.id} value={manager.id}>
//                     {manager.name}
//                   </option>
//                 ))}
//               </select>
//             </div>
//           </div>
//           <div className="mt-4 flex space-x-4 justify-end">
//             <button
//               type="submit"
//               className="btn text-white bg-blue-500 px-4 py-2 rounded-md"
//             >
//               Update
//             </button>
//             <button
//               type="button"
//               className="btn text-white bg-red-500 px-4 py-2 rounded-md"
//               onClick={handleDelete(user.id)}
//             >
//               Delete User
//             </button>
//           </div>
//         </form>
//       </div>
//     </div>
//   );
// };

// export default UpdateUser;





import React, { useEffect, useState } from "react";
import { useAppDispatch, useAppSelector } from "@/lib/store";
import {
  deleteUser,
  getUsers,
  updateUser,
  updateUserPassword,
} from "@/lib/features/dashboard/dashboardSlice";
import { toast } from "react-toastify";
import { isManager } from "@/assets/utils/auth.util";
import MultiSelectDropdown from "../component/MultiSelectDropdown";

const UpdateUser = ({ user, onClose }: { user: any; onClose: () => void }) => {
  const dispatch = useAppDispatch();
  const users = useAppSelector((state) => state.dashboard.users);

  const [formData, setFormData] = useState({
    empId: user.empId || "",
    name: user.name || "",
    email: user.email || "",
    mobile: user.mobile || "",
    username: user.username || "",
    role: user.role || "",
    empmId: user.empmId || "",
    slpId: user.slpId || "",
    passwordReset: "",
    managerId: user.manager ? user.manager.id : null, // Assuming user.manager has an id field
    tags: user.tags ? user.tags.map((tag: string) => ({ value: tag, lable: tag })) : [] as { value: string; lable: string }[],
  });

  useEffect(() => {
    dispatch(getUsers());
  }, [dispatch]);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const tagOptions = [
    { value: "NSPL", lable: "NSPL" },
    { value: "JSPL", lable: "JSPL" },
    { value: "MSPL_AP", lable: "MSPL_AP" },
    { value: "MSPL_TG", lable: "MSPL_TG" },
    { value: "MSPL", lable: "MSPL" }
  ];

  const handleTagChange = (selectedList: any) => {
    setFormData({
      ...formData,
      tags: selectedList
    });
  };

  // const handleSubmit = async (e: React.FormEvent) => {
  //   e.preventDefault();
  //   const { empId, ...userData } = formData;
  //   dispatch(updateUser({ id: user.id, userData: formData }));
  //   toast.success("User updated successfully!");
  //   onClose();
  //   dispatch(getUsers()); // Fetch updated user list after user update
  // };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      // Convert tags array of objects to array of strings
      const formDataWithTags = {
        ...formData,
        tags: formData.tags.map((tag: { value: string; lable: string }) => tag.value)
      };
      const { empId, ...userData } = formDataWithTags;
      await dispatch(updateUser({ id: user.id, userData: formDataWithTags })).unwrap();
      { formDataWithTags?.passwordReset && await dispatch(updateUserPassword({ userId: user.id, password: formDataWithTags?.passwordReset })); }
      toast.success("User updated successfully!");
      onClose();
      dispatch(getUsers());
    } catch (error: any) {
      toast.error(error?.message);
    }
  };

  const handleDelete = async (id: number) => {
    if (window.confirm("Are you sure you want to delete this user?")) {
      await dispatch(deleteUser(id));
      onClose();
      await dispatch(getUsers());
      toast.success("User deleted successfully ! ")
    }
  };

  const managerOptions = users.filter(
    (user: { role: string }) => user.role === "manager"
  );

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-50">
      <div className="bg-white p-8 rounded-lg shadow-lg w-1/2">
        <button onClick={onClose} className="text-black text-2xl float-right">
          &times;
        </button>
        <form onSubmit={handleSubmit}>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label htmlFor="name">Name</label>
              <input
                type="text"
                name="name"
                id="name"
                onChange={handleChange}
                value={formData.name}
                className="border rounded-md w-full p-2"
                required
              />
            </div>
            <div>
              <label htmlFor="email">Email Id</label>
              <input
                type="email"
                name="email"
                id="email"
                onChange={handleChange}
                value={formData.email}
                className="border rounded-md w-full p-2"
                required
              />
            </div>
            <div>
              <label htmlFor="mobile">Mobile Number</label>
              <input
                type="text"
                name="mobile"
                id="mobile"
                onChange={handleChange}
                value={formData.mobile}
                className="border rounded-md w-full p-2"
                required
              />
            </div>
            <div>
              <label htmlFor="empId">Employee Code</label>
              <input
                type="text"
                name="empId"
                id="empId"
                onChange={handleChange}
                value={formData.empId}
                className="border rounded-md w-full p-2"
                required
              />
            </div>
            <div>
              <label htmlFor="empmId">Employee Master Code</label>
              <input
                type="text"
                name="empmId"
                id="empmId"
                onChange={handleChange}
                value={formData.empmId}
                className="border rounded-md w-full p-2"
                required
              />
            </div>
            <div>
              <label htmlFor="slpId">Sales Employee Code</label>
              <input
                type="text"
                name="slpId"
                id="slpId"
                onChange={handleChange}
                value={formData.slpId}
                className="border rounded-md w-full p-2"
                required
              />
            </div>
            <div>
              <label htmlFor="username">Username</label>
              <input
                type="text"
                name="username"
                id="username"
                onChange={handleChange}
                value={formData.username}
                className="border rounded-md w-full p-2"
                required
              />
            </div>
            {isManager() ? <></> : <div>
              <label htmlFor="role">Role</label>
              <select
                name="role"
                id="role"
                onChange={handleChange}
                value={formData.role}
                className="border rounded-md w-full p-2"
                required
              >
                <option value="">Select a role</option>
                <option value="admin">Admin</option>
                <option value="salesperson">Salesperson</option>
                <option value="manager">Manager</option>
              </select>
            </div>}
            {/* <div>
              <label htmlFor="managerId">Manager</label>
              <select
                name="managerId"
                id="managerId"
                onChange={handleChange}
                value={formData.managerId}
                className="border rounded-md w-full p-2"
                required
              >
                <option value="">Select a manager</option>
                {managerOptions.map((manager: { id: number; name: string }) => (
                  <option key={manager.id} value={manager.id}>
                    {manager.name}
                  </option>
                ))}
              </select>
            </div> */}
            {isManager() ? <></> :
              formData.role == 'salesperson' ? (<div>
                <label htmlFor="managerId">Manager</label>
                <select
                  name="managerId"
                  id="managerId"
                  onChange={handleChange}
                  value={formData.managerId}
                  className="border rounded-md w-full p-2"
                  required
                >
                  <option value="">Select a manager</option>
                  {managerOptions.map((manager: { id: number; name: string }) => (
                    <option key={manager.id} value={manager.id}>
                      {manager.name}
                    </option>
                  ))}
                </select>
              </div>) : (" ")
            }

            {(user?.role === "manager" || user?.role === "salesperson" || user?.role === "admin") && <div>
              <label htmlFor="passwordReset">Password Reset</label>
              <input
                type="text"
                name="passwordReset"
                id="passwordReset"
                onChange={handleChange}
                value={formData.passwordReset}
                className="border rounded-md w-full p-2"
              />
            </div>}
            <div className="">
              <label htmlFor="tags">Tags</label>
              <MultiSelectDropdown
                data={tagOptions}
                onChange={handleTagChange}
                name="tags"
                value={formData.tags}
              />
            </div>
          </div>
          <div className="mt-4 flex space-x-4 justify-end">
            <button
              type="submit"
              className="btn text-white bg-blue-500 px-4 py-2 rounded-md"
            >
              Update
            </button>
            <button
              type="button"
              className="btn text-white bg-red-500 px-4 py-2 rounded-md"
              onClick={() => handleDelete(user.id)}
            >
              Delete User
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default UpdateUser;

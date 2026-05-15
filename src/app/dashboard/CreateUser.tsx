// import React, { useEffect, useState } from "react";
// import { useAppDispatch, useAppSelector } from "@/lib/store";
// import { getUsers, registerUser } from "@/lib/features/dashboard/dashboardSlice";
// import { toast } from "react-toastify";

// interface User {
//   id: number;
//   name: string;
// }

// const CreateUser = ({ onClose }: { onClose: () => void }) => {
//   const dispatch = useAppDispatch();
//   const users = useAppSelector((state) => state.dashboard.users); // Assuming this is where users are stored in your Redux state
//   const [formData, setFormData] = useState({
//     empId: "",
//     name: "",
//     email: "",
//     mobile: "",
//     username: "",
//     password: "",
//     role: "",
//     managerId: "", // Adding managerId to formData
//   });

//   useEffect(() => {
//     dispatch(getUsers());
//   }, [dispatch]);

//   const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
//     setFormData({
//       ...formData,
//       [e.target.name]: e.target.value,
//     });
//   };

//   const handleSubmit = async (e: React.FormEvent) => {
//     e.preventDefault();
//     await dispatch(registerUser(formData));
//     // toast.success("User created successfully !");
//     onClose();
//     dispatch(getUsers()); // Fetch updated user list after user creation
//   };

//   // Filter managers from users
//   const managerOptions: User[] = users.filter((user: { role: string; }) => user.role === "manager");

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
//               <label htmlFor="password">Password</label>
//               <input
//                 type="password"
//                 name="password"
//                 id="password"
//                 onChange={handleChange}
//                 value={formData.password}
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
//             {formData.role === 'salesperson' ?  ( <div>
//               <label htmlFor="managerId">Manager</label>
//               <select
//                 name="managerId"
//                 id="managerId"
//                 onChange={handleChange}
//                 value={formData.managerId}
//                 className="border rounded-md w-full p-2"
//               >
//                 <option value="">Select a manager</option>
//                 {managerOptions.map((manager) => (
//                   <option key={manager.id} value={manager.id}>
//                     {manager.name}
//                   </option>
//                 ))}
//               </select>
//             </div> ) : (" ") }

//           </div>
//           <div className="mt-4 flex justify-end">
//             <button
//               type="submit"
//               className="btn text-white bg-blue-500 px-4 py-2 rounded-md"
//             >
//               Submit
//             </button>
//           </div>
//         </form>
//       </div>
//     </div>
//   );
// };

// export default CreateUser;


import React, { useEffect, useState } from "react";
import { useAppDispatch, useAppSelector } from "@/lib/store";
import { getUsers, registerUser } from "@/lib/features/dashboard/dashboardSlice";
import { toast } from "react-toastify";
import { isManager } from "@/assets/utils/auth.util";
import MultiSelectDropdown from "@/app/component/MultiSelectDropdown";

interface User {
  id: number;
  name: string;
}

const CreateUser = ({ onClose }: { onClose: () => void }) => {
  const dispatch = useAppDispatch();
  const users = useAppSelector((state) => state.dashboard.users);
  const [loader, setLoader] = useState(false)
  const [formData, setFormData] = useState({
    empId: "",
    name: "",
    email: "",
    mobile: "",
    username: "",
    password: "",
    role: "",
    managerId: "",
    slpId: "",
    empmId: "",
    tags: [] as { value: string; lable: string }[]
  });

  useEffect(() => {
    dispatch(getUsers(isManager() ? isManager() : null));
  }, [dispatch]);

  useEffect(() => {
    setFormData({ ...formData, role: "salesperson", managerId: isManager() });
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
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

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoader(true)
    // Set managerId to null if the role is admin or manager
    const updatedFormData = {
      ...formData,
      managerId: formData.role === "admin" || formData.role === "manager" ? null : formData.managerId,
      // Convert tags array of objects to array of strings
      tags: formData.tags.map(tag => tag.value)
    };

    await dispatch(registerUser(updatedFormData)).unwrap().then((data: any) => {
      if (data) {
        toast.success("User created successfully!");
        onClose();
        dispatch(getUsers());
        setLoader(false)
      }
    }).catch((error: any) => {
      toast.error(error?.message);
      setLoader(false)
    }
    )
  };

  // Filter managers from users
  const managerOptions: User[] = users.filter((user: { role: string }) => user.role === "manager");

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
              <label htmlFor="empId">Sales Employee Code</label>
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
            <div>
              <label htmlFor="password">Password</label>
              <input
                type="password"
                name="password"
                id="password"
                onChange={handleChange}
                value={formData.password}
                className="border rounded-md w-full p-2"
                required
              />
            </div>
            {isManager() ?<></>: <div>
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
            {isManager() ? <></> : formData.role === "salesperson" && (
              <div>
                <label htmlFor="managerId">Manager</label>
                <select
                  name="managerId"
                  id="managerId"
                  onChange={handleChange}
                  value={formData.managerId}
                  className="border rounded-md w-full p-2"
                >
                  <option value="">Select a manager</option>
                  {managerOptions.map((manager) => (
                    <option key={manager.id} value={manager.id}>
                      {manager.name}
                    </option>
                  ))}
                </select>
              </div>
            )}
            
            <div className="">
              <label htmlFor="tags">Tags</label>
              <MultiSelectDropdown
                // lableValue="Select Tags"
                data={tagOptions}
                onChange={handleTagChange}
                name="tags"
                value={formData.tags}
              />
            </div>
          </div>
          <div className="mt-4 flex justify-end">
            <button
              type="submit"
              disabled={loader}
              className="btn text-white bg-blue-500 px-4 py-2 rounded-md"
            >
              Submit
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default CreateUser;

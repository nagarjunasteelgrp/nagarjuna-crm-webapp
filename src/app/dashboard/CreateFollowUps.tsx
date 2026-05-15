
import React, { useEffect, useMemo, useState } from "react";
import { useAppDispatch, useAppSelector } from "@/lib/store";
import { createFollowUps, getFollowUps, getUsers, registerUser, updateFollowUps } from "@/lib/features/dashboard/dashboardSlice";
import { toast } from "react-toastify";
import { getContactData } from "@/lib/features/contact/contactSlice";

interface User {
    id: number;
    name: string;
}

const CreateFollowUps = ({ updateData, onClose }: { updateData?: any, onClose: () => void }) => {
    const dispatch = useAppDispatch();
    const users = useAppSelector((state) => state.dashboard.users);
    const [loader, setLoader] = useState(false)
    const [formData, setFormData] = useState<any>({});
    const [validationErrors, setValidationErrors] = useState<{ [key: string]: string }>({});

    const { ContactData } = useAppSelector((state) => state?.contact)
    useMemo(() => {
        setFormData({
            id: updateData?.id,
            dealerId: updateData?.dealerId,
            userId: updateData?.userId,
            followUpDate: updateData?.followUpDate,
            status: updateData?.status,
            notes: updateData?.notes,
        })
    }, [updateData])

    const validateField = () => {
        let formValid = true;
        const newError: any = {};

        if (!formData?.status) {
            formValid = false
            newError["status"] = "Status is required.";
        } if (!formData?.dealerId) {
            formValid = false
            newError["dealerId"] = "Dealer Name is required.";
        } if (!formData?.userId) {
            formValid = false
            newError["userId"] = "Salesperson Name is required.";
        } if (!formData?.followUpDate) {
            formValid = false
            newError["followUpDate"] = "Follow-Up Date is required.";
        }

        setValidationErrors(newError);
        return formValid;
    };

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        setFormData({
            ...formData,
            [name]: value,
        });

        // Update validation errors
        setValidationErrors({
            ...validationErrors,
            [name]: "",
        });
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (validateField()) {
            setLoader(true)
            // Set managerId to null if the role is admin or manager

            if (formData?.id) {
                await dispatch(updateFollowUps(formData)).unwrap().then((data: any) => {
                    if (data) {
                        toast.success("follow Up update successfully!");
                        const data ={}
                        dispatch(getFollowUps(data));
                        onClose();
                        setLoader(false)
                    }
                }).catch((error: any) => {
                    toast.error(error?.message);
                    setLoader(false)
                }
                )
            } else {
                await dispatch(createFollowUps(formData)).unwrap().then((data: any) => {
                    if (data) {
                        const data ={}
                        dispatch(getFollowUps(data));
                        toast.success("follow Up create successfully!");
                        onClose();
                        setLoader(false)
                    }
                }).catch((error: any) => {
                    toast.error(error?.message);
                    setLoader(false)
                }
                )
            }
            // toast.success("User created successfully!");
        }
    };

    // Filter managers from users
    const salespersonOptions: User[] = users.filter((user: { role: string }) => user.role === "salesperson");
    const managerOptions: User[] = ContactData?.contacts?.map((user: { id: string; personName: string }) => ({
        id: user?.id,
        name: user?.personName,
    }));

    useMemo(() => {
        if (formData?.userId) {
            setFormData({
                ...formData,
                ["dealerId"]: "",
            });
            dispatch(getContactData(`userId=${formData?.userId}`));
        } else if (updateData?.userId) {
            dispatch(getContactData(`userId=${updateData?.userId}`));

        }
    }, [formData?.userId, updateData?.userId]);

    return (
        <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-50">
            <div className="bg-white p-8 rounded-lg shadow-lg w-1/2">
                <button onClick={onClose} className="-mt-5 -mr-4 text-black text-2xl float-right">
                    &times;
                </button>
                <form onSubmit={handleSubmit}>
                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label htmlFor="userId">Salesperson Name</label>
                            <select
                                name="userId"
                                id="userId"
                                onChange={handleChange}
                                value={formData.userId}
                                className={`border rounded-md w-full p-2 ${validationErrors.userId ? "border-red-500" : ""}`}
                            >
                                <option value="">Select salesperson</option>
                                {salespersonOptions?.map((manager) => (
                                    <option key={manager.id} value={manager.id}>
                                        {manager.name}
                                    </option>
                                ))}
                            </select>
                            {validationErrors.userId && <p className="text-red-500 text-sm">{validationErrors.userId}</p>}
                        </div>
                        <div>
                            <label htmlFor="dealerId">Dealer Name</label>
                            <select
                                name="dealerId"
                                id="dealerId"
                                onChange={handleChange}
                                value={formData.dealerId}
                                className={`border rounded-md w-full p-2 ${validationErrors.dealerId ? "border-red-500" : ""}`}
                            >
                                <option value="">Select dealer</option>
                                {managerOptions?.map((manager) => (
                                    <option key={manager.id} value={manager.id}>
                                        {manager.name}
                                    </option>
                                ))}
                            </select>
                            {validationErrors.dealerId && <p className="text-red-500 text-sm">{validationErrors.dealerId}</p>}
                        </div>

                        <div>
                            <label htmlFor="followUpDate">Follow-Up Date</label>
                            <input
                                type="date"
                                name="followUpDate"
                                id="followUpDate"
                                onChange={handleChange}
                                value={formData.followUpDate}
                                className={`border rounded-md w-full p-2 ${validationErrors.followUpDate ? "border-red-500" : ""}`}
                            />
                            {validationErrors.followUpDate && <p className="text-red-500 text-sm">{validationErrors.followUpDate}</p>}
                        </div>
                        <div>
                            <label htmlFor="status">Status</label>
                            <select
                                name="status"
                                id="status"
                                onChange={handleChange}
                                value={formData.status}
                                className={`border rounded-md w-full p-2 ${validationErrors.status ? "border-red-500" : ""}`}
                            >
                                <option value="">Select status</option>
                                <option value="pending">Pending</option>
                                <option value="done">Done</option>
                            </select>
                            {validationErrors.status && <p className="text-red-500 text-sm">{validationErrors.status}</p>}
                        </div>

                        {/* {formData.role === "salesperson" && (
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
                        )} */}
                    </div>
                    <div className="grid grid-cols-1 gap-4 mt-3">
                        <div>
                            <label htmlFor="notes">Notes</label>
                            <textarea
                                name="notes"
                                id="notes"
                                onChange={handleChange}
                                value={formData.notes}
                                className="border rounded-md w-full p-2"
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

export default CreateFollowUps;
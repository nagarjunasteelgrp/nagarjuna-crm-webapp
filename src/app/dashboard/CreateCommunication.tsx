import React, { useState } from "react";
import SingleSelece from "../component/SingleSelece";
import { HostItem, CommunicationData, CommunicationView } from "../component/ContactType";
import { useAppDispatch, useAppSelector } from "@/lib/store";
import { toast } from "react-toastify";
import {
  createCommunication,
  getCommunication,
} from "@/lib/features/dashboard/dashboardSlice";
import CustomInput from "../component/CustomInput";
import MultiSelectDropdown from "../component/MultiSelectDropdown";
import CustomModel from "../component/CustomModel";
import NotificationIcon from "../../assets/notification.svg";
import { isManager } from "@/assets/utils/auth.util";

const CreateCommunication = ({
  handelOnTask,
}: {
  handelOnTask?: () => void;
}) => {
  const [taskData, setTaskData] = useState<CommunicationData>(CommunicationView);
  const [error, setError] = useState<CommunicationData>(CommunicationView);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const dispatch = useAppDispatch();

  const TitleTypeData: HostItem[] = [
    { value: "meeting", lable: "Meeting" },
    { value: "announcement", lable: "Announcement" },
  ];

  const { allUser } = useAppSelector((state) => state?.auth);

  const Recipients: HostItem[] = allUser?.users?.filter((i: any) => (isManager() ? i?.role === "salesperson" && i?.managerId === isManager() : i?.role !== "admin"))?.map(
    (item: { name: any; id: any }) => {
      return { lable: item?.name, value: item?.id };
    }
  );

  const handelOnChange = (
    e: { target: { name: String; value: String } },
    name1?: any
  ) => {
    if (name1) {
      setTaskData({ ...taskData, [`${name1}`]: e });
      setError({ ...error, [`${name1}`]: "" });
    } else {
      const { name, value } = e.target;
      setTaskData({ ...taskData, [`${name}`]: value });
      setError({ ...error, [`${name}`]: "" });
    }
  };

  const vaidation = () => {
    let formValid = true;
    const newError: any = {};

    if (!taskData?.title?.trim()) {
      formValid = false;
      newError["title"] = "Please select title";
    }
    if (!taskData?.titleType?.trim()) {
      formValid = false;
      newError["titleType"] = "Please select titleType";
    }
    if (!(taskData?.recipients?.length > 0)) {
      formValid = false;
      newError["recipients"] = "Please select recipients";
    }
    if (!taskData?.description?.trim()) {
      formValid = false;
      newError["description"] = "Please enter description";
    }

    setError(newError);
    return formValid;
  };

  const handelOnSend = () => {
    if (vaidation()) {
      setIsLoading(true);
      const data = {
        userIds: taskData?.recipients?.map((item: any) => {
          return item?.value;
        }),
        title: taskData?.title,
        titleType: taskData?.titleType,
        description: taskData?.description,
      };
      dispatch(createCommunication(data))
        .unwrap()
        .then((res: any) => {
          if (res?.status === 201) {
            toast.success(
              res?.data?.message
                ? res?.data?.message
                : "Communication Create Successfully"
            );
            dispatch(getCommunication());
            handelOnTask && handelOnTask();
          }
        })
        .catch((err: any) => {
          const error = JSON.parse(err?.message);
          toast.error(error?.message ? error?.message : "Something went wrong");
        })
        .finally(() => {
          setIsLoading(false);
        });
    }
  };

  return (
    <div>
      <CustomModel
        onSave={handelOnSend}
        isLoading={isLoading}
        onCancel={handelOnTask}
        lable="Notification"
        headerImg={NotificationIcon}
      >
        <div className="grid gap-8 mb-8 py-2">
          <CustomInput
            name="title"
            value={taskData?.title}
            onChange={handelOnChange}
            lableValue="Title"
            error={error?.title}
            placeholder="Select Title"
            typeValue="text"
          />
          <SingleSelece
            name="titleType"
            lableValue="Title Type"
            onChange={handelOnChange}
            value={taskData?.titleType}
            data={TitleTypeData}
            error={error?.titleType}
          />
          <MultiSelectDropdown
            onChange={(e) => handelOnChange(e, "recipients")}
            value={taskData?.recipients}
            name="recipients"
            lableValue="Recipients"
            data={Recipients}
          />
          {/* <SingleSelece
          name="recipients"
          lableValue="Recipients"
          onChange={handelOnChange}
          value={taskData?.recipients}
          data={CallTypeData}
          error={error?.recipients}
        /> */}
          <div className="w-full min-w-[200px]">
            <label className="font-medium text-base text-[#A8C6DF]">
              Description{" "}
              {error?.description && (
                <span className="text-red-500 text-sm mt-1">
                  {error?.description}
                </span>
              )}
            </label>
            <textarea
              placeholder="Details about event"
              rows={2}
              name="description"
              value={taskData?.description}
              onChange={(e) => handelOnChange(e)}
              className="h-full text-lg w-full border-b border-[#0003] -mt-2 bg-transparent pt-4 pb-1.5 font-sans font-semibold text-blue-gray-700 outline outline-0 transition-all placeholder-shown:border-blue-gray-200 focus:border-gray-900 focus:outline-0"
            />
          </div>
        </div>
      </CustomModel>
    </div>
  );
};

export default CreateCommunication;

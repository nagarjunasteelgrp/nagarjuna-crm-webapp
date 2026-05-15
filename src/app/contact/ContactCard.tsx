import React from "react";
import Card from "../component/Card";

const ContactCard = ({ data }: { data: any }) => {
  return (
    <>
      {data?.length > 0 ? (
        <div className="flex w-full flex-wrap gap-2 h-auto self-start">
          {data?.map((item: any) => {
            return <Card item={item} />;
          })}
        </div>
      ) : (
        <div className="flex justify-center h-[70vh] w-full flex-wrap gap-2 items-center">Contact data not found</div>
      )}
    </>
  );
};
export default ContactCard;

import Image from "next/image";
import React from "react";
import Company from "../../assets/company.svg";
import {
  MdMailOutline,
  MdOutlineCall,
  MdOutlinePerson,
  MdPeopleOutline,
} from "react-icons/md";

const Card = ({ item }: { item?: any }) => {
  const { companyName, contactType, user, personName, phone, email, displayPicture } = item;
  return (
    <div className="w-[300px] xl:w-[330px] 2xl:w-[360px] shadow-lg border rounded-lg h-56">
      <div className="flex gap-2 border-b px-2 py-3">
        <Image src={displayPicture ? displayPicture : Company} alt="Company" width={40} height={40}/>
        {/* <Image src={Company} alt="Company" width={35} height={25}/> */}
        <div>
          <h2 className="font-semibold text-base text-sky-600 leading-5">
            {companyName}
          </h2>
          <p className="font-normal text-base text-black">{contactType}</p>
        </div>
      </div>
      <div className="px-2 py-2.5 grid gap-2">
        <div className="flex gap-1 items-center">
          <MdOutlinePerson size={25} />
          <span className="text-sm font-normal text-black">{user?.name}</span>
        </div>
        <div className="flex gap-1 items-center">
          <MdOutlineCall size={25} />
          <span className="text-sm font-normal text-black">{phone}</span>
        </div>
        <div className="flex gap-1 items-center">
          <MdMailOutline size={25} />
          <span className="text-sm font-normal text-black">{email}</span>
        </div>
        <div className="flex gap-1 items-center">
          <MdPeopleOutline size={25} />
          <span className="text-sm font-normal text-black">{personName}</span>
        </div>
      </div>
    </div>
  );
};

export default Card;

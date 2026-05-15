import Image from "next/image";
import React, { useEffect, useRef, useState } from "react";
import { IoIosSearch } from "react-icons/io";
import SingleBtn from "./SingleBtn";
import Table from "../../assets/table.svg";
import WhiteTable from "../../assets/whiteTable.svg";
import Card from "../../assets/layout_card.svg";
import Targets from "../../assets/target.svg";
import Targets1 from "../../assets/target1.svg";
import WhiteCard from "../../assets/white_layout_card.svg";
import Download from "../../assets/download.svg";
import SearchableDropdown from "./SearchableDropdown";
import Down_Icon from "../../assets/downarrow.svg";
import { MdOutlineArrowBackIosNew } from "react-icons/md";
import { useOnClickOutsideMultiple } from "@/api/CommonData";
import CustomInput from "./CustomInput";
import { DateRangePicker } from 'react-date-range';
import CustomModel from "./CustomModel";

const TableHeader = ({
  isLoader = false,
  headerFilter = false,
  handelOnDateFilter,
  headerAction = false,
  deleteStatus = true,
  handelOnAllDownload,
  allDownload,
  searchValue = "",
  handelOnSearch,
  handelOnDownload,
  headerImg,
  placeholder,
  headerLable,
  headerBtnLable,
  dropDownValue,
  dropDownView = false,
  dropDownOption,
  dropDownOnChange,
  handelOnDelete,
  handelOnBulkUpdate,
  headerBtnOnClick,
  deletBtnStatus = false,
  isdelLoader = false,
  back = false,
  handelOnBack,
  handelOnDaynamicDownload,
  headerFilterType = false,
  cardView = false,
  TargetsView = false,
  bulkUpdateBtn = false,
  setTrackingType,
  trackingType,
  active,
  target,
  setTarget,
  setActive,
  dateKey,
}: {
  searchValue?: string;
  dropDownValue?: any;
  dropDownOption?: any;
  headerImg: any;
  placeholder?: string;
  headerLable: String;
  headerBtnLable?: String;
  dropDownOnChange?: (e: any) => void;
  headerBtnOnClick?: () => void;
  handelOnDelete?: () => void;
  handelOnBulkUpdate?: () => void;
  dropDownView?: boolean;
  deletBtnStatus?: Boolean;
  isdelLoader?: boolean;
  back?: boolean;
  handelOnBack?: () => void;
  handelOnSearch?: (e: any) => void;
  deleteStatus?: boolean;
  handelOnDownload?: (i?: string) => void;
  handelOnAllDownload?: () => void;
  allDownload?: string;
  headerAction?: boolean;
  headerFilter?: boolean;
  handelOnDaynamicDownload?: (e: number, i?: string) => void;
  handelOnDateFilter?: (date: string) => void;
  setTrackingType?: any;
  trackingType?: string;
  isLoader?: boolean;
  headerFilterType?: boolean;
  cardView?: boolean;
  TargetsView?: boolean;
  bulkUpdateBtn?: boolean;
  setActive?: any;
  setTarget?: any;
  active?: string;
  target?: string;
  dateKey?: string;
}) => {
  const actionbtn = useRef<HTMLDivElement>(null);
  const filterbtn = useRef<HTMLDivElement>(null);
  const calenderbtn = useRef<HTMLDivElement>(null);
  const filterDatabtn = useRef<HTMLDivElement>(null);
  const [filter, setFilter] = useState<boolean>(false);
  const [filterData, setFilterData] = useState<boolean>(false);
  const [action, setAction] = useState<boolean>(false);
  const [dateView, setDateView] = useState<boolean>(false);
  const [date, setDate] = useState<string | number | undefined>();
  const [selectionRange, setSelectionRange] = useState<any>({
    startDate: new Date(),
    endDate: new Date(),
    key: 'selection',
  });

  const handelonChange = (data: string) => {
    setActive(data);
    if(setTarget){
      setTarget(data);
    }
  };

  useEffect(() => {
    if (dateKey) {
      setDate(dateKey)
    }
  }, [dateKey, dropDownValue])


  const handleClickOutside = (event: MouseEvent | TouchEvent) => {
    setAction(false);
    setFilter(false);
    setFilterData(false);
    setDateView(false);
  };

  useOnClickOutsideMultiple(
    [actionbtn, filterbtn, filterDatabtn, calenderbtn],
    handleClickOutside
  );

  const handelOnDownloads = (i?: string) => {
    if (handelOnDownload) {
      handelOnDownload(i);
      setAction(false);
    }
  };
  const handelOnMonthDownloads = (i?: string) => {
    if (handelOnDaynamicDownload) {
      handelOnDaynamicDownload(1, i);
      setAction(false);
    }
  };
  const handelOnQuaterDownloads = (i?: string) => {
    if (handelOnDaynamicDownload) {
      handelOnDaynamicDownload(3, i);
      setAction(false);
    }
  };
  const handelOnYearDownloads = (i?: string) => {
    if (handelOnDaynamicDownload) {
      handelOnDaynamicDownload(12, i);
      setAction(false);
    }
  };

  const handelonFilter = (date: string) => {
    if (handelOnDateFilter) {
      handelOnDateFilter(date);
      setDate(date);
      setFilter(false);
      if (date?.length < 3) {
        setDateView(false);
      }
    }
  };
  const handelOnChange = (e: any) => {
    setDate(e?.target?.value);
    setTarget(e?.target?.value);
    handelonFilter(e?.target?.value);
  };


  const handleSelect = (ranges: any) => {
    setSelectionRange(ranges.selection)
  }

  const handleApply = () => {
    if (selectionRange) {
      handelonFilter(selectionRange)
      setDateView(false);
      setSelectionRange({
        startDate: new Date(),
        endDate: new Date(),
        key: 'selection',
      })
    }
  }

  return (
    <div>
      <div className="flex justify-between items-center px-5 py-2">
        <div className="flex gap-3 items-center">
          {back && (
            <div className="cursor-pointer" onClick={handelOnBack}>
              <MdOutlineArrowBackIosNew size={25} />
            </div>
          )}
          <Image src={headerImg} alt="Contact icon" />
          <h2 className="text-2xl text-[#032D60] font-medium">{headerLable}</h2>
        </div>
        {headerBtnLable && (
          <button
            onClick={headerBtnOnClick}
            className="flex px-4 h-8 justify-center rounded-lg bg-[#0176D3] p-1 text-sm font-normal leading-6 text-white"
          >
            {headerBtnLable}
          </button>
        )}
      </div>
      <div className="flex flex-wrap justify-between items-center px-5 py-2">
        <div className="flex flex-wrap gap-3 items-center">
          <div className="w-72 relative">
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

          {cardView && (
            <div className="inline-flex rounded-md shadow-sm" role="group">
              <button
                onClick={() => handelonChange("table")}
                type="button"
                className={`inline-flex gap-2 items-center px-4 py-2 text-sm font-normal border border-[#747474] rounded-s-lg focus:border-transparent' transition duration-700 ${active === "table"
                  ? "bg-[#0176D3] text-[#FFFFFF]"
                  : "text-gray-900 bg-transparent"
                  }`}
              >
                <Image
                  src={active === "table" ? WhiteTable : Table}
                  alt="table icon"
                />
                Table
              </button>
              <button
                onClick={() => handelonChange("card")}
                type="button"
                className={`inline-flex gap-2 items-center px-4 py-2 text-sm font-normal border border-[#747474] rounded-e-lg transition duration-700 ${active === "card"
                  ? "bg-[#0176D3] text-[#FFFFFF]"
                  : "text-gray-900 bg-transparent"
                  }`}
              >
                {/* hover color */}
                {/* hover:bg-[#0176D3] hover:text-white focus:bg-[#0176D3] focus:text-white focus:border-transparent */}
                <Image
                  src={active === "card" ? WhiteCard : Card}
                  alt="Card icon"
                />
                Card
              </button>
            </div>
          )}
          {TargetsView && (
            <div className="inline-flex rounded-md shadow-sm" role="group">
              <button
                onClick={() => handelonChange("table")}
                type="button"
                className={`inline-flex gap-2 items-center px-4 py-2 text-sm font-normal border border-[#747474] rounded-s-lg focus:border-transparent' transition duration-700 ${active === "table"
                  ? "bg-[#0176D3] text-[#FFFFFF]"
                  : "text-gray-900 bg-transparent"
                  }`}
              >
                <Image
                  src={target === "table" ? WhiteTable : Table}
                  alt="table icon"
                />
                Table
              </button>
              <button
                onClick={() => handelonChange("card")}
                type="button"
                className={`inline-flex gap-2 items-center px-4 py-2 text-sm font-normal border border-[#747474] rounded-e-lg transition duration-700 ${active === "card"
                  ? "bg-[#0176D3] text-[#FFFFFF]"
                  : "text-gray-900 bg-transparent"
                  }`}
              >
                {/* hover color */}
                {/* hover:bg-[#0176D3] hover:text-white focus:bg-[#0176D3] focus:text-white focus:border-transparent */}
                <Image
                  src={target === "card" ? Targets : Targets1}
                  alt="Card icon"
                />
                Card
              </button>
            </div>
          )}
          <div>
            {dropDownView && (
              <SearchableDropdown
                placeholder={placeholder}
                options={dropDownOption}
                selectedVal={dropDownValue}
                handleChange={(e: any) => {
                  dropDownOnChange && dropDownOnChange(e);
                  setDate("");
                }}
              />
            )}
          </div>

          {headerFilterType && (
            <div ref={filterDatabtn} className="relative">
              <button
                onClick={() => setFilterData(!filterData)}
                disabled={isLoader}
                className="flex items-center gap-2 px-4 h-8 justify-center rounded-md border border-neutral-400 p-1 text-sm font-normal leading-6 "
              >
                {trackingType === "all"
                  ? "All"
                  : trackingType === "auto"
                    ? "Auto"
                    : "Captured"}{" "}
                <Image src={Down_Icon} alt="down arrow" />
              </button>
              {filterData && (
                <div className="z-10 absolute right-0 top-9 bg-white divide-y-2 divide-neutral-400 border border-neutral-400 shadow w-24">
                  <ul
                    className="text-sm text-gray-700"
                    aria-labelledby="dropdownMenuIconHorizontalButton"
                  >
                    <li
                      className={`border-b border-b-neutral-300 cursor-pointer py-2`}
                      onClick={() => {
                        setTrackingType("all");
                        setFilterData(!filterData);
                      }}
                    >
                      <span className="px-3">All</span>
                    </li>
                    <li
                      className={`border-b border-b-neutral-300 cursor-pointer py-2`}
                      onClick={() => {
                        setTrackingType("auto");
                        setFilterData(!filterData);
                      }}
                    >
                      <span className="px-3">Auto</span>
                    </li>
                    <li
                      className={`border-b border-b-neutral-300 cursor-pointer py-2`}
                      onClick={() => {
                        setTrackingType("captured");
                        setFilterData(!filterData);
                      }}
                    >
                      <span className="px-3">Captured</span>
                    </li>
                  </ul>
                </div>
              )}
            </div>
          )}

          {headerFilter && (
            <div ref={filterbtn} className="relative">
              <button
                onClick={() => setFilter(!filter)}
                disabled={isLoader}
                className="flex items-center gap-2 px-4 h-8 justify-center rounded-md border border-neutral-400 p-1 text-sm font-normal leading-6 "
              >
                {date == '12'
                  ? "Year"
                  : date == '3'
                    ? "Quarter"
                    : date == '1'
                      ? "Month"
                      : date
                        ? "Date"
                        : "Filter"}{" "}
                <Image src={Down_Icon} alt="down arrow" />
              </button>
              {dateView && <div ref={calenderbtn} className="mt-2 z-50 -left-36 absolute bg-white">
                <DateRangePicker
                  ranges={[selectionRange]}
                  onChange={handleSelect}
                />
                <div className="flex justify-end mb-2 mx-2">
                  <div className="w-20">
                    <SingleBtn
                      name="Apply"
                      color="sky"
                      onClick={handleApply}
                    />
                  </div>
                </div>
              </div>}
              {filter && (
                <div className="z-10 absolute right-0 top-9 bg-white divide-y-2 divide-neutral-400 border border-neutral-400 shadow w-24">
                  <ul
                    className="text-sm text-gray-700"
                    aria-labelledby="dropdownMenuIconHorizontalButton"
                  >
                    <li
                      className={`border-b border-b-neutral-300 cursor-pointer py-2`}
                      onClick={() => {
                        setDateView(!dateView);
                        setFilter(!filter);
                        setDate("date");
                      }}
                    >
                      <span className="px-3">Date</span>
                    </li>
                    <li
                      className={`border-b border-b-neutral-300 cursor-pointer py-2`}
                      onClick={() => handelonFilter("1")}
                    >
                      <span className="px-3">Month</span>
                    </li>
                    <li
                      className={`border-b border-b-neutral-300 cursor-pointer py-2`}
                      onClick={() => handelonFilter("3")}
                    >
                      <span className="px-3">Quarter</span>
                    </li>
                    <li
                      className={`border-b border-b-neutral-300 cursor-pointer py-2`}
                      onClick={() => handelonFilter("12")}
                    >
                      <span className="px-3">Year</span>
                    </li>
                  </ul>
                </div>
              )}
            </div>
          )}

          {/* {dateView && (
            <div className="mt-2">
              <CustomInput
                placeholder="Data"
                typeValue="date"
                value={date}
                onChange={handelOnChange}
              />
            </div>
          )} */}


        </div>
        <div className="flex items-center gap-5">
          {bulkUpdateBtn && (
            <div className="w-40">
              <SingleBtn
                name="BulkUpdate/Mapping"
                color="sky"
                disable={deletBtnStatus}
                onClick={handelOnBulkUpdate}
              />
            </div>
          )}
          {deleteStatus && (
            <div className={`${isdelLoader ? "w-24" : "w-20"}`}>
              <SingleBtn
                name="Delete"
                color="red"
                disable={deletBtnStatus}
                loader={isdelLoader}
                onClick={handelOnDelete}
              />
            </div>
          )}
          {allDownload && (
            <button
              type="button"
              onClick={handelOnAllDownload}
              className="inline-flex gap-3 items-center py-2 text-base font-normal text-[#181818] bg-transparent "
            >
              <Image src={Download} alt="download icon" />
              {allDownload}
            </button>
          )}
          {headerAction ? (
            <div ref={actionbtn} className="relative">
              <button
                onClick={() => setAction(!action)}
                className="flex items-center gap-2 px-4 h-8 justify-center rounded-md border border-neutral-400 p-1 text-sm font-normal leading-6 "
              >
                {"Actions"} <Image src={Down_Icon} alt="down arrow" />
              </button>
              {action && (
                <div className="z-10 absolute right-0 top-9 bg-white divide-y-2 divide-neutral-400 border border-neutral-400 shadow w-44">
                  <ul
                    className="text-sm text-gray-700"
                    aria-labelledby="dropdownMenuIconHorizontalButton"
                  >
                    <li
                      className={`border-b border-b-neutral-300 cursor-pointer`}
                      onClick={() => handelOnDownloads()}
                    >
                      <span className="flex px-3 py-2 gap-2">
                        <Image
                          src={Download}
                          alt="download icon"
                          className="h-5 w-5"
                        />
                        Download
                      </span>
                    </li>
                    <li
                      className={`border-b border-b-neutral-300 cursor-pointer`}
                      onClick={() => handelOnYearDownloads()}
                    >
                      <span className="flex px-3 py-2 gap-2">
                        <Image
                          src={Download}
                          alt="download icon"
                          className="h-5 w-5"
                        />
                        Year Download
                      </span>
                    </li>
                    <li
                      className={`border-b border-b-neutral-300 cursor-pointer`}
                      onClick={() => handelOnQuaterDownloads()}
                    >
                      <span className="flex px-3 py-2 gap-2">
                        <Image
                          src={Download}
                          alt="download icon"
                          className="h-5 w-5"
                        />
                        Quarter Download
                      </span>
                    </li>
                    <li
                      className={`border-b border-b-neutral-300 cursor-pointer`}
                      onClick={() => handelOnMonthDownloads()}
                    >
                      <span className="flex px-3 py-2 gap-2">
                        <Image
                          src={Download}
                          alt="download icon"
                          className="h-5 w-5"
                        />
                        Month Download
                      </span>
                    </li>
                    {headerLable === "Tracking" &&
                      <><li
                        className={`border-b border-b-neutral-300 cursor-pointer`}
                        onClick={() => handelOnDownloads("distances")}
                      >
                        <span className="flex px-3 py-2 gap-2">
                          <Image
                            src={Download}
                            alt="download icon"
                            className="h-5 w-5"
                          />
                          Distances
                        </span>
                      </li>
                        <li
                          className={`border-b border-b-neutral-300 cursor-pointer`}
                          onClick={() => handelOnYearDownloads("distances")}
                        >
                          <span className="flex px-3 py-2 gap-2">
                            <Image
                              src={Download}
                              alt="download icon"
                              className="h-5 w-5"
                            />
                            Year Distances
                          </span>
                        </li>
                        <li
                          className={`border-b border-b-neutral-300 cursor-pointer`}
                          onClick={() => handelOnQuaterDownloads("distances")}
                        >
                          <span className="flex px-3 py-2 gap-2">
                            <Image
                              src={Download}
                              alt="download icon"
                              className="h-5 w-5"
                            />
                            Quarter Distances
                          </span>
                        </li>
                        <li
                          className={`border-b border-b-neutral-300 cursor-pointer`}
                          onClick={() => handelOnMonthDownloads("distances")}
                        >
                          <span className="flex px-3 py-2 gap-2">
                            <Image
                              src={Download}
                              alt="download icon"
                              className="h-5 w-5"
                            />
                            Month Distances
                          </span>
                        </li></>}
                  </ul>
                </div>
              )}
            </div>
          ) : (
            <button
              type="button"
              onClick={() => handelOnDownloads()}
              className="inline-flex gap-3 items-center py-2 text-base font-normal text-[#181818] bg-transparent "
            >
              <Image src={Download} alt="download icon" />
              Download
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default TableHeader;
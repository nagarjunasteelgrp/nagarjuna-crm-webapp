import React from "react";

const ToggleSwitch = ({
  lable,
  isChecked,
  handleToggle,
  color,
}: {
  lable?: string;
  isChecked?: boolean;
  handleToggle?: (e?: any) => void;
  color?: string;
}) => {
  return (
    <label className="inline-flex items-center cursor-pointer">
      <input
        name={lable}
        type="checkbox"
        className="sr-only peer"
        checked={isChecked}
        onChange={handleToggle}
      />
      <div
        className={`relative w-9 h-5 bg-gray-200 rounded-full outline-none peer peer-focus:ring-4 peer-checked:after:translate-x-full rtl:peer-checked:after:-translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-0.5 after:start-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all ${color === "red"
          ? "peer-checked:bg-red-500"
          : color === "sky"
            ? "peer-checked:bg-cyan-300" : color === "green"
              ? "peer-checked:bg-green-500"
              : color === "blue"
                ? "peer-checked:bg-blue-500"
                : "peer-checked:bg-amber-500"
          }`}
      ></div>
      <span className="ms-3 text-xs font-medium text-gray-900">{lable}</span>
    </label>
  );
};

export default ToggleSwitch;

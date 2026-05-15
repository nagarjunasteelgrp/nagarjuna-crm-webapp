"use client"

import { useAppSelector } from "@/lib/store";

const StatsCards = () => {
  const { wpMessageData } = useAppSelector((state: any) => state?.whatsapp);
  const stats = [
    { label: "Total Messages", value: wpMessageData?.messages?.length ?? 0 },
    { label: "Delivery", value: wpMessageData?.messages?.length ?? 0 },
    { label: "Failed", value: "0" },
    { label: "Pending", value: "0" },
  ]

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
      {stats.map((stat, index) => (
        <div
          key={index}
          className="p-6"
          style={{
            backgroundColor: "#FFFFFF",
            borderRadius: "12px",
            boxShadow: "-1px 0px 10px rgba(0, 0, 0, 0.1), 1px 1px 10px rgba(0, 0, 0, 0.1)",
          }}
        >
          <div className="text-sm text-[#57595B] font-medium mb-1">{stat.label}</div>
          <div className="text-2xl font-semibold text-[#2A2A2A]">{stat.value}</div>
        </div>
      ))}
    </div>
  )
}

export default StatsCards

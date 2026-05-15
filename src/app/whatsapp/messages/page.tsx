"use client"

import NewMessage from "@/app/component/whatsapp/messages/new-message"
import RecentMessages from "@/app/component/whatsapp/messages/recent-messages"
import StatsCards from "@/app/component/whatsapp/messages/stats-cards"
import Sidebar from "../Sidebar"
import { AiOutlinePlus } from "react-icons/ai";
import { GoPlus } from "react-icons/go"
import { useRouter } from "next/navigation"


const Page = () => {
    const router = useRouter()
    return (
        <Sidebar>
            <div>
                {/* Header with Bulk Message button */}
                <div className="bg-white px-6 pt-8">
                    <div className="flex justify-end items-center">
                        <button
                            onClick={() => router.push("/whatsapp/createmessage")}
                            className="px-5 py-2.5 text-white rounded-[11.62px] font-medium hover:opacity-90 transition-opacity flex items-center gap-3"
                            style={{ backgroundColor: "#25D366" }}
                        >
                            <GoPlus size={18} className="text-white font-bold" />
                            <span>Bulk Message</span>
                        </button>
                    </div>
                </div>

                {/* Main content */}
                <div className="p-5">
                    <StatsCards />
                    <NewMessage />
                    <RecentMessages />
                </div>
            </div>
        </Sidebar>
    )
}

export default Page

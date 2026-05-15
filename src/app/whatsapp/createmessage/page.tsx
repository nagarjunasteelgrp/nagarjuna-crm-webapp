"use client"
import Sidebar from "../Sidebar"
import BulkMessagePage from "@/app/component/whatsapp/messages/BulkMessagePage"

const CreateMessagePage = () => {
    return (
        <Sidebar>
            <div className="min-h-screen">
                <BulkMessagePage />
            </div>
        </Sidebar>
    )
}

export default CreateMessagePage

import {Home} from "lucide-react";

export const DashboardHeader = () => {
    return (
        <div className="twg-company-header">
            <div className="twg-company-header-left">
                <h1 className="twg-company-title">
                    <Home size={24}/>
                    Company Home
                </h1>
                <p className="twg-company-subtitle">
                    Welcome to the central control panel
                </p>
            </div>
        </div>
    )
}
import { Outlet } from "react-router-dom";
import BottomTabs from "./BottomTabs";

export default function AppLayout() {
    return (
        <div className="min-h-screen flex flex-col">
            {/* içerik alanı; alt bar için güvenli boşluk */}
            <main className="flex-1 pb-[72px]">
                <Outlet />
            </main>

            <BottomTabs />
        </div>
    );
}

import { NavLink, useLocation } from "react-router-dom";
import {
  Home,
  CalendarDays,
  Search,
  ShoppingCart,
  Utensils,
  Brain,
  Pill,
  User,
  Lightbulb,
} from "lucide-react";

// Sekmeler: isimleri projendeki sayfa dosyalarıyla eşleştirildi
const tabs = [
  { to: "/", label: "Ana Sayfa", icon: Home },
  { to: "/plan", label: "Plan", icon: CalendarDays },
  { to: "/market", label: "Market", icon: ShoppingCart },
  { to: "/pantry", label: "Kiler", icon: Utensils },
  { to: "/medications", label: "İlaçlar", icon: Pill },
  { to: "/suggestion", label: "Öneri", icon: Lightbulb },
  { to: "/digital-twin", label: "Dijital İkiz", icon: Brain },
  { to: "/profile", label: "Profil", icon: User },
];

export default function BottomTabs() {
  const location = useLocation();

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 z-50">
      <div className="flex justify-around items-center h-16 px-2">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = location.pathname === tab.to;

          return (
            <NavLink
              key={tab.to}
              to={tab.to}
              className={`flex flex-col items-center justify-center min-w-0 px-1 py-1 ${
                isActive ? "text-blue-600" : "text-gray-500 hover:text-gray-700"
              }`}
            >
              <Icon size={20} />
              <span className="text-xs mt-1 text-center leading-tight">
                {tab.label}
              </span>
            </NavLink>
          );
        })}
      </div>
    </div>
  );
}

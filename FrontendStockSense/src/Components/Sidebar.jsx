import {
    LayoutDashboard, FolderTree, History,
    Package,
    PackagePlus,
    PackageMinus,
    ShoppingCart,
    ChartNoAxesCombined,
    ReceiptText
} from 'lucide-react';

import { Link, useLocation } from "react-router-dom";
import logo from "../assets/Logo/StockSenseeDark.png";
import { useAuth } from "../Context/AuthContext";
import { useNavigate } from "react-router-dom";

const Sidebar = () => {
    const location = useLocation();
    const { role, email, logout } = useAuth();
    const navigate = useNavigate();
    const menuItems = [
        {
            name: "Dashboard",
            path: "/",
            icon: <LayoutDashboard />,
        },
        {
            name: "Categories",
            path: "/categories",
            icon: <FolderTree />,
            roles: ["ADMIN"]
        },
        {
            name: "Products",
            path: "/products",
            icon: <Package />,
            roles: ["ADMIN"]
        },
        {
            name: "Stock In",
            path: "/stock-in",
            icon: <PackagePlus />,
            roles: ["ADMIN"]
        },
        {
            name: "Stock Out",
            path: "/stock-out",
            icon: <PackageMinus />,
            roles: ["ADMIN"]
        },
        {
            name: "Stock History",
            path: "/stock-history",
            icon: <History />,
            roles: ["ADMIN"]
        },
        {
            name: "Sales",
            path: "/sales",
            icon: <ShoppingCart />,
        },
        {
            name: "Sale Analytics",
            path: "/sales-analytics",
            icon: <ChartNoAxesCombined />,
        },
        {
            name: "Sales History",
            path: "/sales-history",
            icon: <ReceiptText />,
        },
    ];
    return (
        <aside className="fixed left-0 top-0 flex h-screen w-64 flex-col overflow-y-auto bg-slate-900 text-white">            {/* Logo */}
            {/* Logo */}
            <div className="border-b border-slate-700 px-6 py-5 flex justify-center">
                <img
                    src={logo}
                    alt="StockSense"
                    className="w-44 h-auto"
                />
            </div>


            {/* Navigation */}
            <nav className="flex-1 px-4 py-6">

                <p className="mb-3 px-3 text-xs font-semibold uppercase tracking-wider text-slate-500">
                    Menu
                </p>

                <div className="space-y-2">

                   {menuItems
    .filter(item =>
        !Array.isArray(item.roles) || item.roles.includes(role)
    )
    .map((item) => {

                            const isActive = location.pathname === item.path;

                            return (
                                <Link
                                    key={item.path}
                                    to={item.path}
                                    className={`flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium transition ${isActive
                                            ? "bg-slate-700 text-white"
                                            : "text-slate-300 hover:bg-slate-800 hover:text-white"
                                        }`}
                                >
                                    {item.icon}
                                    <span>{item.name}</span>
                                </Link>
                            );
                        })}

                </div>

            </nav>


            {/* Footer */}
            <div className="border-t border-slate-700 px-6 py-4">

    <p className="text-sm text-slate-300">{email}</p>

    <p className="text-xs text-slate-500 mt-1">{role}</p>

    <button
        onClick={() => {
            logout();
            navigate("/login");
        }}
        className="mt-4 w-full bg-red-600 hover:bg-red-700 text-white py-2 rounded-lg"
    >
        Logout
    </button>

</div>

        </aside>
    )
}

export default Sidebar

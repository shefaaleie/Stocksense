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

const Sidebar = () => {
    const location = useLocation();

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
        },
        {
            name: "Products",
            path: "/products",
            icon: <Package />,
        },
        {
            name: "Stock In",
            path: "/stock-in",
            icon: <PackagePlus />,
        },
        {
            name: "Stock Out",
            path: "/stock-out",
            icon: <PackageMinus />,
        },
        {
            name: "Stock History",
            path: "/stock-history",
            icon: <History />,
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
        <aside className="fixed left-0 top-0 flex h-screen w-64 flex-col bg-slate-900 text-white">

            {/* Logo */}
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

                    {menuItems.map((item) => {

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
                                <span className="text-lg">
                                    {item.icon}
                                </span>

                                <span>
                                    {item.name}
                                </span>
                            </Link>
                        );
                    })}

                </div>

            </nav>


            {/* Footer */}
            <div className="border-t border-slate-700 px-6 py-4">
                <p className="text-xs text-slate-500">
                    StockSense
                </p>

                <p className="mt-1 text-xs text-slate-600">
                    Inventory System
                </p>
            </div>

        </aside>
    )
}

export default Sidebar

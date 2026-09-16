import React, { useEffect, useState } from "react";
import { getDashboard } from "../Services/DashboardService";

import {
    BarChart,
    Bar,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer,
    PieChart,
    Pie,
    Cell,
} from "recharts";

import {
    FolderTree,
    Package,
    Boxes,
    TriangleAlert,
    CircleX,
    ArrowDownToLine,
    ArrowUpFromLine,
} from "lucide-react";


const Dashboard = () => {

    const [data, setData] = useState({
        totalCategories: 0,
        totalProducts: 0,
        totalStock: 0,
        lowStockProducts: 0,
        outOfStockProducts: 0
    });


    const fetchDashboard = async () => {
        const response = await getDashboard();
        setData(response.data);
    };


    useEffect(() => {
        fetchDashboard();
    }, []);


    // Static demo data for now
    const stockMovementData = [
        { month: "Jan", stockIn: 120, stockOut: 45 },
        { month: "Feb", stockIn: 180, stockOut: 70 },
        { month: "Mar", stockIn: 150, stockOut: 60 },
        { month: "Apr", stockIn: 220, stockOut: 90 },
        { month: "May", stockIn: 190, stockOut: 75 },
        { month: "Jun", stockIn: 250, stockOut: 110 },
    ];


    // Dynamic data from Dashboard API
    const inStockProducts =
        data.totalProducts -
        data.lowStockProducts -
        data.outOfStockProducts;


    const inventoryStatusData = [
        {
            name: "In Stock",
            value: inStockProducts
        },
        {
            name: "Low Stock",
            value: data.lowStockProducts
        },
        {
            name: "Out of Stock",
            value: data.outOfStockProducts
        },
    ];


    const pieColors = [
        "#14B8A6",
        "#F59E0B",
        "#EF4444"
    ];


    return (

        <div className="min-h-screen bg-slate-50 p-6 md:p-10">

            {/* Header */}

            <div className="mb-8">

                <h1 className="text-3xl font-bold text-slate-800">
                    StockSense Dashboard
                </h1>

                <p className="mt-2 text-sm text-slate-500">
                    Overview of your inventory
                </p>

            </div>


            {/* Dashboard Cards */}

            <div className="mb-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-5">


                {/* Categories */}

                <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">

                    <div className="mb-4 flex items-center justify-between">

                        <p className="text-sm font-medium text-slate-500">
                            Categories
                        </p>

                        <div className="rounded-xl bg-slate-100 p-2">
                            <FolderTree className="h-5 w-5 text-slate-700" />
                        </div>

                    </div>

                    <h2 className="text-3xl font-bold text-slate-800">
                        {data.totalCategories}
                    </h2>

                    <p className="mt-2 text-xs text-slate-400">
                        Total categories
                    </p>

                </div>


                {/* Products */}

                <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">

                    <div className="mb-4 flex items-center justify-between">

                        <p className="text-sm font-medium text-slate-500">
                            Products
                        </p>

                        <div className="rounded-xl bg-teal-50 p-2">
                            <Package className="h-5 w-5 text-teal-600" />
                        </div>

                    </div>

                    <h2 className="text-3xl font-bold text-slate-800">
                        {data.totalProducts}
                    </h2>

                    <p className="mt-2 text-xs text-slate-400">
                        Total products
                    </p>

                </div>


                {/* Total Stock */}

                <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">

                    <div className="mb-4 flex items-center justify-between">

                        <p className="text-sm font-medium text-slate-500">
                            Total Stock
                        </p>

                        <div className="rounded-xl bg-blue-50 p-2">
                            <Boxes className="h-5 w-5 text-blue-600" />
                        </div>

                    </div>

                    <h2 className="text-3xl font-bold text-slate-800">
                        {data.totalStock}
                    </h2>

                    <p className="mt-2 text-xs text-slate-400">
                        Units currently available
                    </p>

                </div>


                {/* Low Stock */}

                <div className="rounded-2xl border border-amber-200 bg-white p-5 shadow-sm">

                    <div className="mb-4 flex items-center justify-between">

                        <p className="text-sm font-medium text-amber-600">
                            Low Stock
                        </p>

                        <div className="rounded-xl bg-amber-50 p-2">
                            <TriangleAlert className="h-5 w-5 text-amber-500" />
                        </div>

                    </div>

                    <h2 className="text-3xl font-bold text-amber-600">
                        {data.lowStockProducts}
                    </h2>

                    <p className="mt-2 text-xs text-slate-400">
                        Products need attention
                    </p>

                </div>


                {/* Out of Stock */}

                <div className="rounded-2xl border border-red-200 bg-white p-5 shadow-sm">

                    <div className="mb-4 flex items-center justify-between">

                        <p className="text-sm font-medium text-red-600">
                            Out of Stock
                        </p>

                        <div className="rounded-xl bg-red-50 p-2">
                            <CircleX className="h-5 w-5 text-red-500" />
                        </div>

                    </div>

                    <h2 className="text-3xl font-bold text-red-600">
                        {data.outOfStockProducts}
                    </h2>

                    <p className="mt-2 text-xs text-slate-400">
                        Products unavailable
                    </p>

                </div>

            </div>


            {/* Charts */}

            <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">


                {/* Stock Movement */}

                <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm lg:col-span-2">

                    <div className="mb-6">

                        <h2 className="text-lg font-semibold text-slate-800">
                            Stock Movement
                        </h2>

                        <p className="mt-1 text-sm text-slate-500">
                            Monthly stock in and stock out overview
                        </p>

                    </div>


                    <div className="h-80 w-full">

                        <ResponsiveContainer width="100%" height="100%">

                            <BarChart data={stockMovementData}>

                                <CartesianGrid
                                    strokeDasharray="3 3"
                                    vertical={false}
                                />

                                <XAxis
                                    dataKey="month"
                                    axisLine={false}
                                    tickLine={false}
                                />

                                <YAxis
                                    axisLine={false}
                                    tickLine={false}
                                />

                                <Tooltip />

                                <Bar
                                    dataKey="stockIn"
                                    name="Stock In"
                                    fill="#14B8A6"
                                    radius={[6, 6, 0, 0]}
                                />

                                <Bar
                                    dataKey="stockOut"
                                    name="Stock Out"
                                    fill="#0F172A"
                                    radius={[6, 6, 0, 0]}
                                />

                            </BarChart>

                        </ResponsiveContainer>

                    </div>


                    <div className="mt-4 flex items-center gap-6 text-sm">

                        <div className="flex items-center gap-2">
                            <span className="h-3 w-3 rounded-full bg-teal-500"></span>
                            Stock In
                        </div>

                        <div className="flex items-center gap-2">
                            <span className="h-3 w-3 rounded-full bg-slate-900"></span>
                            Stock Out
                        </div>

                    </div>

                </div>


                {/* Inventory Status */}

                <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">

                    <div className="mb-4">

                        <h2 className="text-lg font-semibold text-slate-800">
                            Inventory Status
                        </h2>

                        <p className="mt-1 text-sm text-slate-500">
                            Current product availability
                        </p>

                    </div>


                    <div className="h-64">

                        <ResponsiveContainer width="100%" height="100%">

                            <PieChart>

                                <Pie
                                    data={inventoryStatusData}
                                    dataKey="value"
                                    nameKey="name"
                                    cx="50%"
                                    cy="50%"
                                    outerRadius={85}
                                    innerRadius={55}
                                    paddingAngle={3}
                                >

                                    {inventoryStatusData.map((entry, index) => (
                                        <Cell
                                            key={`cell-${index}`}
                                            fill={pieColors[index]}
                                        />
                                    ))}

                                </Pie>

                                <Tooltip />

                            </PieChart>

                        </ResponsiveContainer>

                    </div>


                    <div className="space-y-3">

                        <div className="flex items-center justify-between">

                            <div className="flex items-center gap-2">

                                <span className="h-3 w-3 rounded-full bg-teal-500"></span>

                                <span className="text-sm text-slate-600">
                                    In Stock
                                </span>

                            </div>

                            <span className="font-semibold text-slate-800">
                                {inStockProducts}
                            </span>

                        </div>


                        <div className="flex items-center justify-between">

                            <div className="flex items-center gap-2">

                                <span className="h-3 w-3 rounded-full bg-amber-500"></span>

                                <span className="text-sm text-slate-600">
                                    Low Stock
                                </span>

                            </div>

                            <span className="font-semibold text-slate-800">
                                {data.lowStockProducts}
                            </span>

                        </div>


                        <div className="flex items-center justify-between">

                            <div className="flex items-center gap-2">

                                <span className="h-3 w-3 rounded-full bg-red-500"></span>

                                <span className="text-sm text-slate-600">
                                    Out of Stock
                                </span>

                            </div>

                            <span className="font-semibold text-slate-800">
                                {data.outOfStockProducts}
                            </span>

                        </div>

                    </div>

                </div>

            </div>


            {/* Recent Activity */}

            <div className="mt-6 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">

                <div className="mb-5">

                    <h2 className="text-lg font-semibold text-slate-800">
                        Recent Inventory Activity
                    </h2>

                    <p className="mt-1 text-sm text-slate-500">
                        Sample activity for dashboard design
                    </p>

                </div>


                <div className="grid grid-cols-1 gap-4 md:grid-cols-3">


                    <div className="flex items-center gap-4 rounded-xl bg-slate-50 p-4">

                        <div className="rounded-xl bg-teal-50 p-3">
                            <ArrowDownToLine className="h-5 w-5 text-teal-600" />
                        </div>

                        <div>

                            <p className="text-sm font-semibold text-slate-800">
                                Stock Added
                            </p>

                            <p className="text-xs text-slate-500">
                                Sample inventory update
                            </p>

                        </div>

                    </div>


                    <div className="flex items-center gap-4 rounded-xl bg-slate-50 p-4">

                        <div className="rounded-xl bg-slate-200 p-3">
                            <ArrowUpFromLine className="h-5 w-5 text-slate-700" />
                        </div>

                        <div>

                            <p className="text-sm font-semibold text-slate-800">
                                Stock Removed
                            </p>

                            <p className="text-xs text-slate-500">
                                Sample stock movement
                            </p>

                        </div>

                    </div>


                    <div className="flex items-center gap-4 rounded-xl bg-slate-50 p-4">

                        <div className="rounded-xl bg-amber-50 p-3">
                            <TriangleAlert className="h-5 w-5 text-amber-500" />
                        </div>

                        <div>

                            <p className="text-sm font-semibold text-slate-800">
                                Low Stock Alert
                            </p>

                            <p className="text-xs text-slate-500">
                                Product requires attention
                            </p>

                        </div>

                    </div>

                </div>

            </div>

        </div>
    );
};


export default Dashboard;
// import React from "react";
import { BarChart3, CalendarDays, IndianRupee, ShoppingBag, Package } from "lucide-react";
import { useEffect, useState } from "react";
import { getDailySalesSummary, getSalesSummary } from "../Services/AnalyticsService";
import {
    LineChart,
    Line,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer,
    BarChart,
Bar,
} from "recharts";
import { getProductWiseSales } from "../Services/SaleService";

const SalesAnalytics = () => {

    // const dailySales = [
    //     {
    //         date: "25 Sep 2026",
    //         totalSales: 3,
    //         totalUnitsSold: 17,
    //         totalRevenue: 1250
    //     },
    //     {
    //         date: "24 Sep 2026",
    //         totalSales: 2,
    //         totalUnitsSold: 11,
    //         totalRevenue: 750
    //     },
    //     {
    //         date: "23 Sep 2026",
    //         totalSales: 4,
    //         totalUnitsSold: 28,
    //         totalRevenue: 1500
    //     },
    //     {
    //         date: "22 Sep 2026",
    //         totalSales: 3,
    //         totalUnitsSold: 19,
    //         totalRevenue: 1000
    //     }
    // ];

    const [summary, setSummary] = useState({
        totalRevenue: 0,
        totalUnitsSold: 0,
        totalSales: 0
    })

    const [dailySales, setDailySales] = useState([]);

    const today = new Date();

    const formattedToday =
        today.getFullYear() +
        "-" +
        String(today.getMonth() + 1).padStart(2, "0") +
        "-" +
        String(today.getDate()).padStart(2, "0");

    const [from, setFrom] = useState("2026-09-01");
    const [to, setTo] = useState(formattedToday);

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const [productSales, setProductSales] = useState([]);

    const loadAnalytics = async () => {

        try {

            setLoading(true);

            const summaryResponse = await getSalesSummary(from, to);
            const dailyResponse = await getDailySalesSummary(from, to);
            const productResponse = await getProductWiseSales(from, to);

            console.log(productResponse.data);

            setProductSales(productResponse.data);
            setSummary(summaryResponse.data);
            setDailySales(dailyResponse.data);

        } catch (error) {

            console.error("Failed to load sales analytics:", error);
            setError("Failed to load sales analytics. Please try again.");

        } finally {

            setLoading(false);

        }
    };


    useEffect(() => {
        loadAnalytics();
    }, []);

    return (
        <div className="p-6">

            {/* Header */}
            <div className="mb-6">
                <div className="flex items-center gap-3">
                    <BarChart3 size={28} className="text-teal-500" />

                    <div>
                        <h1 className="text-2xl font-bold text-slate-800">
                            Sales Analytics
                        </h1>

                        <p className="text-sm text-slate-500">
                            Track sales performance and daily business activity
                        </p>
                    </div>
                </div>
            </div>


            {/* Date Range */}
            <div className="bg-white border border-slate-200 rounded-xl p-5 mb-6">

                <div className="flex items-center gap-2 mb-4">
                    <CalendarDays size={19} className="text-slate-600" />

                    <h2 className="font-semibold text-slate-700">
                        Date Range
                    </h2>
                </div>



                <div className="flex flex-wrap items-end gap-4">

                    <div>
                        <label className="block text-sm text-slate-600 mb-1">
                            From
                        </label>

                        <input
                            type="date"
                            value={from}
                            onChange={(e) =>
                                setFrom(e.target.value)
                            }
                            defaultValue="2026-09-01"
                            className="border border-slate-300 rounded-lg px-3 py-2 outline-none focus:ring-2 focus:ring-teal-500"
                        />
                    </div>

                    <div>
                        <label className="block text-sm text-slate-600 mb-1">
                            To
                        </label>

                        <input
                            type="date"
                            value={to}
                            onChange={(e) => setTo(e.target.value)}
                            className="border border-slate-300 rounded-lg px-3 py-2 outline-none focus:ring-2 focus:ring-teal-500"
                        />
                    </div>

                    <button
                        onClick={loadAnalytics}
                        disabled={loading}
                        className="bg-teal-500 hover:bg-teal-600 disabled:opacity-50 disabled:cursor-not-allowed text-white px-5 py-2 rounded-lg font-medium"
                    >
                        {loading ? "Loading..." : "Apply"}
                    </button>
                    {error && (
                        <p className="mt-3 text-sm text-red-600">
                            {error}
                        </p>
                    )}

                </div>
            </div>


            {/* Summary Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-6">

                {/* Revenue */}
                <div className="bg-white border border-slate-200 rounded-xl p-5">
                    <div className="flex items-center justify-between">

                        <div>
                            <p className="text-sm text-slate-500">
                                Total Revenue
                            </p>

                            <h2 className="text-2xl font-bold text-slate-800 mt-2">
                                ₹{summary.totalRevenue}
                            </h2>
                        </div>

                        <div className="p-3 rounded-lg bg-teal-50">
                            <IndianRupee
                                size={24}
                                className="text-teal-600"
                            />
                        </div>

                    </div>
                </div>


                {/* Units */}
                <div className="bg-white border border-slate-200 rounded-xl p-5">
                    <div className="flex items-center justify-between">

                        <div>
                            <p className="text-sm text-slate-500">
                                Units Sold
                            </p>

                            <h2 className="text-2xl font-bold text-slate-800 mt-2">
                                {summary.totalUnitsSold}
                            </h2>
                        </div>

                        <div className="p-3 rounded-lg bg-blue-50">
                            <Package
                                size={24}
                                className="text-blue-600"
                            />
                        </div>

                    </div>
                </div>


                {/* Sales */}
                <div className="bg-white border border-slate-200 rounded-xl p-5">
                    <div className="flex items-center justify-between">

                        <div>
                            <p className="text-sm text-slate-500">
                                Total Sales
                            </p>

                            <h2 className="text-2xl font-bold text-slate-800 mt-2">
                                {summary.totalSales}
                            </h2>
                        </div>

                        <div className="p-3 rounded-lg bg-purple-50">
                            <ShoppingBag
                                size={24}
                                className="text-purple-600"
                            />
                        </div>

                    </div>
                </div>

            </div>

            {/* Daily Revenue Chart */}
            <div className="bg-white border border-slate-200 rounded-xl p-5 mb-6">

                <div className="mb-5">
                    <h2 className="font-semibold text-slate-800">
                        Daily Revenue
                    </h2>

                    <p className="text-sm text-slate-500 mt-1">
                        Revenue trend for the selected date range
                    </p>
                </div>

                {dailySales.length === 0 ? (
                    <div className="h-72 flex items-center justify-center text-sm text-slate-500">
                        No sales data available for the selected date range.
                    </div>
                ) : (
                    <div className="w-full h-72">

                        <ResponsiveContainer width="100%" height="100%">

                            <LineChart data={dailySales}>

                                <CartesianGrid strokeDasharray="3 3" />

                                <XAxis
                                    dataKey="date"
                                />

                                <YAxis />

                                <Tooltip
                                    formatter={(value) => [`₹${value}`, "Revenue"]}
                                />

                                <Line
                                    type="monotone"
                                    dataKey="totalRevenue"
                                    stroke="#14B8A6"
                                    strokeWidth={3}
                                    dot={{ r: 4 }}
                                />

                            </LineChart>

                        </ResponsiveContainer>

                    </div>
                )}

            </div>

            {/* Daily Sales */}
            <div className="bg-white border border-slate-200 rounded-xl overflow-hidden">

                <div className="p-5 border-b border-slate-200">

                    <div className="flex items-center gap-2">

                        <BarChart3
                            size={20}
                            className="text-teal-600"
                        />

                        <h2 className="font-semibold text-slate-800">
                            Daily Sales
                        </h2>

                    </div>

                    <p className="text-sm text-slate-500 mt-1">
                        Sales performance by date
                    </p>

                </div>


                <div className="overflow-x-auto">

                    <table className="w-full">

                        <thead className="bg-slate-50">

                            <tr>
                                <th className="text-left px-5 py-3 text-sm font-semibold text-slate-600">
                                    Date
                                </th>

                                <th className="text-left px-5 py-3 text-sm font-semibold text-slate-600">
                                    Sales / Bills
                                </th>

                                <th className="text-left px-5 py-3 text-sm font-semibold text-slate-600">
                                    Units Sold
                                </th>

                                <th className="text-left px-5 py-3 text-sm font-semibold text-slate-600">
                                    Revenue
                                </th>
                            </tr>

                        </thead>


                        <tbody>

                            {dailySales.length === 0 ? (
                                <tr>
                                    <td
                                        colSpan="4"
                                        className="px-5 py-10 text-center text-sm text-slate-500"
                                    >
                                        No sales found for the selected date range.
                                    </td>
                                </tr>
                            ) : (
                                dailySales.map((sale, index) => (
                                    <tr
                                        key={index}
                                        className="border-t border-slate-100 hover:bg-slate-50"
                                    >
                                        <td className="px-5 py-4 text-sm text-slate-700">
                                            {sale.date}
                                        </td>

                                        <td className="px-5 py-4 text-sm text-slate-700">
                                            {sale.totalSales}
                                        </td>

                                        <td className="px-5 py-4 text-sm text-slate-700">
                                            {sale.totalUnitsSold}
                                        </td>

                                        <td className="px-5 py-4 text-sm font-medium text-slate-800">
                                            ₹{sale.totalRevenue.toLocaleString()}
                                        </td>
                                    </tr>
                                ))
                            )}

                        </tbody>

                    </table>

                </div>

            </div>

            <div className="mt-8 rounded-xl bg-white p-6 shadow-sm">

                <div className="mb-5">
                    <h2 className="text-lg font-semibold text-slate-800">
                        Product-wise Sales
                    </h2>

                    <p className="mt-1 text-sm text-slate-500">
                        Sales performance by product for the selected date range
                    </p>
                </div>

                <div className="overflow-x-auto">

                    <table className="w-full text-sm">

                        <thead>
                            <tr className="border-b border-slate-200 text-left text-xs font-medium uppercase tracking-wide text-slate-500">

                                <th className="px-4 py-3">
                                    Product
                                </th>

                                <th className="px-4 py-3 text-right">
                                    Units Sold
                                </th>

                                <th className="px-4 py-3 text-right">
                                    Revenue
                                </th>

                            </tr>
                        </thead>

                        <tbody>

                            {productSales.length > 0 ? (
                                productSales.map((product) => (
                                    <tr
                                        key={product.productId}
                                        className="border-b border-slate-100"
                                    >
                                        <td className="px-4 py-4 font-medium text-slate-700">
                                            {product.productName}
                                        </td>

                                        <td className="px-4 py-4 text-right text-slate-600">
                                            {product.totalQuantitySold}
                                        </td>

                                        <td className="px-4 py-4 text-right font-medium text-slate-700">
                                            ₹{product.totalRevenue.toLocaleString()}
                                        </td>
                                    </tr>
                                ))
                            ) : (
                                <tr>
                                    <td
                                        colSpan="3"
                                        className="px-4 py-10 text-center text-sm text-slate-500"
                                    >
                                        No product sales found for the selected date range.
                                    </td>
                                </tr>
                            )}

                        </tbody>

                    </table>

                </div>

            </div>

            <div className="mt-8 rounded-xl bg-white p-6 shadow-sm">

    <div className="mb-5">
        <h2 className="text-lg font-semibold text-slate-800">
            Units Sold by Product
        </h2>

        <p className="mt-1 text-sm text-slate-500">
            Compare product sales for the selected date range
        </p>
    </div>

    {productSales.length > 0 ? (
        <div className="h-80 w-full">

            <ResponsiveContainer width="100%" height="100%">
                <BarChart data={productSales}>

                    <CartesianGrid strokeDasharray="3 3" />

                    <XAxis
                        dataKey="productName"
                    />

                    <YAxis />

                    <Tooltip />

                    <Bar
                        dataKey="totalQuantitySold"
                        fill="#14B8A6"
                    />

                </BarChart>
            </ResponsiveContainer>

        </div>
    ) : (
        <div className="flex h-80 items-center justify-center text-sm text-slate-500">
            No product sales found for the selected date range.
        </div>
    )}

</div>

        </div>
    );
};

export default SalesAnalytics;
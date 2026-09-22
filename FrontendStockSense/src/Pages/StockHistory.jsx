import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getAllTransactions } from "../Services/StockTransactionService";

const StockHistory = () => {

    const [history, setHistory] = useState([])
    const [filterType, setFilterType] = useState("ALL");

    const getHistory = async () => {

        const response = await getAllTransactions()
        console.log(response.data);
        setHistory(response.data)

    }


    useEffect(() => {
        getHistory()
    }, [])

    const filteredHistory =
        filterType === "ALL"
            ? history
            : history.filter((h) => h.type === filterType);

    return (
        <div className="min-h-screen bg-slate-50 p-6 md:p-10">

            {/* Header */}
            <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div>
                    <h1 className="text-3xl font-bold text-slate-800">
                        Stock History
                    </h1>

                    <p className="mt-2 text-sm text-slate-500">
                        View all stock movements and transactions
                    </p>
                </div>

                <Link
                    to="/stock-in"
                    className="rounded-xl bg-slate-800 px-5 py-3 text-center text-sm font-medium text-white shadow-sm transition hover:bg-slate-700"
                >
                    + Stock In
                </Link>
            </div>


            {/* Transaction Table */}
            <div className="w-full overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">

                {/* Table Header */}
                <div className="border-b border-slate-200 px-6 py-5">
                    <h2 className="text-lg font-semibold text-slate-800">
                        Stock Transactions
                    </h2>

                    <p className="mt-1 text-sm text-slate-500">
                        Complete history of stock in and stock out
                    </p>

                    <div className="mt-4 flex gap-2">
                        <button
                            onClick={() => setFilterType("ALL")}
                            className="rounded-lg bg-slate-800 px-4 py-2 text-sm font-medium text-white"
                        >
                            All
                        </button>

                        <button
                            onClick={() => setFilterType("IN")}
                            className="rounded-lg bg-green-100 px-4 py-2 text-sm font-medium text-green-700"
                        >
                            Stock In
                        </button>

                        <button
                            onClick={() => setFilterType("OUT")}
                            className="rounded-lg bg-red-100 px-4 py-2 text-sm font-medium text-red-700"
                        >
                            Stock Out
                        </button>
                    </div>
                </div>


                {/* Table */}
                <div className="overflow-x-auto">
                    <table className="w-full text-left">

                        <thead className="bg-slate-50">
                            <tr>

                                <th className="px-6 py-4 text-sm font-semibold text-slate-600">
                                    ID
                                </th>

                                <th className="px-6 py-4 text-sm font-semibold text-slate-600">
                                    Date
                                </th>

                                <th className="px-6 py-4 text-sm font-semibold text-slate-600">
                                    Product
                                </th>

                                <th className="px-6 py-4 text-sm font-semibold text-slate-600">
                                    Type
                                </th>

                                <th className="px-6 py-4 text-sm font-semibold text-slate-600">
                                    Quantity
                                </th>

                            </tr>
                        </thead>


                        <tbody className="divide-y divide-slate-100">


                            {



                                filteredHistory.map((h) => (

                                    <tr key={h.stockTransactionId} className="transition hover:bg-slate-50">

                                        <td className="px-6 py-4 text-sm text-slate-600">
                                            {h.stockTransactionId}
                                        </td>

                                        <td className="px-6 py-4 text-sm text-slate-600">
                                            {h.date}
                                        </td>

                                        <td className="px-6 py-4 text-sm font-medium text-slate-800">
                                            {h.productName}
                                        </td>

                                        <td className="px-6 py-4">
                                            <span
                                                className={
                                                    h.type === "IN"
                                                        ? "rounded-full bg-green-100 px-3 py-1 text-xs font-medium text-green-700"
                                                        : "rounded-full bg-red-100 px-3 py-1 text-xs font-medium text-red-700"
                                                }
                                            >
                                                {h.type}
                                            </span>
                                        </td>

                                        <td
                                            className={
                                                h.type === "IN"
                                                    ? "px-6 py-4 text-sm font-semibold text-green-600"
                                                    : "px-6 py-4 text-sm font-semibold text-red-600"
                                            }
                                        >
                                            {h.type === "IN" ? `+${h.quantity}` : `${h.quantity}`}
                                        </td>

                                    </tr>

                                ))
                            }






                        </tbody>

                    </table>
                </div>

            </div>

        </div>
    );
};

export default StockHistory;
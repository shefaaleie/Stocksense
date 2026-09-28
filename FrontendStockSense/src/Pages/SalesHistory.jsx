import { useEffect, useState } from "react";
import { getAllSales, getSaleById } from "../Services/SaleService";

const SalesHistory = () => {

    const [sales, setSales] = useState([]);
    const [page, setPage] = useState(0);
    const [totalPages, setTotalPages] = useState(0);
    const [selectedSale, setSelectedSale] = useState(null);

    const handleCloseModal = () => {
        setSelectedSale(null);
    };

    useEffect(() => {
        loadSales();
    }, [page]);

    const loadSales = async () => {
        try {
            const response = await getAllSales(page, 10);

            setSales(response.data.content);
            setTotalPages(response.data.totalPages);

        } catch (error) {
            console.error("Failed to load sales:", error);
        }
    };

    const handleViewSale = async (saleId) => {
        try {
            const response = await getSaleById(saleId);
            console.log(response.data);

            setSelectedSale(response.data);
        } catch (error) {
            console.error("Failed to load sale:", error);
        }
    };

    return (
        <div className="p-8">

            <h1 className="text-2xl font-semibold text-slate-800">
                Sales History
            </h1>

            <p className="mt-1 text-sm text-slate-500">
                View all recorded sales
            </p>

            <div className="mt-6 rounded-xl border border-slate-200 bg-white p-6">

                <div className="overflow-x-auto">

                    <table className="w-full text-left">

                        <thead>
                            <tr className="border-b border-slate-200">

                                <th className="px-4 py-3 text-sm font-semibold text-slate-600">
                                    Sale ID
                                </th>

                                <th className="px-4 py-3 text-sm font-semibold text-slate-600">
                                    Date
                                </th>

                                <th className="px-4 py-3 text-sm font-semibold text-slate-600">
                                    Items
                                </th>

                                <th className="px-4 py-3 text-sm font-semibold text-slate-600">
                                    Total Amount
                                </th>

                                <th className="px-4 py-3 text-sm font-semibold text-slate-600">
                                    Action
                                </th>

                            </tr>
                        </thead>

                        <tbody>

                            {sales.map((sale) => (

                                <tr
                                    key={sale.saleId}
                                    className="border-b border-slate-100 hover:bg-slate-50"
                                >

                                    <td className="px-4 py-4 text-sm font-medium text-slate-700">
                                        #{sale.saleId}
                                    </td>

                                    <td className="px-4 py-4 text-sm text-slate-700">
                                        {sale.date}
                                    </td>

                                    <td className="px-4 py-4 text-sm text-slate-700">
                                        {sale.items.length}
                                    </td>

                                    <td className="px-4 py-4 text-sm font-medium text-slate-800">
                                        ₹{sale.totalAmount.toLocaleString()}
                                    </td>

                                    <td className="px-4 py-4">
                                        <button
                                            type="button"
                                            onClick={() => handleViewSale(sale.saleId)}
                                            className="cursor-pointer text-sm font-medium text-teal-600 hover:text-teal-700"
                                        >
                                            View
                                        </button>

                                    </td>

                                </tr>

                            ))}

                        </tbody>

                    </table>

                   {selectedSale && (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 px-4">

        <div className="w-full max-w-3xl overflow-hidden rounded-2xl bg-white shadow-2xl">

            {/* Header */}
            <div className="flex items-center justify-between border-b border-slate-200 px-6 py-5">

                <div>
                    <p className="text-xs font-medium uppercase tracking-wider text-teal-600">
                        Sale Details
                    </p>

                    <h2 className="mt-1 text-xl font-semibold text-slate-800">
                        Sale #{selectedSale.saleId}
                    </h2>

                    <p className="mt-1 text-sm text-slate-500">
                        {selectedSale.date}
                    </p>
                </div>

                <button
                    type="button"
                    onClick={handleCloseModal}
                    className="cursor-pointer rounded-lg p-2 text-slate-400 hover:bg-slate-100 hover:text-slate-700"
                >
                    ✕
                </button>

            </div>


            {/* Items */}
            <div className="px-6 py-5">

                <div className="mb-3">
                    <h3 className="text-sm font-semibold text-slate-700">
                        Purchased Items
                    </h3>
                </div>

                <div className="overflow-hidden rounded-xl border border-slate-200">

                    <table className="w-full text-sm">

                        <thead className="bg-slate-50">
                            <tr className="text-left text-xs font-medium uppercase tracking-wide text-slate-500">

                                <th className="px-4 py-3">
                                    Product
                                </th>

                                <th className="px-4 py-3 text-center">
                                    Qty
                                </th>

                                <th className="px-4 py-3 text-right">
                                    Selling Price
                                </th>

                                <th className="px-4 py-3 text-right">
                                    Total
                                </th>

                            </tr>
                        </thead>


                        <tbody>

                            {selectedSale.items.map((item) => (

                                <tr
                                    key={item.saleItemId}
                                    className="border-t border-slate-100"
                                >

                                    <td className="px-4 py-4 font-medium text-slate-700">
                                        {item.productName}
                                    </td>

                                    <td className="px-4 py-4 text-center text-slate-600">
                                        {item.quantity}
                                    </td>

                                    <td className="px-4 py-4 text-right text-slate-600">
                                        ₹{item.sellingPrice.toLocaleString()}
                                    </td>

                                    <td className="px-4 py-4 text-right font-medium text-slate-700">
                                        ₹{item.totalAmount.toLocaleString()}
                                    </td>

                                </tr>

                            ))}

                        </tbody>

                    </table>

                </div>


                {/* Total */}
                <div className="mt-5 flex items-center justify-end">

                    <div className="rounded-xl bg-slate-50 px-5 py-4">

                        <p className="text-xs font-medium uppercase tracking-wide text-slate-500">
                            Grand Total
                        </p>

                        <p className="mt-1 text-2xl font-bold text-teal-600">
                            ₹{selectedSale.totalAmount.toLocaleString()}
                        </p>

                    </div>

                </div>

            </div>


            {/* Footer */}
            <div className="flex justify-end border-t border-slate-200 bg-slate-50 px-6 py-4">

                <button
                    type="button"
                    onClick={handleCloseModal}
                    className="cursor-pointer rounded-lg border border-slate-300 bg-white px-5 py-2 text-sm font-medium text-slate-700 hover:bg-slate-100"
                >
                    Close
                </button>

            </div>

        </div>

    </div>
)}
                    <div className="mt-5 flex items-center justify-between border-t border-slate-200 pt-5">

                        <button
                            type="button"
                            onClick={() => setPage(page - 1)}
                            disabled={page === 0}
                            className="rounded-lg border border-slate-300 px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
                        >
                            Previous
                        </button>

                        <p className="text-sm text-slate-500">
                            Page {page + 1} of {totalPages}
                        </p>

                        <button
                            type="button"
                            onClick={() => setPage(page + 1)}
                            disabled={page >= totalPages - 1}
                            className="rounded-lg border border-slate-300 px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
                        >
                            Next
                        </button>

                    </div>

                </div>

            </div>

        </div>

    );
};

export default SalesHistory;
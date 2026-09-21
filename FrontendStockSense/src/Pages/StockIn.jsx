import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getAllProducts } from "../Services/ProductService";
import { createStock } from "../Services/StockTransactionService";
import Toast from "../Components/Toast";

const StockIn = () => {

    const [product, setProduct] = useState([])

    const [productForStock, setProductForStock] = useState('')
    const [quantity, setQuantity] = useState('')
    const [toastMessage, setToastMessage] = useState("");


    const getProducts = async () => {

        const response = await getAllProducts();
        console.log(response.data);
        setProduct(response.data)
    }

    useEffect(() => {

        getProducts()
    }, [])

    //create


    const formHandler = async (e) => {

        e.preventDefault();

        const requestBody = {
            productId: productForStock,
            type: "IN",
            quantity: Number(quantity)
        };
        // console.log(requestBody);




        const response = await createStock(requestBody)

        console.log(response.data);
        setToastMessage("Stock successfully added!");
        setProductForStock("");
        setQuantity("");

    }
    return (
        <div className="min-h-screen bg-slate-50 p-6 md:p-10">
            {toastMessage && (
                <Toast
                    message={toastMessage}
                    onClose={() => setToastMessage("")}
                />
            )}

            {/* Header */}
            <div className="mb-8">
                <h1 className="text-3xl font-bold text-slate-800">
                    Stock In
                </h1>

                <p className="mt-2 text-sm text-slate-500">
                    Add stock to your inventory
                </p>
            </div>

            {/* Form Card */}
            <div className="w-full rounded-2xl border border-slate-200 bg-white p-6 shadow-sm md:p-8">
                <form onSubmit={formHandler}>

                    {/* Product */}
                    <div className="mb-6">
                        <label className="mb-2 block text-sm font-medium text-slate-700">
                            Product
                        </label>

                        <select value={productForStock} onChange={(e) => {
                            setProductForStock(e.target.value)
                        }}
                            className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-700 outline-none transition focus:border-teal-500 focus:ring-2 focus:ring-teal-100"
                        >


                            <option value="">
                                Select Product
                            </option>

                            {product.map((product) => (
                                <option key={product.productId} value={product.productId}>
                                    {product.productName}
                                </option>


                            ))

                            }



                        </select>
                    </div>


                    {/* Quantity */}
                    <div className="mb-6">
                        <label className="mb-2 block text-sm font-medium text-slate-700">
                            Quantity
                        </label>

                        <input value={quantity}
                            onChange={(e) => {
                                setQuantity(e.target.value)
                            }}
                            type="number"
                            min="1"
                            placeholder="Enter quantity"
                            className="w-full rounded-xl border border-slate-300 px-4 py-3 text-sm text-slate-700 outline-none transition focus:border-teal-500 focus:ring-2 focus:ring-teal-100"
                        />
                    </div>


                    {/* Stock Type */}
                    <div className="mb-8">
                        <label className="mb-2 block text-sm font-medium text-slate-700">
                            Stock Type
                        </label>

                        <div className="w-full rounded-xl border border-teal-200 bg-teal-50 px-4 py-3">
                            <span className="text-sm font-semibold text-teal-700">
                                STOCK IN
                            </span>
                        </div>
                    </div>


                    {/* Buttons */}
                    <div className="flex justify-end gap-3">

                        <Link
                            to="/"
                            className="rounded-xl border border-slate-300 px-5 py-3 text-sm font-medium text-slate-600 transition hover:bg-slate-50"
                        >
                            Cancel
                        </Link>

                        <button
                            type="submit"
                            className="rounded-xl bg-teal-600 px-5 py-3 text-sm font-medium text-white shadow-sm transition hover:bg-teal-700"
                        >
                            Add Stock
                        </button>

                    </div>

                </form>

            </div>

        </div>
    )
}

export default StockIn

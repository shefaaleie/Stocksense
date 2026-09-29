// import { useState } from "react";
import { useEffect, useState } from "react";
import { getAllProducts } from "../Services/ProductService";
import { createSale } from "../Services/SaleService";

const CreateSale = () => {

    const [productId, setProductId] = useState("");
    const [quantity, setQuantity] = useState(1);
    const [sellingPrice, setSellingPrice] = useState("");
    const [products, setProducts] = useState([]);
    const [saleItems, setSaleItems] = useState([]);
    const [successMessage, setSuccessMessage] = useState("");

    useEffect(() => {
        loadProducts();
    }, []);

    const loadProducts = async () => {
        try {
            const response = await getAllProducts();
            setProducts(response.data);
        } catch (error) {
            console.error("Failed to load products:", error);
        }
    };

    const selectedProduct = products.find(
        (product) => product.productId === Number(productId)
    );


    //handling itemsss
    const handleAddItem = () => {
        if (!selectedProduct) {
            return;
        }

        const requestedQuantity = Number(quantity);

        const existingItem = saleItems.find(
            (item) => item.productId === selectedProduct.productId
        );

        const currentBillQuantity = existingItem
            ? existingItem.quantity
            : 0;

        const totalQuantity = currentBillQuantity + requestedQuantity;

        // Check against actual available stock
        if (totalQuantity > selectedProduct.currentStock) {
            console.error(
                `Not enough stock for ${selectedProduct.productName}. ` +
                `Available stock for this bill: ${selectedProduct.currentStock - currentBillQuantity
                }`
            );

            return;
        }

        // Product already exists in current sale
        if (existingItem) {

            const updatedItems = saleItems.map((item) => {

                if (item.productId === selectedProduct.productId) {
                    return {
                        ...item,
                        quantity: totalQuantity
                    };
                }

                return item;
            });

            setSaleItems(updatedItems);

        } else {

            // Product does not exist in current sale
            const newItem = {
                productId: selectedProduct.productId,
                productName: selectedProduct.productName,
                quantity: requestedQuantity,
                sellingPrice: Number(sellingPrice),
                currentStock: selectedProduct.currentStock
            };

            setSaleItems([...saleItems, newItem]);
        }

        // Reset product selection
        setProductId("");
        setQuantity(1);
        setSellingPrice("");
    };



    const handleRemoveItem = (index) => {
        setSaleItems(
            saleItems.filter((_, itemIndex) => itemIndex !== index)
        );
    };

    //create sale

    const handleCreateSale = async () => {

        if (saleItems.length === 0) {
            return;
        }

        const requestBody = {
            items: saleItems.map((item) => ({
                productId: item.productId,
                quantity: item.quantity,
                sellingPrice: item.sellingPrice
            }))
        };

        try {

            const response = await createSale(requestBody);

            // console.log("Sale created successfully:", response.data);

            setSuccessMessage(
                `Sale #${response.data.saleId} created successfully!`
            );

            // Reset sale form
            setSaleItems([]);
            setProductId("");
            setQuantity(1);
            setSellingPrice("");

            setTimeout(() => {
                setSuccessMessage("");
            }, 3000);

        } catch (error) {

            console.error("Failed to create sale:", error);

        }
    };

    return (
        <div className="p-8">
            {successMessage && (
                <div className="fixed right-6 top-6 z-50 rounded-lg bg-green-500 px-5 py-3 text-sm font-medium text-white shadow-lg">
                    {successMessage}
                </div>
            )}

            <h1 className="text-2xl font-semibold text-slate-800">
                Create Sale
            </h1>

            <p className="mt-1 text-sm text-slate-500">
                Create a new sale by adding products
            </p>

            {/* Add Product */}
            <div className="mt-6 rounded-xl border border-slate-200 bg-white p-6">

                <h2 className="text-lg font-semibold text-slate-800">
                    Add Product
                </h2>

                <div className="mt-5 grid grid-cols-1 gap-5 md:grid-cols-4">

                    {/* Product */}
                    <div>
                        <label className="mb-2 block text-sm font-medium text-slate-700">
                            Product
                        </label>

                        <select
                            value={productId}
                            onChange={(e) => {
                                const id = e.target.value;
                                setProductId(id);

                                const product = products.find(
                                    (product) => product.productId === Number(id)
                                );

                                if (product) {
                                    setSellingPrice(product.price);
                                } else {
                                    setSellingPrice("");
                                }
                            }}
                            className="w-full rounded-lg border border-slate-300 px-3 py-2.5 text-sm outline-none focus:border-teal-500"
                        >
                            <option value="">Select Product</option>

                            {products.map((product) => (
                                <option
                                    key={product.productId}
                                    value={product.productId}
                                >
                                    {product.productName}
                                </option>
                            ))}
                        </select>

                        {selectedProduct && (
                            <p className="mt-2 text-xs text-slate-500">
                                Available Stock:{" "}
                                <span className="font-medium text-slate-700">
                                    {selectedProduct.currentStock -
                                        (saleItems.find(
                                            (item) => item.productId === selectedProduct.productId
                                        )?.quantity || 0)}
                                </span>
                            </p>
                        )}
                    </div>

                    {/* Quantity */}
                    <div>
                        <label className="mb-2 block text-sm font-medium text-slate-700">
                            Quantity
                        </label>

                        <input
                            type="number"
                            min="1"
                            value={quantity}
                            onChange={(e) => setQuantity(e.target.value)}
                            className="w-full rounded-lg border border-slate-300 px-3 py-2.5 text-sm outline-none focus:border-teal-500"
                        />
                    </div>

                    {/* Selling Price */}
                    <div>
                        <label className="mb-2 block text-sm font-medium text-slate-700">
                            Selling Price
                        </label>

                        <input
                            type="number"
                            min="0"
                            value={sellingPrice}
                            onChange={(e) => setSellingPrice(e.target.value)}
                            placeholder="Enter price"
                            className="w-full rounded-lg border border-slate-300 px-3 py-2.5 text-sm outline-none focus:border-teal-500"
                        />
                    </div>

                    {/* Add Button */}
                    <div className="flex items-start pt-7">

                        <button
                            type="button"
                            onClick={handleAddItem}
                            className="w-full rounded-lg bg-teal-500 px-5 py-2.5 text-sm font-medium text-white hover:bg-teal-600"
                        >
                            + Add Item
                        </button>

                    </div>

                </div>

            </div>

            {saleItems.length > 0 && (
                <div className="mt-6 rounded-xl border border-slate-200 bg-white p-6">

                    <h2 className="text-lg font-semibold text-slate-800">
                        Sale Items
                    </h2>

                    <div className="mt-5 overflow-x-auto">

                        <table className="w-full text-left">

                            <thead>
                                <tr className="border-b border-slate-200">
                                    <th className="px-4 py-3 text-sm font-semibold text-slate-600">
                                        Product
                                    </th>

                                    <th className="px-4 py-3 text-sm font-semibold text-slate-600">
                                        Quantity
                                    </th>

                                    <th className="px-4 py-3 text-sm font-semibold text-slate-600">
                                        Selling Price
                                    </th>

                                    <th className="px-4 py-3 text-sm font-semibold text-slate-600">
                                        Total
                                    </th>
                                    <th className="px-4 py-3 text-sm font-semibold text-slate-600">
                                        Action
                                    </th>
                                </tr>
                            </thead>

                            <tbody>

                                {saleItems.map((item, index) => (

                                    <tr
                                        key={index}
                                        className="border-b border-slate-100"
                                    >

                                        <td className="px-4 py-4 text-sm text-slate-700">
                                            {item.productName}
                                        </td>

                                        <td className="px-4 py-4 text-sm text-slate-700">
                                            {item.quantity}
                                        </td>

                                        <td className="px-4 py-4 text-sm text-slate-700">
                                            ₹{item.sellingPrice}
                                        </td>

                                        <td className="px-4 py-4 text-sm font-medium text-slate-800">
                                            ₹{item.quantity * item.sellingPrice}
                                        </td>

                                        <td className="px-4 py-4">
                                            <button
                                                type="button"
                                                onClick={() => handleRemoveItem(index)}
                                                className="text-sm font-medium text-red-500 hover:text-red-700"
                                            >
                                                Remove
                                            </button>
                                        </td>
                                    </tr>

                                ))}

                            </tbody>

                        </table>

                    </div>

                </div>
            )}

            <div className="mt-5 flex justify-end border-t border-slate-200 pt-5">

                <div className="text-right">

                    <p className="text-sm text-slate-500">
                        Total Amount
                    </p>

                    <p className="mt-1 text-2xl font-semibold text-slate-800">
                        ₹
                        {saleItems.reduce(
                            (total, item) =>
                                total + item.quantity * item.sellingPrice,
                            0
                        )}
                    </p>

                </div>

            </div>

            <div className="mt-5 flex justify-end">
                <button
                    type="button"
                    onClick={handleCreateSale}
                    className="rounded-lg bg-teal-500 px-6 py-3 text-sm font-medium text-white hover:bg-teal-600"
                >
                    Create Sale
                </button>
            </div>

        </div>
    );
};

export default CreateSale;
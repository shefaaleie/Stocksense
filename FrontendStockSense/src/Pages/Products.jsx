import { useEffect, useState } from "react"
import { Link, useLocation, useNavigate } from 'react-router-dom'
import Toast from "../Components/Toast";
import { deleteProduct, getAllProducts } from "../Services/ProductService";


const Product = () => {


    //toast msg

    const location = useLocation()
    const navigate = useNavigate();

    const [toastMessage, setToastMessage] = useState('');

    useEffect(() => {
        if (location.state?.message) {
            setToastMessage(location.state.message);

            navigate(location.pathname, {
                replace: true,
                state: null
            });
        }
    }, [location, navigate]);


    //productssss

    const [products, setProducts] = useState([])

    const fetchProducts = async () => {
        const response = await getAllProducts()

        setProducts(response.data)
        console.log(response.data);


    }

    const totalProducts = products.length

    const outOfStock = products.filter(
        (product) => product.stockStatus == "OUT OF STOCK"

    ).length

    const lowStock = products.filter(
        (product) => product.stockStatus == "LOW STOCK"

    ).length

    //product list
    useEffect(() => {
        fetchProducts()
    }, [])


    //delete 
   
       const onDelete = async (id) => {
   
           const confirmed=window.confirm(
               "Are You sure you want to delete this Product?"
           )
           
   
           if(!confirmed){
               return ;
           }
           const response=await deleteProduct(id)
   
           console.log(response);
   
   
          setProducts(
               products.filter((product) => product.productId !== id)
           );
   
   
   
       }
    return (
        <div className="min-h-screen bg-slate-50 p-6 md:p-10">

            {toastMessage && (
                <Toast message={toastMessage} />
            )}
            {/* Header */}
            <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div>
                    <h1 className="text-3xl font-bold text-slate-800">
                        Product Management
                    </h1>

                    <p className="mt-2 text-sm text-slate-500">
                        Manage your products and inventory
                    </p>
                </div>

                <Link
                    to="/products/create"
                    className="rounded-xl bg-slate-800 px-5 py-3 text-sm font-medium text-white shadow-sm transition hover:bg-slate-700"
                >
                    + Add Product
                </Link>
            </div>


            {/* Product Summary */}
            <div className="mb-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">

                {/* Total Products */}
                <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                    <p className="text-sm font-medium text-slate-500">
                        Total Products
                    </p>

                    <h2 className="mt-3 text-3xl font-bold text-slate-800">
                        {totalProducts}
                    </h2>
                </div>


                {/* Active Products */}
                <div className="rounded-2xl border border-green-200 bg-white p-6 shadow-sm">
                    <p className="text-sm font-medium text-green-600">
                        Active Products
                    </p>

                    <h2 className="mt-3 text-3xl font-bold text-green-600">
                        20
                    </h2>
                </div>


                {/* Low Stock */}
                <div className="rounded-2xl border border-amber-200 bg-white p-6 shadow-sm">
                    <p className="text-sm font-medium text-amber-600">
                        Low Stock
                    </p>

                    <h2 className="mt-3 text-3xl font-bold text-amber-600">
                        {lowStock}
                    </h2>
                </div>


                {/* Out of Stock */}
                <div className="rounded-2xl border border-red-200 bg-white p-6 shadow-sm">
                    <p className="text-sm font-medium text-red-600">
                        Out of Stock
                    </p>

                    <h2 className="mt-3 text-3xl font-bold text-red-600">
                        {outOfStock}
                    </h2>
                </div>

            </div>


            {/* Product Table */}
            <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">

                <div className="border-b border-slate-200 px-6 py-5">
                    <h2 className="text-lg font-semibold text-slate-800">
                        Products
                    </h2>

                    <p className="mt-1 text-sm text-slate-500">
                        List of all products
                    </p>
                </div>


                <div className="overflow-x-auto">

                    <table className="w-full text-left">

                        <thead className="bg-slate-50">
                            <tr>

                                <th className="px-6 py-4 text-sm font-semibold text-slate-600">
                                    ID
                                </th>

                                <th className="px-6 py-4 text-sm font-semibold text-slate-600">
                                    Product Name
                                </th>

                                <th className="px-6 py-4 text-sm font-semibold text-slate-600">
                                    Category
                                </th>

                                <th className="px-6 py-4 text-sm font-semibold text-slate-600">
                                    Price
                                </th>

                                <th className="px-6 py-4 text-sm font-semibold text-slate-600">
                                    Current Stock
                                </th>

                                <th className="px-6 py-4 text-sm font-semibold text-slate-600">
                                    Stock Status
                                </th>

                                <th className="px-6 py-4 text-sm font-semibold text-slate-600">
                                    Status
                                </th>

                                <th className="px-6 py-4 text-right text-sm font-semibold text-slate-600">
                                    Actions
                                </th>

                            </tr>
                        </thead>


                        <tbody className="divide-y divide-slate-100">



                            {products.map((product) => (

                                <tr key={product.productId} className="transition hover:bg-slate-50">

                                    <td className="px-6 py-4 text-sm text-slate-600">
                                        {product.productId}
                                    </td>

                                    <td className="px-6 py-4 text-sm font-medium text-slate-800">
                                        {product.productName}
                                    </td>

                                    <td className="px-6 py-4 text-sm text-slate-600">
                                        {product.categoryName}
                                    </td>

                                    <td className="px-6 py-4 text-sm text-slate-600">
                                        ₹{product.price}
                                    </td>

                                    <td className="px-6 py-4 text-sm font-medium text-slate-700">
                                        {product.currentStock}
                                    </td>

                                    <td className="px-6 py-4">
                                        <span
                                            className={
                                                product.stockStatus === "IN STOCK"
                                                    ? "rounded-full bg-green-100 px-3 py-1 text-xs font-medium text-green-700"
                                                    : product.stockStatus === "LOW STOCK"
                                                        ? "rounded-full bg-amber-100 px-3 py-1 text-xs font-medium text-amber-700"
                                                        : "rounded-full bg-red-100 px-3 py-1 text-xs font-medium text-red-700"
                                            }
                                        >
                                            {product.stockStatus}
                                        </span>
                                    </td>

                                    <td className="px-6 py-4">
                                        <span className="rounded-full bg-green-100 px-3 py-1 text-xs font-medium text-green-700">
                                            {product.status}
                                        </span>
                                    </td>

                                    <td className="px-6 py-4 text-right">
                                        <Link
                                            to={`/products/edit/${product.productId}`}
                                            className="mr-3 text-sm font-medium text-blue-600 hover:text-blue-800"
                                        >
                                            Edit
                                        </Link>

                                        <button onClick={()=>{
                                            onDelete(product.productId)
                                        }}
                                         className="text-sm font-medium text-red-600 hover:text-red-800">
                                            Delete
                                        </button>
                                    </td>

                                </tr>



                            ))}


                        </tbody>

                    </table>

                </div>

            </div>

        </div>
    )
}

export default Product

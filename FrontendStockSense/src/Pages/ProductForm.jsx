import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { getCategories } from "../Services/CategoryService";
import { createProduct, getProduct, updateProduct } from "../Services/ProductService";

const ProductForm = () => {
    const { id } = useParams();

    // form
    const [productName, setProductName] = useState("")

    const [categoryForProduct, setcategoryForProduct] = useState("")

    const [price, setPrice] = useState('')
    const [status, setStatus] = useState('ACTIVE')

    const navigate = useNavigate()
    const requestBody = {
        productName: productName,
        categoryId: categoryForProduct,
        price: price,
        status: status
    };

    const formSubmitted = async (e) => {
        e.preventDefault()
        // console.log(productName, price, status, categoryForProduct);



        if (id) {

            await updateProduct(id, requestBody)
            navigate('/products', {
                state: {
                    message: "Product successfully updated!"
                }
            })

        } else {
            await createProduct(requestBody)
            navigate('/products', {
                state: {
                    message: "Product successfully created!"
                }
            })

        }



    }


    //FETCH_CATEGORIES
    const [category, setCategories] = useState([])

    const fetchCategories = async () => {
        const response = await getCategories()
        console.log(response.data);
        setCategories(response.data)
    }

    useEffect(() => {
        fetchCategories()
    }, [])


    //editt

    useEffect(() => {
        if (id) {

            getProduct(id).then((response) => {
                console.log(response.data)
                setProductName(response.data.productName)
                setPrice(response.data.price)
                setcategoryForProduct(response.data.categoryId)
                setStatus(response.data.status)
            })
        }
    }, [id]);

    return (
        <div className="min-h-screen bg-slate-50 p-6 md:p-10">

            {/* Header */}
            <div className="mb-8">
                <Link
                    to="/products"
                    className="mb-4 text-sm font-medium text-slate-500 hover:text-slate-800"
                >
                    ← Back to Products
                </Link>

                <h1 className="text-3xl font-bold text-slate-800">
                    Create Product
                </h1>

                <p className="mt-2 text-sm text-slate-500">
                    Add a new product to your inventory
                </p>
            </div>


            {/* Form */}
            <div className="w-full rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">

                <form onSubmit={formSubmitted}>

                    {/* Product Name */}
                    <div className="mb-6">

                        <label className="mb-2 block text-sm font-medium text-slate-700">
                            Product Name
                        </label>

                        <input onChange={(e) => {
                            setProductName(e.target.value)
                        }}
                            type="text"
                            value={productName}
                            placeholder="Enter product name"
                            className="w-full rounded-xl border border-slate-300 px-4 py-3 text-sm outline-none transition focus:border-slate-500 focus:ring-2 focus:ring-slate-200"
                        />

                    </div>


                    {/* Category */}
                    <div className="mb-6">

                        <label className="mb-2 block text-sm font-medium text-slate-700">
                            Category
                        </label>

                        <select onChange={(e) => {
                            setcategoryForProduct(e.target.value)
                        }} value={categoryForProduct}
                            className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm outline-none transition focus:border-slate-500 focus:ring-2 focus:ring-slate-200"
                        >
                            <option value="">
                                SELECT CATEGORY
                            </option>

                            {

                                category.map((category) => (
                                    <option key={category.categoryId} value={category.categoryId}>
                                        {category.categoryName}
                                    </option>

                                ))
                            }

                        </select>

                    </div>


                    {/* Price */}
                    <div className="mb-6">

                        <label className="mb-2 block text-sm font-medium text-slate-700">
                            Price
                        </label>

                        <input onChange={(e) => {
                            setPrice(e.target.value)
                        }}
                            value={price}
                            type="number"
                            placeholder="Enter product price"
                            min="0"
                            step="0.01"
                            className="w-full rounded-xl border border-slate-300 px-4 py-3 text-sm outline-none transition focus:border-slate-500 focus:ring-2 focus:ring-slate-200"
                        />

                    </div>


                    {/* Status */}
                    <div className="mb-8">

                        <label className="mb-2 block text-sm font-medium text-slate-700">
                            Status
                        </label>

                        <select onChange={(e) => {
                            setStatus(e.target.value)
                        }}
                            value={status}
                            className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm outline-none transition focus:border-slate-500 focus:ring-2 focus:ring-slate-200"
                        >
                            <option value="ACTIVE">ACTIVE</option>
                            <option value="INACTIVE">INACTIVE</option>
                        </select>

                    </div>


                    {/* Buttons */}
                    <div className="flex justify-end gap-3">

                        <Link
                            to="/products"
                            className="rounded-xl border border-slate-300 px-5 py-3 text-sm font-medium text-slate-600 transition hover:bg-slate-50"
                        >
                            Cancel
                        </Link>


                        {
                            id ? (
                                <button
                                    type="submit"
                                    className="rounded-xl bg-slate-800 px-5 py-3 text-sm font-medium text-white shadow-sm transition hover:bg-slate-700"
                                >
                                    Update Product
                                </button>
                            ) : (
                                <button
                                    type="submit"
                                    className="rounded-xl bg-slate-800 px-5 py-3 text-sm font-medium text-white shadow-sm transition hover:bg-slate-700"
                                >
                                    Create Product
                                </button>

                            )
                        }


                    </div>

                </form>

            </div>

        </div>
    );
};

export default ProductForm;
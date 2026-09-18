import { useEffect, useState } from "react"
import { deleteCategory, getCategories } from "../Services/CategoryService";
import { Link, useLocation, useNavigate } from 'react-router-dom'
import Toast from "../Components/Toast";

const Category = () => {

    const location = useLocation()
    const navigate = useNavigate();

    const [toastMessage, setToastMessage] = useState('');

    const [categories, setCategories] = useState([])

    const fetchCategories = async () => {

        const response = await getCategories();
        setCategories(response.data);

        console.log(response.data);

    }

    useEffect(() => {
        fetchCategories()
    }, []);

    useEffect(() => {
        if (location.state?.message) {
            setToastMessage(location.state.message);

            navigate(location.pathname, {
                replace: true,
                state: null
            });
        }
    }, [location, navigate]);


    const totalCategories = categories.length

    const activeCategories = categories.filter(
        (category) => category.status === "ACTIVE"
    ).length;

    const inActiveCategories = categories.filter(
        (category) => category.status === "INACTIVE"
    ).length;



    //delete 

    const onDelete = async (id) => {

        const confirmed=window.confirm(
            "Are You sure you want to delete this category?"
        )
        

        if(!confirmed){
            return ;
        }
        await deleteCategory(id)

        // console.log(response);


        setCategories(
            categories.filter((category) => category.categoryId !== id)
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
                        Category Management
                    </h1>

                    <p className="mt-2 text-sm text-slate-500">
                        Manage your product categories
                    </p>
                </div>

                <Link
                    to="/categories/create"
                    className="rounded-xl bg-slate-800 px-5 py-3 text-sm font-medium text-white shadow-sm transition hover:bg-slate-700"
                >
                    + Add Category
                </Link>
            </div>


            {/* Category Summary */}
            <div className="mb-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">

                <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                    <p className="text-sm font-medium text-slate-500">
                        Total Categories
                    </p>

                    <h2 className="mt-3 text-3xl font-bold text-slate-800">
                        {totalCategories}
                    </h2>
                </div>

                <div className="rounded-2xl border border-green-200 bg-white p-6 shadow-sm">
                    <p className="text-sm font-medium text-green-600">
                        Active Categories
                    </p>

                    <h2 className="mt-3 text-3xl font-bold text-green-600">
                        {activeCategories}
                    </h2>
                </div>

                <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                    <p className="text-sm font-medium text-red-600">
                        Inactive Categories
                    </p>

                    <h2 className="mt-3 text-3xl font-bold text-red-600">
                        {inActiveCategories}
                    </h2>
                </div>

            </div>


            {/* Category Table */}
            <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">

                <div className="border-b border-slate-200 px-6 py-5">
                    <h2 className="text-lg font-semibold text-slate-800">
                        Categories
                    </h2>

                    <p className="mt-1 text-sm text-slate-500">
                        List of all product categories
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
                                    Category Name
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

                            {/* Category 1 */}

                            {categories.map((category) => (
                                <tr key={category.categoryId} className="transition hover:bg-slate-50">

                                    <td className="px-6 py-4 text-sm text-slate-600">
                                        {category.categoryId}
                                    </td>

                                    <td className="px-6 py-4 text-sm font-medium text-slate-800">
                                        {category.categoryName}
                                    </td>

                                    <td className="px-6 py-4">
                                        <span
                                            className={
                                                category.status === "ACTIVE"
                                                    ? "rounded-full bg-green-100 px-3 py-1 text-xs font-medium text-green-700"
                                                    : "rounded-full bg-red-100 px-3 py-1 text-xs font-medium text-red-700"
                                            }
                                        >
                                            {category.status}
                                        </span>
                                    </td>

                                    <td className="px-6 py-4 text-right">
                                        <Link to={`/categories/edit/${category.categoryId}`} className="mr-3 text-sm font-medium text-blue-600 hover:text-blue-800">
                                            Edit
                                        </Link>

                                        {/* // <button className="mr-3 text-sm font-medium text-blue-600 hover:text-blue-800">
                                        //     Edit
                                        // </button> */}

                                        <button onClick={() => {
                                            onDelete(category.categoryId)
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
export default Category

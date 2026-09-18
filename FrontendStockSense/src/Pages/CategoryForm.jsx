import { useEffect, useState } from "react"
import { Link, useNavigate } from "react-router-dom"
import { createCategory, getCategoryById, updateCategory } from "../Services/CategoryService"
import { useParams } from "react-router-dom"


const CreateCategory = () => {
    const { id } = useParams();
    const navigate = useNavigate();

    const [categoryName, setCategoryName] = useState('')
    const [status, setStatus] = useState('ACTIVE')


    // console.log(id);

    //create

    const requestBody = {
        categoryName: categoryName,
        status: status
    };


    const formSubmitted = async (e) => {
        e.preventDefault();
        // console.log('clicked', categoryName, status);


        if (id) {
            await updateCategory(id,requestBody);

            navigate('/categories', {
                state: {
                    message: "Category successfully Updated!"
                }
            })
        } else {
            await createCategory(requestBody);

            navigate('/categories', {
                state: {
                    message: "Category successfully created!"
                }
            })
        }





    }

    //edit


    useEffect(() => {

        if (id) {
            getCategoryById(id).then((response) => {
                console.log(response.data)
                setCategoryName(response.data.categoryName)
                setStatus(response.data.status)
            })
        }
    }, [id]);




    return (
        <div className="min-h-screen bg-slate-50 p-6 md:p-10">

            {/* Header */}
            <div className="mb-8">
                <Link to='/categories'
                    className="mb-4 text-sm font-medium text-slate-500 hover:text-slate-800"
                >
                    ← Back to Categories
                </Link>

                <h1 className="text-3xl font-bold text-slate-800">
                    Create Category
                </h1>

                <p className="mt-2 text-sm text-slate-500">
                    Add a new product category
                </p>
            </div>


            {/* Form */}
            <div className="w-full rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">


                <form onSubmit={formSubmitted}>

                    {/* Category Name */}
                    <div className="mb-6">

                        <label className="mb-2 block text-sm font-medium text-slate-700">
                            Category Name
                        </label>

                        <input onChange={(e) => {
                            setCategoryName(e.target.value)
                        }}
                            value={categoryName}
                            type="text"
                            placeholder="Enter category name"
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



                        <Link to='/categories' className="rounded-xl border border-slate-300 px-5 py-3 text-sm font-medium text-slate-600 transition hover:bg-slate-50">
                            Cancel
                        </Link>

                        {


                            id ? (

                                <button onClick={() => {

                                }}
                                    type="submit"
                                    className="rounded-xl bg-slate-800 px-5 py-3 text-sm font-medium text-white shadow-sm transition hover:bg-slate-700"
                                >
                                    Update Category
                                </button>
                            ) : (

                                <button onClick={() => {

                                }}
                                    type="submit"
                                    className="rounded-xl bg-slate-800 px-5 py-3 text-sm font-medium text-white shadow-sm transition hover:bg-slate-700"
                                >
                                    Create Category
                                </button>
                            )
                        }





                    </div>

                </form>

            </div>

        </div>
    )
}

export default CreateCategory

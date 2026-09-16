import { Link } from "react-router-dom"

const CreateCategory = () => {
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

                <form >

                    {/* Category Name */}
                    <div className="mb-6">

                        <label className="mb-2 block text-sm font-medium text-slate-700">
                            Category Name
                        </label>

                        <input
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

                        <select
                            className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm outline-none transition focus:border-slate-500 focus:ring-2 focus:ring-slate-200"
                        >
                            <option value="ACTIVE">ACTIVE</option>
                            <option value="INACTIVE">INACTIVE</option>
                        </select>

                    </div>


                    {/* Buttons */}
                    <div className="flex justify-end gap-3">

                        <button
                            type="button"
                            className="rounded-xl border border-slate-300 px-5 py-3 text-sm font-medium text-slate-600 transition hover:bg-slate-50"
                        >
                            Cancel
                        </button>

                        <button
                            type="submit"
                            className="rounded-xl bg-slate-800 px-5 py-3 text-sm font-medium text-white shadow-sm transition hover:bg-slate-700"
                        >
                            Create Category
                        </button>

                    </div>

                </form>

            </div>

        </div>
  )
}

export default CreateCategory

import AuthenticatedLayout from "@/Layouts/AuthenticatedLayout.jsx";
import { Head, useForm, usePage } from "@inertiajs/react";
import { useEffect } from "react";
import { toast } from "react-toastify";

const AddBrands = () => {
    const { data, reset, setData, post, processing, errors } = useForm({
        name: "",
        image: null, // 🔹 এখানে image এর পরিবর্তে logo রাখছি
    });

    const handleSubmit = (e) => {
        e.preventDefault();
        post(route("admin.brands.store"), {
            forceFormData: true,
            onSuccess: () => {
                reset();
            },
        });
    };

    const { props } = usePage();
    const success = props.flash?.success;
    const error = props.flash?.error;

    useEffect(() => {
        if (success) toast.success(success);
        if (error) toast.error(error);
    }, [success, error]);

    return (
        <AuthenticatedLayout
            header={<h2 className="text-xl font-semibold leading-tight text-gray-800">Add Brand</h2>}
        >
            <Head title="Add Brand" />

            <div className="py-8">
                <div className="mx-auto max-w-7xl sm:px-5 lg:px-5">
                    <div className="overflow-hidden bg-white shadow-sm sm:rounded-lg">
                        <div className="relative flex flex-col w-full h-full text-gray-700 bg-white shadow-md rounded-lg bg-clip-border">
                            <div className="relative flex w-full flex-col rounded-lg bg-white border border-slate-200 shadow-sm">
                                <div className="relative m-2.5 items-center flex flex-col justify-center text-white h-24 rounded-md bg-slate-800">
                                    <h3 className="text-white text-xl">Add Brand</h3>
                                </div>
                                <div className="p-6">
                                    <form className="mt-8 flex flex-col" onSubmit={handleSubmit}>
                                        {/* Brand Name */}
                                        <div>
                                            <label className="block mb-1 text-sm text-slate-600 mt-2">
                                                Brand Name
                                            </label>
                                            <input
                                                type="text"
                                                value={data.name}
                                                onChange={(e) => setData("name", e.target.value)}
                                                className="w-full bg-transparent placeholder:text-slate-400 text-slate-700 text-sm border border-slate-200 rounded-md pl-3 pr-20 py-2 transition duration-300 ease focus:outline-none focus:border-slate-400 hover:border-slate-300 shadow-sm focus:shadow"
                                                placeholder="Enter Brand Name"
                                            />
                                            {errors.name && (
                                                <p className="text-red-500 text-sm mt-1">{errors.name}</p>
                                            )}
                                        </div>

                                        {/* Brand Logo */}
                                        <div className="col-span-full mt-4">
                                            <label className="block text-sm font-medium text-slate-600">
                                                Brand Logo
                                            </label>
                                            <div className="mt-2 flex justify-center rounded-lg border border-dashed border-slate-300 px-6 py-10">
                                                <div className="text-center">
                                                    <input
                                                        type="file"
                                                        onChange={(e) => setData("image", e.target.files[0])}
                                                        className="block w-full text-sm text-gray-500
                                                        file:mr-4 file:py-2 file:px-4
                                                        file:rounded-md file:border-0
                                                        file:text-sm file:font-semibold
                                                        file:bg-slate-700 file:text-white
                                                        hover:file:bg-slate-600
                                                        "
                                                    />
                                                    {errors.image && (
                                                        <p className="text-red-500 text-sm mt-1">{errors.image}</p>
                                                    )}
                                                </div>
                                            </div>
                                        </div>

                                        {/* Submit Button */}
                                        <button
                                            type="submit"
                                            disabled={processing}
                                            className="w-full mt-6 rounded-md bg-slate-800 py-2 px-4 border border-transparent text-center text-sm text-white transition-all shadow-md hover:shadow-lg focus:bg-slate-700 active:bg-slate-700 disabled:opacity-50"
                                        >
                                            {processing ? "Adding..." : "Add Brand"}
                                        </button>
                                    </form>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
};

export default AddBrands;

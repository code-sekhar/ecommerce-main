import AuthenticatedLayout from "@/Layouts/AuthenticatedLayout.jsx";
import { Head, useForm, usePage } from "@inertiajs/react";
import { useEffect } from "react";
import { toast } from "react-toastify";

const AddBikeModel = () => {
    const { bikes } = usePage().props; // Brand list from controller

    const { data, reset, setData, post, processing, errors } = useForm({
        name: "",
        bike_model_code: "",
        image: null,
        bikes_brand_id: "",
        status: "active",
    });
//admin.bike-models.store
//admin.bike-models.destroy
    const handleSubmit = (e) => {
        e.preventDefault();
        post(route("admin.bike-models.store"), {
            forceFormData: true,
            // onSuccess: () => {
            //     reset();
            // },
             onSuccess: () => {
                reset();
                // optional: show message or reload
                toast.success("Bike Model added successfully!");
            },
            onError: (errors) => {
                console.error(errors);
                toast.error("Failed to add bike model!");
            }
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
            header={<h2 className="text-xl font-semibold leading-tight text-gray-800">Add Bike Model</h2>}
        >
            <Head title="Add Bike Model" />

            <div className="py-8">
                <div className="mx-auto max-w-7xl sm:px-5 lg:px-5">
                    <div className="overflow-hidden bg-white shadow-sm sm:rounded-lg">
                        <div className="relative flex flex-col w-full h-full text-gray-700 bg-white shadow-md rounded-lg bg-clip-border">
                            <div className="relative flex w-full flex-col rounded-lg bg-white border border-slate-200 shadow-sm">
                                <div className="relative m-2.5 items-center flex flex-col justify-center text-white h-24 rounded-md bg-slate-800">
                                    <h3 className="text-white text-xl">Add Bike Model</h3>
                                </div>

                                <div className="p-6">
                                    <form className="mt-8 flex flex-col" onSubmit={handleSubmit}>

                                        {/* Brand Select */}
                                        <div>
                                            <label className="block mb-1 text-sm text-slate-600 mt-2">
                                                Select Bike Brand
                                            </label>
                                            <select
                                                value={data.bikes_brand_id}
                                                onChange={(e) =>
                                                    setData("bikes_brand_id", e.target.value)
                                                }
                                                className="w-full bg-transparent text-slate-700 text-sm border border-slate-200 rounded-md pl-3 pr-20 py-2 focus:outline-none focus:border-slate-400 hover:border-slate-300 shadow-sm"
                                            >
                                                <option value="">-- Select Brand --</option>
                                                {bikes?.map((brand) => (
                                                    <option key={brand.id} value={brand.id}>
                                                        {brand.name}
                                                    </option>
                                                ))}
                                            </select>
                                            {errors.bikes_brand_id && (
                                                <p className="text-red-500 text-sm mt-1">
                                                    {errors.bikes_brand_id}
                                                </p>
                                            )}
                                        </div>

                                        {/* Model Name */}
                                        <div className="mt-4">
                                            <label className="block mb-1 text-sm text-slate-600">
                                                Model Name
                                            </label>
                                            <input
                                                type="text"
                                                value={data.name}
                                                onChange={(e) => setData("name", e.target.value)}
                                                className="w-full bg-transparent text-slate-700 text-sm border border-slate-200 rounded-md pl-3 py-2 shadow-sm focus:outline-none focus:border-slate-400"
                                                placeholder="Enter Model Name"
                                            />
                                            {errors.name && (
                                                <p className="text-red-500 text-sm mt-1">{errors.name}</p>
                                            )}
                                        </div>

                                        {/* Model Code */}
                                        <div className="mt-4">
                                            <label className="block mb-1 text-sm text-slate-600">
                                                Model Code (Optional)
                                            </label>
                                            <input
                                                type="text"
                                                value={data.bike_model_code}
                                                onChange={(e) => setData("bike_model_code", e.target.value)}
                                                className="w-full bg-transparent text-slate-700 text-sm border border-slate-200 rounded-md pl-3 py-2 shadow-sm focus:outline-none focus:border-slate-400"
                                                placeholder="Enter Model Code"
                                            />
                                            {errors.bike_model_code && (
                                                <p className="text-red-500 text-sm mt-1">
                                                    {errors.bike_model_code}
                                                </p>
                                            )}
                                        </div>

                                        {/* Model Image */}
                                        <div className="col-span-full mt-4">
                                            <label className="block text-sm font-medium text-slate-600">
                                                Model Image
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
                                                            hover:file:bg-slate-600"
                                                    />
                                                    {errors.image && (
                                                        <p className="text-red-500 text-sm mt-1">{errors.image}</p>
                                                    )}
                                                </div>
                                            </div>
                                        </div>

                                        {/* Status */}
                                        <div className="mt-4">
                                            <label className="block mb-1 text-sm text-slate-600">
                                                Status
                                            </label>
                                            <select
                                                value={data.status}
                                                onChange={(e) => setData("status", e.target.value)}
                                                className="w-full bg-transparent text-slate-700 text-sm border border-slate-200 rounded-md pl-3 py-2 shadow-sm focus:outline-none focus:border-slate-400"
                                            >
                                                <option value="active">Active</option>
                                                <option value="inactive">Inactive</option>
                                            </select>
                                            {errors.status && (
                                                <p className="text-red-500 text-sm mt-1">{errors.status}</p>
                                            )}
                                        </div>

                                        {/* Submit */}
                                        <button
                                            type="submit"
                                            disabled={processing}
                                            className="w-full mt-6 rounded-md bg-slate-800 py-2 px-4 text-center text-sm text-white shadow-md hover:shadow-lg disabled:opacity-50"
                                        >
                                            {processing ? "Adding..." : "Add Model"}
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

export default AddBikeModel;

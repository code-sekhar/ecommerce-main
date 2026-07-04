import { Head, usePage, Link, router } from "@inertiajs/react";
import AuthenticatedLayout from "@/Layouts/AuthenticatedLayout.jsx";
import { useState } from "react";
import { FaEdit, FaTrash } from "react-icons/fa";

const BikeModels = () => {
    const { bikeModels } = usePage().props; // Paginated data
    const [openMenu, setOpenMenu] = useState(null);

    const toggleMenu = (id) => {
        setOpenMenu(openMenu === id ? null : id);
    };

    const handleDelete = (id) => {
        if (confirm("Are you sure you want to delete this model?")) {
            router.delete(route("admin.bike-models.destroy", id), {
                preserveScroll: true,
                 onSuccess: () => {
                                // optional: show message or reload
                                toast.success("Bike Model deleted successfully!");
                            },
                            onError: (errors) => {
                                console.error(errors);
                                toast.error("Failed to delete bike model!");
                            }
            });
        }
    };

    return (
        <AuthenticatedLayout
            header={
                <h2 className="text-xl font-semibold leading-tight text-gray-800">
                    Bike Models
                </h2>
            }
        >
            <Head title="Bike Models" />

            <div className="py-8">
                <div className="mx-auto max-w-7xl sm:px-5 lg:px-5">
                    <div className="overflow-hidden bg-white shadow-sm sm:rounded-lg">
                        <div className="relative flex flex-col w-full h-full overflow-x-auto text-gray-700 bg-white shadow-md rounded-lg bg-clip-border">
                            <table className="w-full text-left table-auto min-w-max text-slate-800">
                                <thead>
                                    <tr className="text-slate-500 border-b border-slate-300 bg-slate-50">
                                        <th className="p-4 text-sm font-medium">Brand</th>
                                        <th className="p-4 text-sm font-medium">Model Name</th>
                                        <th className="p-4 text-sm font-medium">Model Code</th>
                                        <th className="p-4 text-sm font-medium">Image</th>
                                        <th className="p-4 text-sm font-medium">Status</th>
                                        <th className="p-4 text-sm font-medium">Action</th>
                                    </tr>
                                </thead>

                                <tbody>
                                    {bikeModels.data && bikeModels.data.length > 0 ? (
                                        bikeModels.data.map((model) => (
                                            <tr
                                                key={model.id}
                                                className="hover:bg-slate-50 border-b border-slate-200"
                                            >
                                                {/* Brand Name */}
                                                <td className="py-2 px-4 font-semibold">
                                                    {model.brand?.name || "-"}
                                                </td>

                                                {/* Model Name */}
                                                <td className="py-2 px-4 font-semibold">
                                                    {model.name}
                                                </td>

                                                {/* Model Code */}
                                                <td className="py-2 px-4">
                                                    {model.bike_model_code || "-"}
                                                </td>

                                                {/* Model Image */}
                                                <td className="py-2 px-4">
                                                    <img
                                                        src={model.image_url}
                                                        alt={model.name}
                                                        className="w-12 h-12 object-cover rounded-md border"
                                                    />
                                                </td>

                                                {/* Status */}
                                                <td className="py-2 px-4">
                                                    <span
                                                        className={`px-3 py-1 rounded-full text-xs font-medium ${
                                                            model.status === "active"
                                                                ? "bg-green-100 text-green-700"
                                                                : "bg-red-100 text-red-700"
                                                        }`}
                                                    >
                                                        {model.status}
                                                    </span>
                                                </td>

                                                {/* Action */}
                                                <td className="py-2 px-4 relative">
                                                    <button
                                                        onClick={() => toggleMenu(model.id)}
                                                        className="inline-flex items-center text-sm font-medium hover:bg-gray-100 p-1.5 text-center text-gray-500 hover:text-gray-800 rounded-lg"
                                                    >
                                                        <svg
                                                            className="w-5 h-5"
                                                            aria-hidden="true"
                                                            fill="currentColor"
                                                            viewBox="0 0 20 20"
                                                        >
                                                            <path d="M6 10a2 2 0 11-4 0 2 2 0 014 0zM12 10a2 2 0 11-4 0 2 2 0 014 0zM16 12a2 2 0 100-4 2 2 0 000 4z" />
                                                        </svg>
                                                    </button>

                                                    {openMenu === model.id && (
                                                        <div className="absolute mt-2 w-28 bg-white shadow-lg rounded-md border z-10">
                                                            <Link
                                                                href={route(
                                                                    "admin.bike-models.edit",
                                                                    model.id
                                                                )}
                                                                className="flex items-center px-3 py-2 hover:bg-gray-100 w-full"
                                                            >
                                                                <FaEdit className="mr-2" /> Edit
                                                            </Link>

                                                            <button
                                                                onClick={() =>
                                                                    handleDelete(model.id)
                                                                }
                                                                className="flex items-center px-3 py-2 hover:bg-gray-100 w-full text-red-600"
                                                            >
                                                                <FaTrash className="mr-2" /> Delete
                                                            </button>
                                                        </div>
                                                    )}
                                                </td>
                                            </tr>
                                        ))
                                    ) : (
                                        <tr>
                                            <td
                                                colSpan="6"
                                                className="p-4 px-4 text-center text-slate-500"
                                            >
                                                No bike models found.
                                            </td>
                                        </tr>
                                    )}
                                </tbody>
                            </table>

                            {/* Pagination */}
                            {bikeModels.links.length > 3 && (
                                <div className="flex justify-center items-center p-4 border-t">
                                    <nav className="inline-flex rounded-md shadow-sm -space-x-px">
                                        {bikeModels.links.map((link, index) => (
                                            <Link
                                                key={index}
                                                href={link.url || "#"}
                                                className={`px-3 py-2 border text-sm font-medium ${
                                                    link.active
                                                        ? "bg-blue-500 text-white border-blue-500"
                                                        : "bg-white text-gray-700 hover:bg-gray-100 border-gray-300"
                                                } ${
                                                    !link.url
                                                        ? "opacity-50 cursor-not-allowed"
                                                        : ""
                                                }`}
                                                dangerouslySetInnerHTML={{
                                                    __html: link.label,
                                                }}
                                            />
                                        ))}
                                    </nav>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
};

export default BikeModels;

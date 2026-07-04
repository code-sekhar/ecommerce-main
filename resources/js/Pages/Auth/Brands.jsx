import { Head, usePage, Link, router } from "@inertiajs/react";
import AuthenticatedLayout from "@/Layouts/AuthenticatedLayout.jsx";
import { useState } from "react";
import { FaEdit, FaTrash } from "react-icons/fa";

const Brands = () => {
    const { brands } = usePage().props; // Laravel থেকে paginate() এর রেজাল্ট আসবে
    const [openMenu, setOpenMenu] = useState(null);
    const [editData, setEditData] = useState(null);
    const openEditModal = (brand) => {
        setEditData(brand);
    };

    const toggleMenu = (id) => {
        setOpenMenu(openMenu === id ? null : id);
    };

    const handleDelete = (id) => {
        if (confirm("Are you sure you want to delete this brand?")) {
            router.delete(route("admin.brands.destroy", id), {
                preserveScroll: true,
            });
        }
    };
    const updateBrand = () => {
        const formData = new FormData();

        formData.append("name", editData.name);
        formData.append("status", editData.status || "active");

        if (editData.image) {
            formData.append("image", editData.image);
        }

        router.post(route("admin.brands.update", editData.id), {
            _method: "PUT",
            ...Object.fromEntries(formData),
        }, {
            forceFormData: true,
            onSuccess: () => setEditData(null),
        });
    };

    return (
        <AuthenticatedLayout
            header={
                <h2 className="text-xl font-semibold leading-tight text-gray-800">
                    Brand
                </h2>
            }
        >
            <Head title="Brand" />
            <div className="py-8">
                <div className="mx-auto max-w-7xl sm:px-5 lg:px-5">
                    <div className="overflow-hidden bg-white shadow-sm sm:rounded-lg">
                        <div className="relative flex flex-col w-full h-full overflow-x-auto text-gray-700 bg-white shadow-md rounded-lg bg-clip-border">
                            <table className="w-full text-left table-auto min-w-max text-slate-800">
                                <thead>
                                <tr className="text-slate-500 border-b border-slate-300 bg-slate-50">
                                    <th className="p-4 text-sm font-medium">Brand Name</th>
                                    <th className="p-4 text-sm font-medium">Brand Logo</th>
                                    <th className="p-4 text-sm font-medium">Brand Status</th>
                                    <th className="p-4 text-sm font-medium">Action</th>
                                </tr>
                                </thead>
                                <tbody>
                                {brands.data && brands.data.length > 0 ? (
                                    brands.data.map((brand) => (
                                        <tr
                                            key={brand.id}
                                            className="hover:bg-slate-50 border-b border-slate-200"
                                        >
                                            <td className="py-2 px-4 font-semibold">
                                                {brand.name}
                                            </td>
                                            <td className="py-2 px-4">
                                                <img
                                                    src={brand.image_url}
                                                    alt={brand.name}
                                                    className="w-12 h-12 object-cover rounded-md border"
                                                />
                                            </td>
                                            <td className="py-2 px-4">
                                                    <span
                                                        className={`px-3 py-1 rounded-full text-xs font-medium ${
                                                            brand.status === "active"
                                                                ? "bg-green-100 text-green-700"
                                                                : "bg-red-100 text-red-700"
                                                        }`}
                                                    >
                                                        {brand.status}
                                                    </span>
                                            </td>
                                            <td className="py-2 px-4 relative">
                                                <button
                                                    onClick={() => toggleMenu(brand.id)}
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

                                                {openMenu === brand.id && (
                                                    <div className="absolute mt-2 w-28 bg-white shadow-lg rounded-md border z-10">
                                                        <button
                                                            onClick={() => openEditModal(brand)}
                                                            className="flex items-center px-3 py-2 hover:bg-gray-100 w-full"
                                                        >
                                                            <FaEdit className="mr-2" /> Edit
                                                        </button>
                                                        <button
                                                            onClick={() => handleDelete(brand.id)}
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
                                            colSpan="4"
                                            className="p-4 px-4 text-center text-slate-500"
                                        >
                                            No brands found.
                                        </td>
                                    </tr>
                                )}
                                </tbody>
                            </table>

                            {/* Pagination */}
                            {brands.links.length > 3 && (
                                <div className="flex justify-center items-center p-4 border-t">
                                    <nav className="inline-flex rounded-md shadow-sm -space-x-px">
                                        {brands.links.map((link, index) => (
                                            <Link
                                                key={index}
                                                href={link.url || "#"}
                                                className={`px-3 py-2 border text-sm font-medium ${
                                                    link.active
                                                        ? "bg-blue-500 text-white border-blue-500"
                                                        : "bg-white text-gray-700 hover:bg-gray-100 border-gray-300"
                                                } ${!link.url ? "opacity-50 cursor-not-allowed" : ""}`}
                                                dangerouslySetInnerHTML={{ __html: link.label }}
                                            />
                                        ))}
                                    </nav>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </div>
            {editData && (
                <div className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center z-50">
                    <div className="bg-white p-6 rounded-lg w-96 shadow-lg">

                        <h2 className="text-lg font-semibold mb-4">Edit Brand</h2>

                        <input
                            type="text"
                            value={editData.name}
                            onChange={(e) =>
                                setEditData({ ...editData, name: e.target.value })
                            }
                            className="w-full border px-3 py-2 rounded mb-3"
                        />

                        {editData.image_url && (
                            <img
                                src={editData.image_url}
                                className="w-20 h-20 object-cover rounded mb-3"
                            />
                        )}

                        <input
                            type="file"
                            onChange={(e) =>
                                setEditData({
                                    ...editData,
                                    image: e.target.files[0],
                                    image_url: URL.createObjectURL(e.target.files[0]),
                                })
                            }
                            className="mb-3"
                        />

                        <div className="flex justify-end gap-3">
                            <button
                                onClick={() => setEditData(null)}
                                className="px-4 py-2 bg-gray-200 rounded"
                            >
                                Cancel
                            </button>

                            <button
                                onClick={updateBrand}
                                className="px-4 py-2 bg-blue-500 text-white rounded"
                            >
                                Update
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </AuthenticatedLayout>
    );
};

export default Brands;

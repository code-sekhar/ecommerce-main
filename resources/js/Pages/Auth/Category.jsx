import { Head, usePage, Link,router  } from "@inertiajs/react";
import AuthenticatedLayout from "@/Layouts/AuthenticatedLayout.jsx";
import { useState } from "react";
import { FaEdit, FaTrash } from "react-icons/fa";
import React from "react";

const Category = () => {
    const { categories } = usePage().props; // Laravel থেকে paginate() এর রেজাল্ট আসবে
    const [openMenu, setOpenMenu] = useState(null);
    const [openCategory, setOpenCategory] = useState(null);
    const [editData, setEditData] = useState(null);
    const openEditModal = (category) => {
        setEditData(category);
    };
    const updateCategory = () => {
        const formData = new FormData();

        formData.append("name", editData.name);
        formData.append("status", editData.status || "active");

        if (editData.image) {
            formData.append("image", editData.image);
        }

        router.post(route("admin.categories.update", editData.id), formData, {
            forceFormData: true,
            onSuccess: () => setEditData(null),
        });
    };

    const toggleAccordion = (id) => {
        setOpenCategory(openCategory === id ? null : id);
    };

    const toggleStatus = (category) => {
            router.post(route("admin.categories.update", category.id), {
                name: category.name,
                status: category.status === "active" ? "inactive" : "active",
            }, {
                preserveScroll: true,
            });
        };

    const toggleMenu = (id) => {
        setOpenMenu(openMenu === id ? null : id);
    };

    const handleDelete = (id) => {
        if (confirm("Are you sure you want to delete this category?")) {
            router.delete(route("admin.categories.destroy", id), {
                preserveScroll: true,
            });
        }
    };
    return (
        <AuthenticatedLayout
            header={
                <h2 className="text-xl font-semibold leading-tight text-gray-800">
                    Category
                </h2>
            }
        >
            <Head title="Category" />
            <div className="py-8">
                <div className="mx-auto max-w-7xl sm:px-5 lg:px-5">
                    <div className="overflow-hidden bg-white shadow-sm sm:rounded-lg">
                        <div className="relative flex flex-col w-full h-full overflow-x-auto text-gray-700 bg-white shadow-md rounded-lg bg-clip-border">
                            <table className="w-full text-left table-auto min-w-max text-slate-800">
                                <thead>
                                <tr className="text-slate-500 border-b border-slate-300 bg-slate-50">
                                    <th className="p-4 text-sm font-medium">Category Name</th>
                                    <th className="p-4 text-sm font-medium">Category Image</th>
                                    <th className="p-4 text-sm font-medium">Category Status</th>
                                    <th className="p-4 text-sm font-medium">Action</th>
                                </tr>
                                </thead>
                                <tbody>
                                {categories.data && categories.data.length > 0 ? (
                                    categories.data.map((category) => (
                                        <React.Fragment key={category.id}>

                                            {/* 🔹 Parent Row */}
                                            <tr className="border-b bg-white hover:bg-gray-50">

                                                {/* Name + Accordion Toggle */}
                                                <td className="px-4 py-3 font-semibold flex items-center gap-2">

                                                    {/* 🔽 ADD THIS BUTTON */}
                                                    <button
                                                        onClick={() => toggleAccordion(category.id)}
                                                        className="text-gray-500"
                                                    >
                                                        {openCategory === category.id ? "▼" : "▶"}
                                                    </button>

                                                    {/* Status Toggle */}
                                                    <label className="inline-flex items-center cursor-pointer">
                                                        <input
                                                            type="checkbox"
                                                            checked={category.status === "active"}
                                                            onChange={() => toggleStatus(category)}
                                                            className="sr-only peer"
                                                        />
                                                        <div className="w-11 h-6 bg-gray-200 rounded-full peer peer-checked:bg-green-500 relative">
                                                            <div className="absolute left-1 top-1 w-4 h-4 bg-white rounded-full transition peer-checked:translate-x-5"></div>
                                                        </div>
                                                    </label>

                                                    {category.name}
                                                </td>

                                                {/* Image */}
                                                <td className="px-4 py-3">
                                                    <img
                                                        src={category.image_url}
                                                        className="w-12 h-12 rounded border"
                                                    />
                                                </td>

                                                {/* Status */}
                                                <td className="px-4 py-3">
                                                    <span className="bg-green-100 text-green-700 px-2 py-1 rounded text-xs">
                                                        {category.status}
                                                    </span>
                                                </td>

                                                {/* Action */}
                                                <td className="px-4 py-3 flex gap-3">
                                                    <button
                                                        onClick={() => openEditModal(category)}
                                                        className="text-blue-500"
                                                    >
                                                        <FaEdit />
                                                    </button>

                                                    <button
                                                        onClick={() => handleDelete(category.id)}
                                                        className="text-red-500"
                                                    >
                                                        <FaTrash />
                                                    </button>
                                                </td>
                                            </tr>

                                            {/* 🔽 Accordion Content */}
                                            {openCategory === category.id && category.children.length > 0 && (
                                                <tr className="bg-gray-50">
                                                    <td colSpan="4" className="px-6 py-0">
                                                        <div
                                                            className={`overflow-hidden transition-all duration-300 ${
                                                                openCategory === category.id ? "max-h-96 py-3" : "max-h-0"
                                                            }`}
                                                        >
                                                            {category.children.map((child) => (
                                                                <div
                                                                    key={child.id}
                                                                    className="flex justify-between items-center border-b py-2"
                                                                >
                                                                    <span className="text-sm text-gray-700">
                                                                        ↳ {child.name}
                                                                    </span>

                                                                    <div className="flex gap-3">
                                                                        <button
                                                                            onClick={() => openEditModal(child)}
                                                                            className="text-blue-500 text-sm"
                                                                        >
                                                                            Edit
                                                                        </button>

                                                                        <button
                                                                            onClick={() => handleDelete(child.id)}
                                                                            className="text-red-500 text-sm"
                                                                        >
                                                                            Delete
                                                                        </button>
                                                                    </div>
                                                                </div>
                                                            ))}
                                                        </div>
                                                    </td>
                                                </tr>
                                            )}

                                        </React.Fragment>
                                    ))
                                ) : (
                                    <tr>
                                        <td colSpan="4" className="text-center py-4 text-gray-500">
                                            No categories found.
                                        </td>
                                    </tr>
                                )}
                                </tbody>
                            </table>

                            {/* Pagination */}
                            {/*{categories.links && categories.links.length > 3 && (*/}
                            {/*    <div className="flex justify-center items-center p-4 border-t">*/}
                            {/*        <nav className="inline-flex rounded-md shadow-sm -space-x-px">*/}
                            {/*            {categories.links.map((link, index) => (*/}
                            {/*                <Link*/}
                            {/*                    key={index}*/}
                            {/*                    href={link.url || "#"}*/}
                            {/*                    className={`px-3 py-1 text-sm border ${*/}
                            {/*                        link.active*/}
                            {/*                            ? "bg-blue-500 text-white border-blue-500"*/}
                            {/*                            : "bg-white text-gray-700 hover:bg-gray-100 border-gray-300"*/}
                            {/*                    }`}*/}
                            {/*                    dangerouslySetInnerHTML={{ __html: link.label }}*/}
                            {/*                />*/}
                            {/*            ))}*/}
                            {/*        </nav>*/}
                            {/*    </div>*/}
                            {/*)}*/}
                            {/* Pagination */}
                            {/* Pagination */}
                            {categories.links.length > 3 && (
                                <div className="flex justify-center items-center p-4 border-t">
                                    <nav className="inline-flex rounded-md shadow-sm -space-x-px">
                                        {categories.links.map((link, index) => (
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

                        <h2 className="text-lg font-semibold mb-4">Edit Category</h2>

                        {/* Name */}
                        <input
                            type="text"
                            value={editData.name}
                            onChange={(e) =>
                                setEditData({ ...editData, name: e.target.value })
                            }
                            className="w-full border px-3 py-2 rounded mb-3"
                        />

                        {/*  Image Preview */}
                        {editData.image_url && (
                            <img
                                src={editData.image_url}
                                className="w-20 h-20 object-cover rounded mb-3"
                            />
                        )}

                        {/*  Image Upload */}
                        <input
                            type="file"
                            onChange={(e) =>
                                setEditData({
                                    ...editData,
                                    image: e.target.files[0],
                                    image_url: URL.createObjectURL(e.target.files[0]),
                                })
                            }
                            className="form-control form-control-lg cursor-pointer bg-neutral-secondary-medium border border-default-medium text-heading text-sm rounded-base focus:ring-brand focus:border-brand block w-full shadow-xs placeholder:text-body mb-3"
                        />

                        <div className="flex justify-end gap-3">
                            <button
                                onClick={() => setEditData(null)}
                                className="px-4 py-2 bg-gray-200 rounded"
                            >
                                Cancel
                            </button>

                            <button
                                onClick={() => updateCategory()}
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

export default Category;

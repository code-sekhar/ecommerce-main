import { Head, usePage, Link, router } from "@inertiajs/react";
import AuthenticatedLayout from "@/Layouts/AuthenticatedLayout.jsx";
import { useState } from "react";
import { FaEdit, FaTrash } from "react-icons/fa";

const Advertisement = () => {

    const { advertisements } = usePage().props;

    const [openMenu, setOpenMenu] = useState(null);

    const toggleMenu = (id) => {
        setOpenMenu(openMenu === id ? null : id);
    };

    const handleDelete = (id) => {

        if (confirm("Are you sure you want to delete this advertisement?")) {

            router.delete(route("admin.advertisement.destroy", id), {
                preserveScroll: true,
            });

        }

    };

    return (

        <AuthenticatedLayout

            header={
                <h2 className="text-xl font-semibold leading-tight text-gray-800">
                    Advertisement
                </h2>
            }

        >

            <Head title="Advertisement" />

            <div className="py-8">

                <div className="mx-auto max-w-7xl sm:px-5 lg:px-5">

                    <div className="overflow-hidden bg-white shadow-sm sm:rounded-lg">

                        <div className="relative flex flex-col w-full overflow-x-auto text-gray-700 bg-white shadow-md rounded-lg">

                            <table className="w-full text-left table-auto">

                                <thead>

                                <tr className="border-b bg-slate-50">

                                    <th className="p-4">Image</th>

                                    <th className="p-4">Title</th>

                                    <th className="p-4">Subtitle</th>

                                    <th className="p-4">Offer</th>

                                    <th className="p-4">Youtube</th>

                                    <th className="p-4">Status</th>

                                    <th className="p-4">Action</th>

                                </tr>

                                </thead>

                                <tbody>

                                {advertisements.data.length > 0 ? (

                                    advertisements.data.map((item) => (

                                        <tr
                                            key={item.id}
                                            className="border-b hover:bg-gray-50"
                                        >

                                            <td className="p-3">

                                                <img
                                                    src={item.image_url}
                                                    className="w-16 h-16 rounded object-cover border"
                                                />

                                            </td>

                                            <td>{item.title}</td>

                                            <td>{item.subtitle}</td>

                                            <td>

                                                <span className="bg-red-500 text-white px-2 py-1 rounded">

                                                    {item.offer_text}

                                                </span>

                                            </td>

                                            <td>

                                                <a
                                                    href={item.youtube_url}
                                                    target="_blank"
                                                    className="text-blue-600 underline"
                                                >

                                                    Watch

                                                </a>

                                            </td>

                                            <td>

                                                <span
                                                    className={`px-3 py-1 rounded-full text-xs font-medium ${
                                                        item.status === "active"
                                                            ? "bg-green-100 text-green-700"
                                                            : "bg-red-100 text-red-700"
                                                    }`}
                                                >

                                                    {item.status}

                                                </span>

                                            </td>

                                            <td className="relative">

                                                <button
                                                    onClick={() => toggleMenu(item.id)}
                                                    className="p-2"
                                                >
                                                    •••
                                                </button>

                                                {openMenu === item.id && (

                                                    <div className="absolute right-0 bg-white border rounded shadow w-28">

                                                        <Link

                                                            href={route("admin.advertisement.edit", item.id)}

                                                            className="flex items-center px-3 py-2 hover:bg-gray-100"

                                                        >

                                                            <FaEdit className="mr-2"/>

                                                            Edit

                                                        </Link>

                                                        <button

                                                            onClick={() => handleDelete(item.id)}

                                                            className="flex items-center px-3 py-2 hover:bg-gray-100 text-red-600 w-full"

                                                        >

                                                            <FaTrash className="mr-2"/>

                                                            Delete

                                                        </button>

                                                    </div>

                                                )}

                                            </td>

                                        </tr>

                                    ))

                                ) : (

                                    <tr>

                                        <td
                                            colSpan="7"
                                            className="text-center py-5 text-gray-500"
                                        >

                                            No Advertisement Found.

                                        </td>

                                    </tr>

                                )}

                                </tbody>

                            </table>

                            {/* Pagination */}

                            {advertisements.links.length > 3 && (

                                <div className="flex justify-center p-5">

                                    {advertisements.links.map((link, index) => (

                                        <Link

                                            key={index}

                                            href={link.url || "#"}

                                            dangerouslySetInnerHTML={{
                                                __html: link.label,
                                            }}

                                            className={`px-4 py-2 border

                                            ${
                                                link.active
                                                    ? "bg-blue-500 text-white"
                                                    : ""
                                            }

                                            ${
                                                !link.url
                                                    ? "opacity-50 pointer-events-none"
                                                    : ""
                                            }

                                            `}

                                        />

                                    ))}

                                </div>

                            )}

                        </div>

                    </div>

                </div>

            </div>

        </AuthenticatedLayout>

    );

};

export default Advertisement;

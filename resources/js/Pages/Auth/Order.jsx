import { Head, usePage, Link, router } from "@inertiajs/react";
import AuthenticatedLayout from "@/Layouts/AuthenticatedLayout.jsx";
import { useState } from "react";
import { FaEye, FaTrash } from "react-icons/fa";

const Order = () => {
    const { orders } = usePage().props; // Laravel থেকে paginate() আসবে
    const [openMenu, setOpenMenu] = useState(null);

    const toggleMenu = (id) => setOpenMenu(openMenu === id ? null : id);

    const handleDelete = (id) => {
        if (confirm("Are you sure you want to delete this order?")) {
            router.delete(route("admin.orders.destroy", id), { preserveScroll: true });
        }
    };

    const formatDate = (dateString) => {
        if (!dateString) return "-";
        const date = new Date(dateString);
        return date.toLocaleString("en-IN", {
            day: "2-digit",
            month: "short",
            year: "numeric",
            hour: "2-digit",
            minute: "2-digit",
        });
    };

    const getStatusBadge = (status) => {
        switch (status) {
            case "pending":
                return "bg-warning text-dark";
            case "processing":
                return "bg-primary";
            case "completed":
                return "bg-success";
            case "cancelled":
                return "bg-danger";
            default:
                return "bg-secondary";
        }
    };

    return (
        <AuthenticatedLayout
            header={<h2 className="text-xl font-semibold leading-tight text-gray-800">Orders</h2>}
        >
            <Head title="Orders" />

            <div className="py-4">
                <div className="container-fluid">
                    <div className="card shadow-sm border-0">
                        <div className="card-body table-responsive">
                            <table className="table table-bordered align-middle">
                                <thead className="table-light">
                                    <tr className="text-slate-600 border-b border-slate-300 bg-slate-50">
                                        <th>Order Code</th>
                                        <th>Customer</th>
                                        <th>Email</th>
                                        <th>Phone</th>
                                        <th>Total Items</th>
                                        <th>Final Amount</th>
                                        <th>Payment Method</th>
                                        <th>Status</th>
                                        <th>Ordered On</th>
                                        <th>Action</th>
                                    </tr>
                                </thead>

                                <tbody>
                                    {orders.data && orders.data.length > 0 ? (
                                        orders.data.map((order) => (
                                            console.log(order),
                                            <tr key={order.id}>
                                                <td>#{order.order_code}</td>

                                                {/* ✅ Customer info from user relationship */}
                                                <td>{order.user?.name || "-"}</td>
                                                <td>{order.user?.email || "-"}</td>
                                                <td>{order.user?.phone || "-"}</td>

                                                {/* ✅ Count items */}
                                                <td>{order.items?.length || 0}</td>

                                                {/* ✅ Final amount */}
                                                <td>₹ {Number(order.final_amount || 0).toLocaleString()}</td>

                                                <td>{order.payment_method || "-"}</td>

                                                {/* ✅ Status Badge */}
                                                <td>
                                                    <span className={`badge ${getStatusBadge(order.status)}`}>
                                                        {order.status}
                                                    </span>
                                                </td>

                                                <td>{formatDate(order.created_at)}</td>

                                                {/* ✅ Dropdown menu */}
                                                <td className="position-relative text-center">
                                                    <button
                                                        className="btn btn-sm btn-outline-secondary"
                                                        onClick={() => toggleMenu(order.id)}
                                                    >
                                                        ⋮
                                                    </button>
                                                    {openMenu === order.id && (
                                                        <div className="dropdown-menu show position-absolute end-0 mt-2 shadow">
                                                            <Link
                                                                className="dropdown-item"
                                                                href={route("admin.orders.show", order.id)}
                                                            >
                                                                <FaEye className="me-2" /> View
                                                            </Link>
                                                            <button
                                                                className="dropdown-item text-danger"
                                                                onClick={() => handleDelete(order.id)}
                                                            >
                                                                <FaTrash className="me-2" /> Delete
                                                            </button>
                                                        </div>
                                                    )}
                                                </td>
                                            </tr>
                                        ))
                                    ) : (
                                        <tr>
                                            <td colSpan="10" className="text-center text-muted">
                                                No orders found.
                                            </td>
                                        </tr>
                                    )}
                                </tbody>
                            </table>

                            {/* ✅ Pagination */}
                            {orders.links?.length > 3 && (
                                <nav className="d-flex justify-content-center mt-3">
                                    <ul className="pagination">
                                        {orders.links.map((link, id) => (
                                            <li
                                                key={id}
                                                className={`page-item ${link.active ? "active" : ""} ${
                                                    !link.url ? "disabled" : ""
                                                }`}
                                            >
                                                <Link
                                                    className="page-link"
                                                    href={link.url || "#"}
                                                    dangerouslySetInnerHTML={{ __html: link.label }}
                                                />
                                            </li>
                                        ))}
                                    </ul>
                                </nav>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
};

export default Order;

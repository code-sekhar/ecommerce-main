import { Head, usePage, Link, router } from "@inertiajs/react";
import AuthenticatedLayout from "@/Layouts/AuthenticatedLayout.jsx";
import { useState } from "react";
import { FaEdit, FaTrash, FaStar } from "react-icons/fa";
import { toast } from "react-toastify";


const Products = () => {
    const { products } = usePage().props; // Laravel paginate() data
    //console.log(products.data);
    const [openMenu, setOpenMenu] = useState(null);


    const toggleMenu = (id) => setOpenMenu(openMenu === id ? null : id);


    const [file, setFile] = useState(null);

    const handleImport = (e) => {
        e.preventDefault();

        if (!file) {
            alert("Please select a file");
            return;
        }

        const formData = new FormData();
        formData.append("file", file);

        router.post(
            route("admin.products.import"),
            formData,
            {
                forceFormData: true,

                onSuccess: () => {
                    toast.success("Products imported successfully");
                },

                onError: (errors) => {
                    console.log(errors);
                    toast.error("Import failed");
                }
            }
        );
    };
    // const handleDelete = (id) => {
    //     if (confirm("Are you sure you want to delete this product?")) {
    //         router.delete(route("admin.products.destroy", id), { preserveScroll: true });
    //     }
    // };
    const handleDelete = (id) => {
    if (confirm("Are you sure you want to delete this product?")) {
        router.delete(route("admin.products.destroy", id), {
            preserveScroll: true,
            onSuccess: () => {
                // optional: show message or reload
                toast.success("Product deleted successfully!");
            },
            onError: (errors) => {
                console.error(errors);
                toast.error("Failed to delete product!");
            }
        });
    }
};
    const parseJSONField = (field) => {
        if (!field) return [];
        if (Array.isArray(field)) return field;

        try {
            return JSON.parse(field);
        } catch (e) {
            return field.split(",").map(item => item.trim());
        }
    }
    return (
        <AuthenticatedLayout
            header={<h2 className="text-xl font-semibold leading-tight text-gray-800">Products</h2>}
        >
            <Head title="Products" />
            <div className="py-4">
                <div className="container-fluid">
                    <div className="row">
                        <div className="col-lg-12">
                            <form onSubmit={handleImport}>
                                <input
                                    type="file"
                                    accept=".xlsx,.xls,.csv"
                                    onChange={(e) => setFile(e.target.files[0])}
                                />

                                <button
                                    type="submit"
                                    className="btn btn-primary"
                                >
                                    Import Products
                                </button>
                            </form>
                            <div className="card shadow-sm">
                                <div className="card-body table-responsive">
                                    <table className="table table-bordered align-middle">
                                        <thead className="table-light">
                                            <tr className="text-slate-500 border-b border-slate-300 bg-slate-50">
                                                <th>Image</th>
                                                {/* <th>Gallery</th> */}
                                                <th width={100}>Name</th>
                                                <th>Short Desc</th>
                                                <th>Description</th>
                                                <th>Price</th>
                                                <th>Discount</th>
                                                <th>Stock</th>
                                                <th>Brand</th>
                                                <th>Category</th>
                                                <th>Bike</th>
                                                <th>Badge</th>
                                                <th>Colors</th>
                                                <th>Sizes</th>
                                                <th>Rating</th>
                                                <th>Status</th>
                                                <th>Action</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {products.data && products.data.length > 0 ? (
                                                products.data.map((product) => (
                                                    console.log(product),
                                                    <tr key={product.id}>
                                                        {/* Main Image */}
                                                    <td>
                                                            {parseJSONField(product.images_gallery).map((img, id) => (
                                                                <img
                                                                    key={id}
                                                                    src={`/storage/${img}`}
                                                                    alt="gallery"
                                                                    className="img-thumbnail me-1"
                                                                    style={{ width: "40px", height: "40px" }}
                                                                />
                                                                ))}
                                                            </td>

                                                        {/* Gallery */}
                                                        {/* <td>
                                                            {product.images && (
                                                                <img
                                                                src={`/storage/${product.images}`}
                                                                alt="gallery"
                                                                className="img-thumbnail me-1"
                                                                style={{ width: "40px", height: "40px" }}
                                                                />
                                                            )}
                                                            </td> */}

                                                        <td>{product.name}</td>
                                                        <td style={{ maxWidth: "200px" }}>
                                                            <small className="text-muted" style={{
                                                                display: "-webkit-box",
                                                                WebkitLineClamp: 3,
                                                                WebkitBoxOrient: "vertical",
                                                                overflow: "hidden",
                                                                fontSize: "14px",
                                                            }}>
                                                                {product.short_description}
                                                            </small>
                                                            </td>
                                                        <td style={{ maxWidth: "200px" }}>
                                                            <small className="text-muted" style={{
                                                                display: "-webkit-box",
                                                                WebkitLineClamp: 3,
                                                                WebkitBoxOrient: "vertical",
                                                                overflow: "hidden",
                                                                fontSize: "14px",
                                                            }}>
                                                                {product.description}
                                                            </small>
                                                        </td>
                                                        <td>
                                                            <small className="text-muted" style={{
                                                                display: "-webkit-box",
                                                                WebkitLineClamp: 3,
                                                                WebkitBoxOrient: "vertical",
                                                                overflow: "hidden",
                                                                fontSize: "14px",
                                                            }}>
                                                                ₹ {product.price}
                                                            </small>
                                                        </td>
                                                        <td>
                                                            <small className="text-muted" style={{
                                                                display: "-webkit-box",
                                                                WebkitLineClamp: 3,
                                                                WebkitBoxOrient: "vertical",
                                                                overflow: "hidden",
                                                                fontSize: "14px",
                                                            }}>
                                                                {product.discount_price || "-"}
                                                            </small>


                                                        </td>
                                                        <td>
                                                            <small className="text-muted" style={{
                                                                display: "-webkit-box",
                                                                WebkitLineClamp: 3,
                                                                WebkitBoxOrient: "vertical",
                                                                overflow: "hidden",
                                                                fontSize: "14px",
                                                            }}>
                                                                {product.stock}
                                                            </small>
                                                        </td>
                                                        <td>
                                                            <small className="text-muted" style={{
                                                                display: "-webkit-box",
                                                                WebkitLineClamp: 3,
                                                                WebkitBoxOrient: "vertical",
                                                                overflow: "hidden",
                                                                fontSize: "14px",
                                                            }}>
                                                                {product.brand?.name || product.brand_name || "-"}
                                                            </small>


                                                        </td>
                                                        <td>

                                                        <small className="text-muted" style={{
                                                                display: "-webkit-box",
                                                                WebkitLineClamp: 3,
                                                                WebkitBoxOrient: "vertical",
                                                                overflow: "hidden",
                                                                fontSize: "14px",
                                                            }}>
                                                                {product.category?.name || "-"}
                                                            </small>
                                                        </td>
                                                        <td>
                                                            <small className="text-muted" style={{
                                                                display: "-webkit-box",
                                                                WebkitLineClamp: 3,
                                                                WebkitBoxOrient: "vertical",
                                                                overflow: "hidden",
                                                                fontSize: "14px",
                                                            }}>
                                                                {product.bike?.name || "-"}
                                                            </small>


                                                        </td>

                                                        {/* Badge */}
                                                        <td>
                                                            <span className={`badge ${
                                                                product.badge_icon === "new"
                                                                    ? "bg-primary"
                                                                    : product.badge_icon === "trending"
                                                                    ? "bg-warning text-dark"
                                                                    : "bg-success"
                                                            }`}>
                                                                {product.badge_icon}
                                                            </span>
                                                        </td>

                                                        {/* Colors */}
                                                        <td>
                                                            {parseJSONField(product.colors).map((clr, id) => (
                                                                <span
                                                                    key={id}
                                                                    className="d-inline-block rounded-circle border me-1"
                                                                    style={{ backgroundColor: clr, width: "18px", height: "18px" }}
                                                                ></span>
                                                                ))}
                                                        </td>

                                                        {/* Sizes */}
                                                        <td>
                                                        { parseJSONField(product.sizes).map((sz, id) => (
                                                            <span key={id} className="badge bg-light text-dark me-1 border">{sz}</span>
                                                            ))}
                                                        </td>

                                                        {/* Rating */}
                                                        <td>
                                                            <div className="d-flex gap-2">
                                                                {[...Array(5)].map((_, i) => (
                                                                    <FaStar key={i} className={i < product.rating ? "text-warning" : "text-secondary"} />
                                                                ))}
                                                            </div>
                                                        </td>

                                                        {/* Status */}
                                                        <td>
                                                            <span className={`badge ${product.status === "active" ? "bg-success" : "bg-secondary"}`}>
                                                                {product.status}
                                                            </span>
                                                        </td>

                                                        {/* Action */}
                                                        <td className="position-relative">
                                                            <button
                                                                className="btn btn-sm btn-outline-secondary"
                                                                onClick={() => toggleMenu(product.id)}
                                                            >⋮</button>
                                                            {openMenu === product.id && (
                                                                <div className="dropdown-menu show position-absolute">
                                                                    <Link className="dropdown-item" href={route('admin.products.edit', product.id)}>
                                                                        <FaEdit className="me-2" /> Edit
                                                                    </Link>
                                                                    <button
                                                                        className="dropdown-item text-danger"
                                                                        onClick={() => handleDelete(product.id)}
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
                                                    <td colSpan="16" className="text-center text-muted">No products found.</td>
                                                </tr>
                                            )}
                                        </tbody>
                                    </table>

                                    {/* Pagination */}
                                    {products.links.length > 3 && (
                                        <nav className="d-flex justify-content-center mt-3">
                                            <ul className="pagination">
                                                {products.links.map((link, id) => (
                                                    <li key={id} className={`page-item ${link.active ? "active" : ""} ${!link.url ? "disabled" : ""}`}>
                                                        <Link className="page-link" href={link.url || "#"} dangerouslySetInnerHTML={{ __html: link.label }} />
                                                    </li>
                                                ))}
                                            </ul>
                                        </nav>
                                    )}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
};

export default Products;

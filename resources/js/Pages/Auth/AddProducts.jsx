import AuthenticatedLayout from "@/Layouts/AuthenticatedLayout.jsx";
import { Head, useForm, usePage } from "@inertiajs/react";
import { useEffect, useState } from "react";
import { toast } from "react-toastify";
import { router } from "@inertiajs/react";


const AddProducts = () => {
    const { product } = usePage().props;
    const { categories, brands, bikes, hsnCodes, bikeModels,subcategories} = usePage().props;




    // ============================
    // Form State
    // ============================
    const { data, setData, post, processing, reset } = useForm({
        name: "",
        slug: "",
        short_description: "",
        description: "",
        price: "",
        discount_price: "0",
        stock: "10",
        brand_id: "",
        category_id: "",
        bike_models_id: "",
        bike_id: "",
        hsn_code_id: "",
        badge_icon: "new",
        status: "active",
        rating: "5",
        image: null,
        images_gallery: [],
        colors: "",
        sizes: "S,M,L",
        size_chart: "",
        is_banner: "no",
    });

    const isEdit = !!data.id;
    const [localErrors, setLocalErrors] = useState({});

    // ============================
    // SIZE CHART (Dynamic Table)
    // ============================
    const [columns, setColumns] = useState(["S", "M", "L"]);
    const [rows, setRows] = useState([{ label: "", values: ["", "", ""] }]);

    useEffect(() => {
        setData("size_chart", JSON.stringify({ columns, rows }));
    }, [columns, rows]);

    const addColumn = () => {
        const name = prompt("Enter column name:");
        if (!name) return;

        setColumns([...columns, name]);
        setRows(rows.map((r) => ({ ...r, values: [...r.values, ""] })));
    };

    const removeColumn = (i) => {
        setColumns(columns.filter((_, idx) => idx !== i));
        setRows(rows.map((r) => ({
            ...r,
            values: r.values.filter((_, idx) => idx !== i)
        })));
    };

    const addRow = () => {
        setRows([...rows, { label: "", values: columns.map(() => "") }]);
    };

    const removeRow = (i) => {
        setRows(rows.filter((_, idx) => idx !== i));
    };

    const updateLabel = (r, val) => {
        const clone = [...rows];
        clone[r].label = val;
        setRows(clone);
    };

    const updateCell = (r, c, val) => {
        const clone = [...rows];
        clone[r].values[c] = val;
        setRows(clone);
    };

    // ============================
    // FRONTEND VALIDATION
    // ============================
    const validateForm = () => {
        let e = {};

        if (!data.name.trim()) e.name = "Product name required.";
        //if (!data.short_description.trim()) e.short_description = "Short description required.";
       // if (!data.description.trim()) e.description = "Description required.";
        if (!data.price || data.price <= 0) e.price = "Price must be > 0.";
        if (!data.stock || data.stock < 0) e.stock = "Invalid stock.";

        // if (!data.brand_id) e.brand_id = "Select brand.";
        if (!data.category_id) e.category_id = "Select category.";
        // if (!data.bike_models_id) e.bike_models_id = "Select bike model.";
        // if (!data.bike_id) e.bike_id = "Select bike.";
        if (!data.hsn_code_id) e.hsn_code_id = "Select HSN.";

        // if (!data.image) {
        //     e.image = "Main image required.";
        // }

        //const parsed = JSON.parse(data.size_chart);
        // if (parsed.columns.length === 0 || parsed.rows.length === 0) {
        //     e.size_chart = "Invalid size chart.";
        // }

        setLocalErrors(e);

        return Object.keys(e).length === 0;
    };

    useEffect(() => {
        if (product) {
            setData({
                ...product,
                image: null,
                images_gallery: [],
                sizes: Array.isArray(product.sizes)
                    ? product.sizes.join(",")
                    : "",
                colors: Array.isArray(product.colors)
                    ? product.colors.join(",")
                    : "",
                size_chart: JSON.stringify(product.size_chart || {}),
            });

            if (product.size_chart) {
                setColumns(product.size_chart.columns || []);
                setRows(product.size_chart.rows || []);
            }
        }
    }, [product]);

    // ============================
    // FORM SUBMIT (MAIN FIX)
    // ============================
    // const handleSubmit = (e) => {
    //     e.preventDefault();

    //     if (!validateForm()) {
    //         toast.error("all required fields!");
    //         return;
    //     }

    //     const payload = {
    //         ...data,

    //         sizes: JSON.stringify(
    //             data.sizes.split(",").map((v) => v.trim())
    //         ),

    //         colors: JSON.stringify(
    //             data.colors.split(",").map((v) => v.trim())
    //         ),

    //         size_chart: data.size_chart, // Already JSON string
    //     };

    //     console.log("SUBMIT PAYLOAD → ", payload);

    //     post(route("admin.products.store"), {
    //         data: payload,
    //         forceFormData: true,
    //         onSuccess: () => {
    //               toast.success("Product added successfully!");

    //             setTimeout(() => {
    //               //  router.visit(route("admin.products.index"));
    //             }, 800);


    //         },
    //         onError: (err) => {
    //             console.log(err);
    //             toast.error("Failed to save!");
    //         },
    //     });
    // };
     const handleSubmit = (e) => {
            e.preventDefault();

            const payload = {
                ...data,
                sizes: JSON.stringify(data.sizes.split(",").map(v => v.trim())),
                colors: JSON.stringify(data.colors.split(",").map(v => v.trim())),
            };

            if (isEdit) {
                router.post(route("admin.products.update", data.id), {
                    _method: "PUT",
                    ...payload
                }, {
                    forceFormData: true,
                    onSuccess: () => toast.success("Updated!")
                });
            } else {
                post(route("admin.products.store"), {
                    data: payload,
                    forceFormData: true
                });
            }
        };

    // ============================
    // FLASH MESSAGES
    // ============================
    const { flash } = usePage().props;

    useEffect(() => {
        if (flash?.success) toast.success(flash.success);
        if (flash?.error) toast.error(flash.error);
    }, [flash]);

    // ============================
    // RETURN UI
    // ============================
    return (
        <AuthenticatedLayout header={<h2 className="text-xl font-semibold">Add Product</h2>}>
            <Head title="Add Product" />

            <div className="py-8">
                <div className="mx-auto max-w-6xl bg-white p-6 rounded shadow">

                    <form onSubmit={handleSubmit} className="space-y-6">
                        <div className="row">
                            {/* HSN CODE */}
                            <div className="col-lg-6 col-md-6 col-12 mb-4">
                                <label>HSN Code</label>
                                <select className="form-control"
                                    value={data.hsn_code_id}
                                    onChange={(e) => setData("hsn_code_id", e.target.value)}
                                >
                                    <option value="">Select HSN</option>
                                    {hsnCodes?.map((h) => (
                                        <option key={h.id} value={h.id}>{h.hsn_code} - {h.description}</option>
                                    ))}
                                </select>
                                {localErrors.hsn_code_id && <p className="text-red-600">{localErrors.hsn_code_id}</p>}
                            </div>
                            {/* PRODUCT NAME */}
                            <div className="col-lg-6 col-md-6 col-12 mb-4">
                                <label>Product Name</label>
                                <input
                                    type="text"
                                    className="form-control"
                                    value={data.name}
                                    onChange={(e) => setData("name", e.target.value)}
                                />
                                {localErrors.name && <p className="text-red-600">{localErrors.name}</p>}
                            </div>
                             {/* SHORT DESC */}
                                <div  className="col-lg-6 col-md-6 col-12 mb-4">
                                    <label>Short Description</label>
                                    <textarea
                                        type="text"
                                        rows="4"
                                        length="60"
                                        className="form-control"
                                        value={data.short_description}
                                        onChange={(e) => setData("short_description", e.target.value)}
                                    ></textarea>
                                </div>
                                {/* DESCRIPTION */}
                                <div className="col-lg-6 col-md-6 col-12 mb-4">
                                    <label>Description</label>
                                    <textarea
                                        rows="4"
                                        className="form-control"
                                        value={data.description}
                                        onChange={(e) => setData("description", e.target.value)}
                                    ></textarea>
                                </div>
                                {/* MAIN IMAGE */}
                                <div className="col-lg-6 col-md-6 col-12 mb-4">
                                    <label>Main Image</label>
                                    <input type="file"
                                    className="form-control"
                                        onChange={(e) => setData("image", e.target.files[0])}
                                    />
                                </div>
                                {/* GALLERY IMAGES */}
                                <div className="col-lg-6 col-md-6 col-12 mb-4">
                                    <label>Gallery Images</label>
                                    <input type="file" multiple
                                     className="form-control"
                                        onChange={(e) =>
                                            setData("images_gallery", Array.from(e.target.files))
                                        }
                                    />
                                </div>
                                {/* PRICE */}
                                <div className="col-lg-6 col-md-6 col-12 mb-4">
                                    <label>Price</label>
                                    <input type="number"
                                        className="form-control"
                                        value={data.price}
                                        onChange={(e) => setData("price", e.target.value)}
                                    />
                                </div>
                                {/* DISCOUNT */}
                            <div className="col-lg-6 col-md-6 col-12 mb-4">
                                <label>Discount Price</label>
                                <input type="number"
                                    className="form-control" readOnly
                                    value={data.discount_price}
                                    onChange={(e) => setData("discount_price", e.target.value)}
                                />
                            </div>
                            {/* STOCK */}
                                <div className="col-lg-6 col-md-6 col-12  mb-4">
                                    <label>Stock</label>
                                    <input type="number"
                                        className="form-control"
                                        value={data.stock}
                                        onChange={(e) => setData("stock", e.target.value)}
                                    />
                                </div>
                                {/* BRAND */}
                            <div className="col-lg-6 col-md-6 col-12 mb-4">
                                <label>Brand (optional)</label>
                                <select
                                    className="form-control"
                                    value={data.brand_id}
                                    onChange={(e) => setData("brand_id", e.target.value)}
                                >
                                    <option value="">Select</option>
                                    {brands?.map((b) => (
                                        <option key={b.id} value={b.id}>{b.name}</option>
                                    ))}
                                </select>
                            </div>
                            {/* BIKE MODEL */}
                            <div className="col-lg-6 col-md-6 col-12 mb-4">
                                <label>Bike Model (optional)</label>
                                <select
                                    className="form-control"
                                    value={data.bike_models_id}
                                    onChange={(e) => setData("bike_models_id", e.target.value)}
                                >
                                    <option value="">Select Model</option>
                                    {bikeModels?.map((bm) => (
                                        <option key={bm.id} value={bm.id}>{bm.name}</option>
                                    ))}
                                </select>
                            </div>
                            {/* CATEGORY */}
                            <div className="col-lg-6 col-md-6 col-12 mb-4">
                                <label>Category</label>
                                <select
                                    className="form-control"
                                    value={data.category_id}
                                    onChange={(e) => setData("category_id", e.target.value)}
                                >
                                    <option value="">Select</option>
                                    {categories?.map((c) => (
                                        <option key={c.id} value={c.id}>
                                            {c.parent?.name} → {c.name}
                                        </option>
                                    ))}
                                    {/* {categories?.map((c) => (
                                        <option key={c.id} value={c.id}>{c.name}</option>
                                    ))} */}
                                    {/* {subcategories.map((c) => (
                                        <option key={c.id} value={c.id}>
                                            {c.name} → {c.name}
                                        </option>
                                    ))} */}
                                </select>
                            </div>
                             {/* BIKE */}
                        <div  className="col-lg-6 col-md-6 col-12 mb-4">
                            <label>Bike (optional)</label>
                            <select
                                className="form-control"
                                value={data.bike_id}
                                onChange={(e) => setData("bike_id", e.target.value)}
                            >
                                <option value="">Select</option>
                                {bikes?.map((b) => (
                                    <option key={b.id} value={b.id}>{b.name}</option>
                                ))}
                            </select>
                        </div>

                        {/* BADGE */}
                        <div  className="col-lg-6 col-md-6 col-12 mb-4">
                            <label>Badge</label>
                            <select
                                className="form-control"
                                value={data.badge_icon}
                                onChange={(e) => setData("badge_icon", e.target.value)}
                            >
                                <option value="">Select</option>
                                <option value="new" >New</option>
                                <option value="trending">Trending</option>
                                <option value="best-selling">Best Selling</option>
                            </select>
                        </div>

                        {/* COLORS */}
                        <div  className="col-lg-6 col-md-6 col-12 mb-4">
                            <label>Colors (comma separated)</label>
                            <input type="text"
                                className="form-control"
                                value={data.colors}
                                onChange={(e) => setData("colors", e.target.value)}
                            />
                        </div>

                        {/* SIZES */}
                        <div  className="col-lg-6 col-md-6 col-12 mb-4">
                            <label>Sizes (comma separated)</label>
                            <input type="text"
                                className="form-control"
                                value={data.sizes}
                                onChange={(e) => setData("sizes", e.target.value)}
                            />
                        </div>

                        {/* SIZE CHART */}
                        <div  className="col-lg-12 col-md-12 col-12 mb-4">
                        <div className="border p-4 rounded">
                            <h3 className="text-lg font-semibold">Size Chart</h3>

                            <div className="flex gap-2 mb-3">
                                <button type="button" onClick={addColumn}
                                    className="btn btn-primary">
                                    + Add Column
                                </button>

                                <button type="button" onClick={addRow}
                                    className="btn btn-success">
                                    + Add Row
                                </button>
                            </div>

                            <table className="table table-bordered">
                                <thead>
                                    <tr>
                                        <th>Label</th>
                                        {columns.map((col, i) => (
                                            <th key={i}>
                                                {col}
                                                <button
                                                    className="ml-2 text-red-600"
                                                    onClick={() => removeColumn(i)}
                                                >
                                                    ×
                                                </button>
                                            </th>
                                        ))}
                                        <th></th>
                                    </tr>
                                </thead>

                                <tbody>
                                    {rows.map((row, ri) => (
                                        <tr key={ri}>
                                            <td>
                                                <input
                                                    className="form-control"
                                                    value={row.label}
                                                    onChange={(e) =>
                                                        updateLabel(ri, e.target.value)
                                                    }
                                                />
                                            </td>

                                            {row.values.map((val, ci) => (
                                                <td key={ci}>
                                                    <input
                                                        className="form-control"
                                                        value={val}
                                                        onChange={(e) =>
                                                            updateCell(ri, ci, e.target.value)
                                                        }
                                                    />
                                                </td>
                                            ))}

                                            <td>
                                                <button
                                                    className="text-red-600"
                                                    onClick={() => removeRow(ri)}
                                                >
                                                    ×
                                                </button>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                        </div>

                        {/* On off switch */}
                        <div className="col-lg-12 col-md-12 col-12  mb-4">
                            <div className="form-check form-switch">
                                <input
                                    className="form-check-input"
                                    type="checkbox"
                                    role="switch"
                                    id="is_banner"
                                    checked={data.is_banner === "yes"}
                                    onChange={(e) =>
                                        setData("is_banner", e.target.checked ? "yes" : "no")
                                    }
                                />
                                <label className="form-check-label" htmlFor="is_banner">
                                    Is Banner?
                                </label>
                            </div>
                        </div>

                        {/* SUBMIT */}
                        <div  className="col-lg-12 col-md-12 col-12">
                        <button
                            type="submit"
                            disabled={processing}
                            className="w-full bg-slate-800 text-white py-2 rounded-md"
                        >
                            {processing ? "Adding..." : "Add Product"}
                        </button>
                         </div>
                        </div>

























                    </form>
                </div>
            </div>
        </AuthenticatedLayout>
    );
};

export default AddProducts;

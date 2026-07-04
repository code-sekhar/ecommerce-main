// import React, { useEffect, useState } from 'react';
// import axios from "axios";
// import { Head } from "@inertiajs/react";
// import AuthenticatedLayout from "@/Layouts/AuthenticatedLayout";
// export default function HSNManager() {
//   const [list, setList] = useState([]);
//   const [form, setForm] = useState({ hsn_code: '', description: '', gst_rate: '' });
//   const [editing, setEditing] = useState(null);

//   const fetchList = async () => {
//     const res = await axios.get('/admin/hsn-codes');
//     setList(res.data.data || res.data);
//   };

//   useEffect(() => { fetchList(); }, []);

//   const submitForm = async (e) => {
//     e.preventDefault();
//     if (editing) {
//       await axios.put(`/admin/hsn-codes/${editing}`, form);
//     } else {
//       await axios.post('/admin/hsn-codes', form);
//     }
//     fetchList();
//     setForm({ hsn_code: '', description: '', gst_rate: '' });
//     setEditing(null);
//   };

//   const handleDelete = async (id) => {
//     if (!window.confirm('Delete this HSN code?')) return;
//     await axios.delete(`/admin/hsn-codes/${id}`);
//     fetchList();
//   };

//   return (
//     <AuthenticatedLayout
//                 header={
//                     <h2 className="text-xl font-semibold leading-tight text-gray-800">
//                         HSN
//                     </h2>
//                 }
//             >
//              <Head title="HSN" />   
//     <div className="p-4">
//       <h2 className="text-xl font-semibold mb-4">HSN Codes</h2>

//       <form onSubmit={submitForm} className="mb-4 flex gap-2">
//         <input
//           placeholder="HSN Code"
//           value={form.hsn_code}
//           onChange={e => setForm({ ...form, hsn_code: e.target.value })}
//           className="border px-2 py-1 rounded"
//           required
//         />
//         <input
//           placeholder="Description"
//           value={form.description}
//           onChange={e => setForm({ ...form, description: e.target.value })}
//           className="border px-2 py-1 rounded"
//         />
//         <input
//           placeholder="GST Rate"
//           value={form.gst_rate}
//           onChange={e => setForm({ ...form, gst_rate: e.target.value })}
//           className="border px-2 py-1 rounded"
//         />
//         <button
//           type="submit"
//           className="bg-blue-600 text-white px-3 py-1 rounded"
//         >
//           {editing ? 'Update' : 'Add'}
//         </button>
//       </form>

//       <table className="w-full border">
//         <thead>
//           <tr>
//             <th className="border p-2">HSN Code</th>
//             <th className="border p-2">Description</th>
//             <th className="border p-2">GST Rate</th>
//             <th className="border p-2">Action</th>
//           </tr>
//         </thead>
//         <tbody>
//           {list.map(item => (
//             <tr key={item.id}>
//               <td className="border p-2">{item.hsn_code}</td>
//               <td className="border p-2">{item.description}</td>
//               <td className="border p-2">{item.gst_rate}</td>
//               <td className="border p-2">
//                 <button
//                   onClick={() => { setEditing(item.id); setForm(item); }}
//                   className="text-blue-600 mr-2"
//                 >
//                   Edit
//                 </button>
//                 <button
//                   onClick={() => handleDelete(item.id)}
//                   className="text-red-600"
//                 >
//                   Delete
//                 </button>
//               </td>
//             </tr>
//           ))}
//         </tbody>
//       </table>
//     </div>
//     </AuthenticatedLayout>
//   );
// }
import React, { useEffect, useState } from "react";
import axios from "axios";
import { Head } from "@inertiajs/react";
import AuthenticatedLayout from "@/Layouts/AuthenticatedLayout";
import { FaEdit, FaTrash } from "react-icons/fa";
import { toast } from "react-toastify";

export default function HSNManager() {
    const [list, setList] = useState([]);
    const [form, setForm] = useState({ hsn_code: "", description: "", gst_rate: "" });
    const [editing, setEditing] = useState(null);
    const [loading, setLoading] = useState(false);

    const fetchList = async () => {
        setLoading(true);
        try {
            const res = await axios.get("/admin/hsn-codes");
            setList(res.data.data || res.data);
        } catch (err) {
            console.error(err);
            toast.error("Failed to fetch HSN Codes!");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchList();
    }, []);

    const submitForm = async (e) => {
        e.preventDefault();
        try {
            if (editing) {
                await axios.put(`/admin/hsn-codes/${editing}`, form);
                toast.success("HSN Code updated successfully!");
            } else {
                await axios.post("/admin/hsn-codes", form);
                toast.success("HSN Code added successfully!");
            }
            fetchList();
            setForm({ hsn_code: "", description: "", gst_rate: "" });
            setEditing(null);
        } catch (err) {
            console.error(err);
            toast.error("Failed to save HSN Code!");
        }
    };

    const handleDelete = async (id) => {
        if (!window.confirm("Are you sure you want to delete this HSN code?")) return;
        try {
            await axios.delete(`/admin/hsn-codes/${id}`);
            toast.success("HSN Code deleted successfully!");
            fetchList();
        } catch (err) {
            console.error(err);
            toast.error("Failed to delete HSN Code!");
        }
    };

    return (
        <AuthenticatedLayout
            header={
                <h2 className="text-xl font-semibold leading-tight text-gray-800">
                    HSN Codes
                </h2>
            }
        >
            <Head title="HSN Codes" />

            <div className="py-4">
                <div className="container-fluid">
                    <div className="card shadow-sm">
                        <div className="card-body">
                            {/* ✅ Form Section */}
                            <form
                                onSubmit={submitForm}
                                className="row g-2 align-items-end mb-4"
                            >
                                <div className="col-md-3">
                                    <label className="form-label">HSN Code</label>
                                    <input
                                        type="text"
                                        value={form.hsn_code}
                                        onChange={(e) =>
                                            setForm({ ...form, hsn_code: e.target.value })
                                        }
                                        className="form-control"
                                        placeholder="Enter HSN Code"
                                        required
                                    />
                                </div>

                                <div className="col-md-5">
                                    <label className="form-label">Description</label>
                                    <input
                                        type="text"
                                        value={form.description}
                                        onChange={(e) =>
                                            setForm({ ...form, description: e.target.value })
                                        }
                                        className="form-control"
                                        placeholder="Enter Description"
                                    />
                                </div>

                                <div className="col-md-2">
                                    <label className="form-label">GST Rate (%)</label>
                                    <input
                                        type="number"
                                        value={form.gst_rate}
                                        onChange={(e) =>
                                            setForm({ ...form, gst_rate: e.target.value })
                                        }
                                        className="form-control"
                                        placeholder="e.g. 18"
                                        step="0.01"
                                    />
                                </div>

                                <div className="col-md-2">
                                    <button
                                        type="submit"
                                        className="btn btn-primary w-100"
                                    >
                                        {editing ? "Update" : "Add"}
                                    </button>
                                </div>
                            </form>

                            {/* ✅ Table Section */}
                            <div className="table-responsive">
                                <table className="table table-bordered align-middle">
                                    <thead className="table-light">
                                        <tr className="text-slate-500 border-b border-slate-300 bg-slate-50">
                                            <th style={{ width: "150px" }}>HSN Code</th>
                                            <th>Description</th>
                                            <th style={{ width: "100px" }}>GST Rate</th>
                                            <th style={{ width: "100px" }}>Action</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {loading ? (
                                            <tr>
                                                <td colSpan="4" className="text-center py-3">
                                                    Loading...
                                                </td>
                                            </tr>
                                        ) : list && list.length > 0 ? (
                                            list.map((item) => (
                                                <tr key={item.id}>
                                                    <td>{item.hsn_code}</td>
                                                    <td>{item.description || "-"}</td>
                                                    <td>{item.gst_rate || "0"}%</td>
                                                    <td>
                                                        <div className="d-flex gap-2">
                                                            <button
                                                                className="btn btn-sm btn-outline-primary"
                                                                onClick={() => {
                                                                    setEditing(item.id);
                                                                    setForm(item);
                                                                }}
                                                            >
                                                                <FaEdit /> Edit
                                                            </button>
                                                            <button
                                                                className="btn btn-sm btn-outline-danger"
                                                                onClick={() => handleDelete(item.id)}
                                                            >
                                                                <FaTrash /> Delete
                                                            </button>
                                                        </div>
                                                    </td>
                                                </tr>
                                            ))
                                        ) : (
                                            <tr>
                                                <td
                                                    colSpan="4"
                                                    className="text-center text-muted py-3"
                                                >
                                                    No HSN codes found.
                                                </td>
                                            </tr>
                                        )}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}

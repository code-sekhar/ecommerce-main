// import React, { useEffect, useState } from "react";
// import { Head, router } from "@inertiajs/react";
// import AuthenticatedLayout from "@/Layouts/AuthenticatedLayout";
// import axios from "axios";
// import $ from "jquery";
// import "bootstrap/dist/css/bootstrap.min.css";
// import "bootstrap/dist/js/bootstrap.bundle.min.js"; // ✅ modal fix
// import "datatables.net-dt/js/dataTables.dataTables";
// import "datatables.net-dt/css/dataTables.dataTables.min.css";

// const Invoice = () => {
//   const [invoices, setInvoices] = useState([]);
//   const [selectedInvoice, setSelectedInvoice] = useState(null);
//   const [selectedCustomer, setSelectedCustomer] = useState(null);

//   useEffect(() => {
//     loadInvoices();
//   }, []);

//   const loadInvoices = async () => {
//     try {
//       const res = await axios.get("/admin/invoice-select");
//       console.log(res.data);
//       setInvoices(res.data);

//       // Initialize DataTable after rendering
//       setTimeout(() => {
//         if ($.fn.DataTable.isDataTable("#invoiceTable")) {
//           $("#invoiceTable").DataTable().destroy();
//         }
//         $("#invoiceTable").DataTable({
//           order: [[0, "desc"]],
//           lengthMenu: [5, 10, 15, 20, 30],
//         });
//       }, 300);
//     } catch (error) {
//       console.error(error);
//     }
//   };

//   const viewInvoice = async (cus_id, inv_id) => {
//     try {
//       const res = await axios.post("/admin/invoice-details", {
//         cus_id: cus_id,
//         inv_id: inv_id,
//       });

//       setSelectedInvoice(res.data.invoice);
//       setSelectedCustomer(res.data.customer);
//       $("#details-modal").modal("show");

//       const list = $("#invoiceList");
//       list.empty();
//       res.data.product.forEach((item) => {
//         const row = `
//           <tr class="text-xs">
//             <td>${item.product.name}</td>
//             <td>${item.qty}</td>
//             <td>${item.sale_price}</td>
//           </tr>`;
//         list.append(row);
//       });
//     } catch (error) {
//       console.error(error);
//     }
//   };

//   const deleteInvoice = async (inv_id) => {
//     $("#delete-modal").modal("show");
//     $("#deleteID").val(inv_id);
//   };

//   const confirmDelete = async () => {
//     const id = $("#deleteID").val();
//     $("#delete-modal").modal("hide");
//     try {
//       const res = await axios.post("/admin/invoice-delete", { inv_id: id });
//       if (res.data === 1) {
//         alert("Invoice deleted successfully!");
//         loadInvoices();
//       } else {
//         alert("Failed to delete invoice!");
//       }
//     } catch (error) {
//       console.error(error);
//     }
//   };

//   const printInvoice = () => {
//     const printContents = document.getElementById("invoice").innerHTML;
//     const originalContents = document.body.innerHTML;
//     document.body.innerHTML = printContents;
//     window.print();
//     document.body.innerHTML = originalContents;
//     setTimeout(() => window.location.reload(), 1000);
//   };

//   return (
//     <AuthenticatedLayout
//       header={<h2 className="text-xl font-semibold leading-tight text-gray-800">Invoices</h2>}
//     >
//       <Head title="Invoices" />
//       <div className="container-fluid mt-5">
//         <div className="row">
//           <div className="col-md-12 col-sm-12 col-lg-12">
//             <div className="card px-5 py-5">
//               <div className="row justify-content-between">
//                 <div className="align-items-center col">
//                   <h5>Invoices</h5>
//                 </div>
//                 <div className="align-items-center col">
//                   <a
//                     href="/salePage"
//                     className="float-end btn m-0 bg-gradient-primary text-white"
//                   >
//                     CREATE SALE
//                   </a>
//                 </div>
//               </div>

//               <hr className="bg-dark" />
//               <table className="table" id="invoiceTable">
//                 <thead>
//                   <tr className="bg-light">
//                     <th>No</th>
//                     <th>Name</th>
//                     <th>Phone</th>
//                     <th>Total</th>
//                     <th>Vat</th>
//                     <th>Discount</th>
//                     <th>Payable</th>
//                     <th>Action</th>
//                   </tr>
//                 </thead>
//                 <tbody>
//                   {invoices.map((item, index) => (
//                     console.log(item),
//                     <tr key={item.id}>
//                       <td>{index + 1}</td>
//                       <td>{item.usser_addresses.owner_name}</td>
//                       <td>{item.usser_addresses.phone}</td>
//                       <td>{item.total}</td>
//                       <td>{item.vat}</td>
//                       <td>{item.discount}</td>
//                       <td>{item.payable}</td>
//                       <td>
//                         <button
//                           className="btn btn-outline-dark text-sm px-3 py-1 btn-sm m-0 me-2"
//                           onClick={() => viewInvoice(item.usser_addresses.id, item.id)}
//                         >
//                           <i className="fa fa-eye"></i>
//                         </button>
//                         <button
//                           className="btn btn-outline-dark text-sm px-3 py-1 btn-sm m-0"
//                           onClick={() => deleteInvoice(item.id)}
//                         >
//                           <i className="fa fa-trash-alt"></i>
//                         </button>
//                       </td>
//                     </tr>
//                   ))}
//                 </tbody>
//               </table>
//             </div>
//           </div>
//         </div>

//         {/* Invoice Modal */}
//         <div className="modal fade" id="details-modal" tabIndex="-1" aria-hidden="true">
//           <div className="modal-dialog modal-lg modal-dialog-centered">
//             <div className="modal-content">
//               <div className="modal-header">
//                 <h1 className="modal-title fs-5">Invoice</h1>
//                 <button type="button" className="btn-close" data-bs-dismiss="modal"></button>
//               </div>
//               <div id="invoice" className="modal-body p-3">
//                 {selectedInvoice && selectedCustomer && (
//                   <div className="container-fluid">
//                     <div className="row">
//                       <div className="col-8">
//                         <span className="fw-bold text-dark">BILLED TO</span>
//                         <p className="small mb-1">
//                           Name: {selectedCustomer.name}
//                         </p>
//                         <p className="small mb-1">
//                           Email: {selectedCustomer.email}
//                         </p>
//                         <p className="small mb-1">
//                           User ID: {selectedCustomer.user_id}
//                         </p>
//                       </div>
//                       <div className="col-4 text-end">
//                         <img src="/images/logo.png" alt="Logo" className="w-50" />
//                         <p className="fw-bold mb-0">Invoice</p>
//                         <p className="small">{new Date().toISOString().slice(0, 10)}</p>
//                       </div>
//                     </div>

//                     <hr className="bg-secondary" />
//                     <table className="table w-100" id="invoiceTableInner">
//                       <thead>
//                         <tr className="small text-muted">
//                           <th>Name</th>
//                           <th>Qty</th>
//                           <th>Total</th>
//                         </tr>
//                       </thead>
//                       <tbody id="invoiceList"></tbody>
//                     </table>

//                     <hr className="bg-secondary" />
//                     <div>
//                       <p className="small mb-1">TOTAL: ₹{selectedInvoice.total}</p>
//                       <p className="small mb-1">PAYABLE: ₹{selectedInvoice.payable}</p>
//                       <p className="small mb-1">VAT: ₹{selectedInvoice.vat}</p>
//                       <p className="small mb-1">Discount: ₹{selectedInvoice.discount}</p>
//                     </div>
//                   </div>
//                 )}
//               </div>
//               <div className="modal-footer">
//                 <button type="button" className="btn bg-gradient-primary" data-bs-dismiss="modal">
//                   Close
//                 </button>
//                 <button onClick={printInvoice} className="btn bg-gradient-success">
//                   Print
//                 </button>
//               </div>
//             </div>
//           </div>
//         </div>

//         {/* Delete Modal */}
//         <div className="modal fade" id="delete-modal" tabIndex="-1" aria-hidden="true">
//           <div className="modal-dialog modal-dialog-centered">
//             <div className="modal-content">
//               <div className="modal-body text-center">
//                 <h3 className="mt-3 text-warning">Delete !</h3>
//                 <p className="mb-3">Once deleted, you can't get it back.</p>
//                 <input className="d-none" id="deleteID" />
//               </div>
//               <div className="modal-footer justify-content-end">
//                 <button
//                   type="button"
//                   className="btn bg-gradient-success"
//                   data-bs-dismiss="modal"
//                 >
//                   Cancel
//                 </button>
//                 <button
//                   type="button"
//                   className="btn bg-gradient-danger"
//                   onClick={confirmDelete}
//                 >
//                   Delete
//                 </button>
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>
//     </AuthenticatedLayout>
//   );
// };

// export default Invoice;
import React, { useEffect, useState } from "react";
import { Head } from "@inertiajs/react";
import AuthenticatedLayout from "@/Layouts/AuthenticatedLayout";
import axios from "axios";
import $ from "jquery";
import "bootstrap/dist/css/bootstrap.min.css";
import "../../../css/invoice.css"
import "datatables.net-dt/js/dataTables.dataTables";
import "datatables.net-dt/css/dataTables.dataTables.min.css";
import { Modal, Button } from "react-bootstrap";
// import logo from '@/img/logos.png';
import { Link } from "@inertiajs/react";
import { width } from "@fortawesome/free-regular-svg-icons/faAddressBook";
import { toast } from "react-toastify";
const Invoice = () => {
  const [invoices, setInvoices] = useState([]);
  const [selectedInvoice, setSelectedInvoice] = useState(null);
  const [selectedCustomer, setSelectedCustomer] = useState(null);
  const [showViewModal, setShowViewModal] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [deleteId, setDeleteId] = useState(null);
  const [invoiceItems, setInvoiceItems] = useState([]);

  // Load invoice list
  useEffect(() => {
    loadInvoices();
  }, []);

  const loadInvoices = async () => {
    try {
      const res = await axios.get("/admin/invoice-select");
      setInvoices(res.data);

      // Initialize DataTable after short delay
      setTimeout(() => {
        if ($.fn.DataTable.isDataTable("#invoiceTable")) {
          $("#invoiceTable").DataTable().destroy();
        }
        $("#invoiceTable").DataTable({
          order: [[0, "desc"]],
          lengthMenu: [5, 10, 15, 20, 30],
        });
      }, 400);
    } catch (error) {
      console.error("Error loading invoices:", error);
    }
  };

  // View Invoice
  const viewInvoice = async (cus_id, inv_id) => {
    try {
      const res = await axios.post("/admin/invoice-details", {
        cus_id,
        inv_id,
      });
      console.log(res.data);
      setSelectedInvoice(res.data.invoice);
      setSelectedCustomer(res.data.customer);
      setInvoiceItems(res.data.product);
      setShowViewModal(true);
    } catch (error) {
      console.error("Error fetching invoice details:", error);
    }
  };

  // Delete Invoice
  const deleteInvoice = (inv_id) => {
    setDeleteId(inv_id);
    setShowDeleteModal(true);
  };

  const confirmDelete = async () => {
    try {
      const res = await axios.post("/admin/invoice-delete", {
        inv_id: deleteId,
      });
      if (res.data === 1) {
        toast.success("Invoice deleted successfully!");
        loadInvoices();
      } else {
        toast.error("Failed to delete invoice!");
      }
    } catch (error) {
      console.error("Delete failed:", error);
    } finally {
      setShowDeleteModal(false);
    }
  };

  // Print invoice
//   const printInvoice = () => {
//     const printContents = document.getElementById("invoice-print").innerHTML;
//     const newWin = window.open("", "_blank");
//     newWin.document.write(`
//       <html>
//         <head>
//           <title>Invoice</title>
//           <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/css/bootstrap.min.css">
//         </head>
//         <body>${printContents}</body>
//       </html>
//     `);
//     newWin.document.close();
//     newWin.print();
//   };
const LOGO_URL = `https://bikerswag.in/logos.png`;
    const printInvoice = () => {
          const printContents = document.getElementById("invoice-print").innerHTML;
            const newWin = window.open("", "_blank", "width=900,height=700");

            newWin.document.write(`
                <html>
                <head><title>Invoice</title></head>
                <body>
                    <img src="https://bikerswag.in/logos.png" style="width:120px;" />
                    ${printContents}
                </body>
                </html>
            `);

            newWin.document.close();
            newWin.onload = () => newWin.print();
        // const printContents = document.getElementById("invoice-print").innerHTML;
        // const newWin = window.open("", "_blank", "width=900,height=700");

        newWin.document.write(`
            <html>
            <head>
                <title>Invoice</title>
                <style>

                /* A4 size print styling */
.invoice-print {
  font-family: Arial, sans-serif;
  width: 100%;
  padding: 25px 0px;
  color: #000;
}

.invoice-header-title {
  text-align: center;
  font-size: 20px;
  font-weight: bold;
  margin: 10px 0;
  color: #7d5fff;
}

.purple-line {
  width: 100%;
  height: 2px;
  background: #c7b2ff;
  margin: 12px 0;
}

.invoice-table {
  width: 100%;
  border-collapse: collapse;
  margin-top: 15px;
  font-size: 13px;
}

.invoice-table th {

  padding: 6px;
  border: 1px solid #ddd;
  font-weight: bold;
  text-align: left;
}

.invoice-table td {
  padding: 6px;
  border: 1px solid #ddd;
}

.total-box {
  margin-top: 15px;
  width: 40%;
  float: right;
  font-size: 13px;
}

.total-box td {
  padding: 4px 6px;
}

.signature {
  margin-top: 70px;
  text-align: right;
  font-weight: bold;
  margin-right: 40px;
  font-size: 14px;
}

.terms-box {
  margin-top: 25px;
  font-size: 13px;
}

                body { font-family: Arial; margin: 20px; font-size: 13px; }
                table { width: 100%; border-collapse: collapse; }
                th, td { border: 1px solid #ddd; padding: 6px; }
                th,thead { background: #b195fdff; font-weight: bold; }
                @media print {

  body {
    font-family: Arial, sans-serif;
    color: #000000ff;
    background: #fff;
  }

  .invoice-print {
    width: 100%;
    padding: 0px;
  }

  .invoice-header-title {
    text-align: center;
    font-size: 20px;
    font-weight: bold;
    color: #7d5fff;
    margin: 10px 0;
  }

  .invoice-table {
    width: 100%;
    border-collapse: collapse;
    font-size: 13px;
  }

  .invoice-table th,
  .invoice-table td {
    border: 1px solid #ddd;
    padding: 6px;
  }

  .invoice-table th {
    background: #b195fdff;
  }

  .total-box {
    float: right;
    width: 40%;
    margin-top: 15px;
    font-size: 13px;
  }

  .signature {
    margin-top: 70px;
    text-align: right;
    font-weight: bold;
  }

  .no-print {
    display: none !important;
  }
    table thead tr th,tr.bg-reds {
        background-color: #b195fdff !important;
        color: #ffffff !important;

        -webkit-print-color-adjust: exact;
        print-color-adjust: exact;
  }
.purple-line {
  width: 100% !important;
  height: 2px !important;
  background: #c7b2ff !important;
  margin: 12px 0 !important;
     -webkit-print-color-adjust: exact;
        print-color-adjust: exact;
}
 img {
    display: inline-block !important;
    max-width: 100%;
    -webkit-print-color-adjust: exact;
        print-color-adjust: exact;
  }
.main-details-cont{
display: flex !important;
justify-content: space-between !important;
 -webkit-print-color-adjust: exact;
        print-color-adjust: exact;
}
.invoice-header-title {
        color: #7d5fff !important;
 -webkit-print-color-adjust: exact;
        print-color-adjust: exact;
}
}

                </style>
            </head>
            <body>${printContents}</body>
            </html>
        `);

        newWin.document.close();
        newWin.focus();
        newWin.print();
        };

  return (
    <AuthenticatedLayout
      header={
        <h2 className="text-xl font-semibold leading-tight text-gray-800">
          Invoices
        </h2>
      }
    >
      <Head title="Invoices" />

      <div className="container-fluid mt-5">
        <div className="row">
          <div className="col-md-12">
            <div className="card px-5 py-5">
              <div className="row justify-content-between">
                <div className="col">
                  <h5>Invoices</h5>
                </div>
                <div className="col text-end">
                  <Link
                    href="/admin/create-sales"
                    className="btn bg-gradient-primary text-white btn-danger"
                  >
                    CREATE SALE
                  </Link>
                </div>
              </div>

              <hr className="bg-dark" />

              <table className="table table-bordered align-middle" id="invoiceTable">
                <thead>
                  <tr className="bg-light">
                    <th>No</th>
                    <th>Name</th>
                    <th>Phone</th>
                    <th>Total</th>
                    <th>GST</th>
                    <th>Payable</th>
                    <th>Action</th>
                  </tr>
                </thead>
                <tbody>
                  {invoices.map((item, index) => (
                    <tr key={item.id}>
                      <td>{index + 1}</td>
                      <td>{item.usser_addresses?.owner_name ||item.offline_users?.owner_name || "N/A"}</td>
                      <td>{item.usser_addresses?.phone ||item.offline_users?.phone || "N/A"}</td>
                      <td>{item.total}</td>
                      <td>{item.vat}</td>
                      <td>{item.payable}</td>
                      <td>
                        <button
                          className="btn btn-outline-dark btn-sm me-2"
                          onClick={() =>
                            viewInvoice(item.usser_addresses?.id||item.offline_users?.id, item.id)
                          }
                        >
                          <i className="fa fa-eye"></i>
                        </button>
                        <button
                          className="btn btn-outline-dark btn-sm"
                          onClick={() => deleteInvoice(item.id)}
                        >
                          <i className="fa fa-trash-alt"></i>
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>

      {/* ✅ VIEW INVOICE MODAL */}
      <Modal
        show={showViewModal}
        onHide={() => setShowViewModal(false)}
         size="xl"
        centered
      >
        <Modal.Header closeButton>
          <Modal.Title>Invoice</Modal.Title>
        </Modal.Header>
        {/* <Modal.Body id="invoice-print">
          {selectedInvoice && selectedCustomer && (

            <div className="container-fluid">
              <div className="row mb-3">
                <div className="col-8">
                  <h6 className="fw-bold text-dark">BILLED TO</h6>
                  <p className="small mb-1">
                    Name: {selectedCustomer.owner_name}
                  </p>
                  <p className="small mb-1">
                    Phone: {selectedCustomer.phone}
                  </p>
                  <p className="small mb-1">
                    User ID: {selectedCustomer.user_id}
                  </p>
                </div>
                <div className="col-4 text-end d-flex flex-column align-items-end">
                  <img
                    src={logo}
                    alt="Logo"
                    className="w-50 mb-2 text-right"
                  />
                  <p className="fw-bold mb-0">Invoice</p>
                  <p className="small">{new Date().toISOString().slice(0, 10)}</p>
                </div>
              </div>
            <hr></hr>
              <table className="table table-sm">
                <thead>
                  <tr>
                    <th>#</th>
                    <th>Product</th>
                    <th>Qty</th>
                    <th>HSN</th>
                    <th>Price</th>
                    <th>GST</th>
                    <th>Discount</th>
                    <th>Amount</th>
                  </tr>
                </thead>
                <tbody>
                  {invoiceItems.map((item, i) => (
                    <tr key={i}>
                     <td>{i + 1}</td>
                      <td>{item.product.name}</td>
                      <td>{item.qty}</td>
                      <td>{item.sale_price}</td>
                       <td>{item.product.name}</td>
                      <td>{item.qty}</td>
                      <td>{item.sale_price}</td>
                       <td>{item.product.name}</td>


                    </tr>
                  ))}
                </tbody>
              </table>

              <hr />
              <div>
                <p className="small mb-1">
                  TOTAL: ₹{selectedInvoice.total}
                </p>
                <p className="small mb-1">
                  PAYABLE: ₹{selectedInvoice.payable}
                </p>
                <p className="small mb-1">
                  VAT: ₹{selectedInvoice.vat}
                </p>
                <p className="small mb-1">
                  Discount: ₹{selectedInvoice.discount}
                </p>
              </div>
            </div>
          )}
        </Modal.Body> */}
<Modal.Body id="invoice-print">
  {selectedInvoice && selectedCustomer && (
    <div className="invoice-print" style={{width:"100%"}}>

      {/* TOP SECTION */}
      <div className="row main-details-cont">
        <div className="col-8">
          <h4><b>Biker Swag</b></h4>
          <p>Opposite HP Petrol Pump, Motijhil, Dakshin Jhapardah, Domjur, Howrah,</p>
          <p>West Bengal 711405</p>
          <p>Phone no.: 9239775565</p>
          <p>Email: support@bikerswag.in</p>
          <p>GSTIN: 19ABEFB8271B1ZJ</p>
        </div>

        <div className="col-4 text-end j-end">
          {/* <img src={logo} alt="Logo" style={{ width: "120px" }} /> */}
            <img
            src="https://bikerswag.in/logos.png"
            style={{ width: "120px" }}
            alt="Logo"
            />



        </div>
      </div>
      <div className="purple-line" style={{     width: "100%",
    height: "2px",
    background: "#c7b2ff",
    margin: "12px 0" }}></div>
      <div className="invoice-header-title">Tax Invoice</div>
      <div className="purple-line" style={{     width: "100%",
    height: "2px",
    background: "#c7b2ff",
    margin: "12px 0" }}></div>

      {/* BILL TO + INVOICE DETAILS */}
      <div className="row mt-2 main-details-cont">
        <div className="col-8">
          <h6><b>Bill To</b></h6>
          <p><b>{selectedCustomer.owner_name}</b></p>
          <p>Contact No.: {selectedCustomer.phone}</p>
        </div>

        <div className="col-4">
          <h6><b>Invoice Details</b></h6>
          <p>Invoice No.: {selectedInvoice.id}</p>
          <p>Date: {new Date(selectedInvoice.created_at).toISOString().slice(0, 10)}</p>
        </div>
      </div>

      {/* PRODUCT TABLE */}
      <table className="invoice-table">
        <thead background="#be0505ff">
          <tr>
            <th>#</th>
            <th width={100}>Item Name</th>
            <th>HSN</th>
            <th>Quantity</th>
            <th>Unit</th>
            <th>Price / Unit</th>
            <th>GST</th>
            <th>MRP (Amount)</th>
          </tr>
        </thead>

        <tbody>
          {invoiceItems.map((item, index) => (
            console.log(item),
    //         <tr key={index}>
    //           <td>{index + 1}</td>
    //           <td><b>{item.product.name}</b></td>
    //           <td>{item.product.hsn.hsn_code} ({item.product.hsn.gst_rate.replace(/\.0+$/, "")}%)</td>
    //           <td>{item.qty}</td>
    //           <td>pcs</td>
    //           <td>₹ {(
    //   item.sale_price -
    //   (item.sale_price * item.product.hsn.gst_rate / (100 + item.product.hsn.gst_rate))
    // ).toFixed(2)}
    // </td>
    //           <td>₹ 0</td>
    //           <td>₹ {(
    //   item.sale_price * item.product.hsn.gst_rate / (100 + item.product.hsn.gst_rate)
    // ).toFixed(2)}</td>
    //           <td>₹ {item.sale_price}</td>
    //         </tr>
        <tr key={index}>
            <td>{index + 1}</td>
            <td ><b>{item.product.name}</b></td>

            <td>
                {/* {item.product.hsn.hsn_code}
                ({item.product.hsn.gst_rate.replace(/\.0+$/, "")}%) */}
                {item.product?.hsn?.hsn_code || "-"}
                (
                    {Number(item.product?.hsn?.gst_rate || 0)}%
                )
            </td>

            <td>{item.qty}</td>
            <td>pcs</td>

            {/* Base Price (without GST) */}
            <td>
                ₹ {(item.sale_price / (1 + item.product.hsn.gst_rate / 100)).toFixed(2)}
            </td>


            {/* GST Amount */}
            <td>
                ₹ {(item.sale_price -
                    item.sale_price / (1 + item.product.hsn.gst_rate / 100)
                ).toFixed(2)}
            </td>

            {/* Total including GST */}
            <td>₹ {item.sale_price}</td>
        </tr>

          ))}

          <tr>
            <td colSpan="3"><b>Total</b></td>
            <td><b>{invoiceItems.reduce((a, b) => a + parseInt(b.qty), 0)}</b></td>
            <td colSpan="5"><b>₹ {selectedInvoice.payable}</b></td>
          </tr>
        </tbody>
      </table>

      {/* TOTAL BOX RIGHT SIDE */}
      <table className="total-box">
        <tbody>
          <tr><td>Sub Total</td><td>₹ {selectedInvoice.total}</td></tr>
          <tr><td>Discount</td><td>₹ {selectedInvoice.discount}</td></tr>
          <tr><td>GST</td><td>₹ {selectedInvoice.vat}</td></tr>
          <tr className="bg-reds"><td><b>Total</b></td><td><b>₹ {selectedInvoice.payable}</b></td></tr>
          <tr><td>Received</td><td>₹ {selectedInvoice.payable}</td></tr>
          <tr><td>Balance</td><td>₹ 0.00</td></tr>
        </tbody>
      </table>

      <div style={{ clear: "both" }}></div>

      {/* TERMS */}
      <div className="terms-box">
        <h6><b>Terms And Conditions</b></h6>
        <p>Thank you for your purchase. Visit again! </p>
      </div>

      {/* SIGNATURE */}
      <div className="signature">
        Authorized Signatory
      </div>

    </div>
  )}
</Modal.Body>


        <Modal.Footer>
          <Button variant="secondary" onClick={() => setShowViewModal(false)}>
            Close
          </Button>
          <Button variant="success" onClick={printInvoice}>
            Print
          </Button>
        </Modal.Footer>
      </Modal>

      {/* ✅ DELETE MODAL */}
      <Modal
        show={showDeleteModal}
        onHide={() => setShowDeleteModal(false)}
        centered
      >
        <Modal.Body className="text-center">
          <h4 className="text-warning">Delete !</h4>
          <p>Once deleted, you can’t get it back.</p>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="success" onClick={() => setShowDeleteModal(false)}>
            Cancel
          </Button>
          <Button variant="danger" onClick={confirmDelete}>
            Delete
          </Button>
        </Modal.Footer>
      </Modal>
    </AuthenticatedLayout>
  );
};

export default Invoice;

import React, { useEffect, useState } from "react";
import { Table, Button, Modal, Form, Row, Col } from "react-bootstrap";
import AuthenticatedLayout from "@/Layouts/AuthenticatedLayout";
import { Head } from "@inertiajs/react";
import axios from "axios";
import $ from "jquery";

import "bootstrap/dist/css/bootstrap.min.css";
import "datatables.net-dt/js/dataTables.dataTables";
import "datatables.net-dt/css/dataTables.dataTables.min.css";

// import logo from "../../../../public/img/logos.png";
import { toast } from "react-toastify";
import { Toast } from "bootstrap/dist/js/bootstrap.bundle.min";
const CreateSale = () => {
  const [invoiceItems, setInvoiceItems] = useState([]);
  const [products, setProducts] = useState([]);
  const [customers, setCustomers] = useState([]);
  const [selectedCustomer, setSelectedCustomer] = useState(null);
//   const [discountPercent, setDiscountPercent] = useState(0);
const [discountType, setDiscountType] = useState("percent"); // percent | amount
const [discountValue, setDiscountValue] = useState(0);
const [customerErrors, setCustomerErrors] = useState({});

const validateCustomer = () => {
  let errors = {};

  if (!customerForm.owner_name || customerForm.owner_name.trim() === "") {
    errors.owner_name = "Customer name is required";
  }

  // চাইলে পরে phone, address ইত্যাদাও যোগ করতে পারবেন

  setCustomerErrors(errors);

  return Object.keys(errors).length === 0;
};
  // Product modal
  const [showModal, setShowModal] = useState(false);
  const [modalProduct, setModalProduct] = useState({
    id: "",
    name: "",
    price: 0,
    hsn: { hsn_code: "-", gst_rate: "0.00" },
    qty: 1,
  });

  // Customer modal
  const [showCustomerModal, setShowCustomerModal] = useState(false);
  const [customerForm, setCustomerForm] = useState({
    owner_name: "",
    phone: "",
    address: "",
    city: "",
    state: "",
    zip: "",
  });

  // Load customers & products
  useEffect(() => {
    loadCustomers();
    loadProducts();
    // cleanup DataTables when component unmounts (optional)
    return () => {
      if ($.fn.DataTable.isDataTable("#customerTable")) {
        $("#customerTable").DataTable().destroy();
      }
      if ($.fn.DataTable.isDataTable("#productTable")) {
        $("#productTable").DataTable().destroy();
      }
    };
  }, []);
useEffect(() => {
  if (customers.length > 0) {
    setTimeout(() => {
      if ($.fn.DataTable.isDataTable("#customerTable")) {
        $("#customerTable").DataTable().destroy();
      }
      $("#customerTable").DataTable({
        pageLength: 10,
        searching: true,
        ordering: true,
      });
    }, 100);
  }
}, [customers]);
  // -------------------------
  // LOAD CUSTOMERS
  // -------------------------
  const loadCustomers = async () => {
    try {
      const res = await axios.get("/admin/offline-users");
      const list = res.data.listCustomer ?? res.data;
      setCustomers(list);


    } catch (err) {
      console.error("Failed to load customers", err);
    }
  };

  // -------------------------
  // LOAD PRODUCTS
  // -------------------------
  const loadProducts = async () => {
    try {
      const res = await axios.get("/admin/product-list");
      const list = res.data.data ?? res.data;
      setProducts(list);

      setTimeout(() => {
        if ($.fn.DataTable.isDataTable("#productTable")) {
          $("#productTable").DataTable().destroy();
        }
        $("#productTable").DataTable({
          pageLength: 10,
          searching: true,
          ordering: true,
        });
      }, 300);
    } catch (err) {
      console.error("Failed to load products", err);
    }
  };

  // -------------------------
  // ADD INVOICE ITEM (GST INCLUDED PRICE -> breakdown)
  // -------------------------
//   const addItem = () => {
//     const qty = parseFloat(modalProduct.qty) || 0;
//     if (!qty || qty <= 0) return toast.error("Enter valid quantity");

//     const priceIncl = parseFloat(modalProduct.price) || 0; // GST included price per unit
//     const gstRate = parseFloat(modalProduct.hsn?.gst_rate || 0);

//     // Base price excluding GST (per unit)
//     const basePrice =  priceIncl - (priceIncl * gstRate / 100);

//     // GST amount per unit
//     const gstAmount = priceIncl - basePrice;

//     // store values (base & gst rounded for display but keep numbers for calc)
//     const newItem = {
//       product_name: modalProduct.name,
//       product_id: modalProduct.id,
//       qty,
//       price_incl: Number(priceIncl.toFixed(2)),
//       base_price: Number(basePrice.toFixed(2)),
//       gst_amount_per_unit: Number(gstAmount.toFixed(2)),
//       gst_rate: gstRate,
//       hsn: modalProduct.hsn,
//       // total_incl = priceIncl * qty
//       total_incl: Number((priceIncl * qty).toFixed(2)),
//     };

//     setInvoiceItems((prev) => [...prev, newItem]);
//     setShowModal(false);
//   };

const addItem = () => {
  const qty = parseFloat(modalProduct.qty) || 0;
  if (!qty || qty <= 0) return toast.error("Enter valid quantity");

  const priceIncl = parseFloat(modalProduct.price) || 0; // GST included
  const gstRate = parseFloat(modalProduct.hsn?.gst_rate || 0);

  // ✅ CORRECT GST BREAKDOWN
  const basePrice = priceIncl / (1 + gstRate / 100);
  const gstAmount = priceIncl - basePrice;

  const newItem = {
    product_name: modalProduct.name,
    product_id: modalProduct.id,
    qty,
    price_incl: Number(priceIncl.toFixed(2)),
    base_price: Number(basePrice.toFixed(2)),
    gst_amount_per_unit: Number(gstAmount.toFixed(2)),
    gst_rate: gstRate,
    hsn: modalProduct.hsn,
    total_incl: Number((priceIncl * qty).toFixed(2)),
  };

  setInvoiceItems((prev) => [...prev, newItem]);
  setShowModal(false);
};

  // Remove invoice item
  const removeItem = (index) => {
    const updated = [...invoiceItems];
    updated.splice(index, 1);
    setInvoiceItems(updated);
  };

  // -------------------------
  // Totals Calculation (per Option A)
  // -------------------------
 // =========================
// TOTAL CALCULATION (FINAL)
// =========================

// 1️⃣ Subtotal (excl GST) – only for display
const subtotal = invoiceItems.reduce(
  (sum, it) => sum + it.base_price * it.qty,
  0
);

// 2️⃣ Total incl GST
const totalInclGST = invoiceItems.reduce(
  (sum, it) => sum + it.total_incl,
  0
);

let discountAmount = 0;
let payable = totalInclGST;

// 3️⃣ Discount logic (POS standard)
if (discountType === "percent") {
  discountAmount = (totalInclGST * discountValue) / 100;
  payable = totalInclGST - discountAmount;
}

if (discountType === "amount") {
  discountAmount = discountValue;
  payable = totalInclGST - discountValue;
}

// 4️⃣ Safety
if (payable < 0) payable = 0;

// 5️⃣ GST total (display only)
const totalGst = invoiceItems.reduce(
  (sum, it) => sum + it.gst_amount_per_unit * it.qty,
  0
);

// 6️⃣ Display values
const subtotalDisplay = Number(subtotal.toFixed(2));
const discountDisplay = Number(discountAmount.toFixed(2));
const totalGstDisplay = Number(totalGst.toFixed(2));
const payableDisplay = Number(payable.toFixed(2));




//   // also keep totals for display
//   const totalGstDisplay = Number(totalGstAfterDiscount.toFixed(2));
//   const subtotalDisplay = Number(subtotal.toFixed(2));
//   const discountDisplay = Number(
//     ((subtotal * parseFloat(discountPercent || 0)) / 100).toFixed(2)
//   );

  // -------------------------
  // CREATE INVOICE (send invoiceItems etc)
  // -------------------------
  const createInvoice = async () => {
    if (!selectedCustomer) return toast.error("Select a customer first!");
    if (invoiceItems.length === 0) return toast.error("Add at least one product!");

    // prepare payload: include detailed breakdown per item
    const payloadItems = invoiceItems.map((it) => ({
      product_id: it.product_id,
      qty: it.qty,
      price_incl: it.price_incl,
      base_price: it.base_price,
      gst_rate: it.gst_rate,
      gst_amount_per_unit: it.gst_amount_per_unit,
      total_incl: it.total_incl,
      hsn_id: it.hsn?.id ?? null,
    }));

    // const data = {
    //   subtotal: subtotalDisplay,
    //   discount: discountDisplay,
    //   total_gst: totalGstDisplay,
    //   payable,
    //   customer_id: selectedCustomer.id,
    //   products: payloadItems,
    // };
    const data = {
        subtotal: subtotalDisplay,
        discount: discountDisplay,
        discount_type: discountType,
        total_gst: totalGstDisplay,
        payable,
        customer_id: selectedCustomer.id,
        products: payloadItems,
        };

    try {
      const res = await axios.post("/admin/invoice-create", data);
      if (res.data === 1 || res.status === 200 || res.status === 201) {
        toast.success("Invoice Created Successfully!");
        window.location.href = "/admin/invoice";
      } else {
        toast.error("Failed to create invoice!");
      }
    } catch (err) {
      console.error(err);
      toast.error("Server error!");
    }
  };

  // -------------------------
  // SAVE CUSTOMER
  // -------------------------
  const saveCustomer = async () => {
    if (!validateCustomer()) {
        toast.error("Please Enter Customer Name !");
        return;
    }

    try {
        const res = await axios.post("/admin/offline-user/store", customerForm);

        if (res.status === 201) {
        toast.success("Customer added successfully!");

        // ✅ NEW CUSTOMER DATA (backend থেকে)
        const newCustomer = res.data.data ?? res.data;

        // ✅ select customer immediately
        setSelectedCustomer(newCustomer);

        // ✅ update customer list
        setCustomers(prev => [newCustomer, ...prev]);

        setShowCustomerModal(false);
        setCustomerForm({
            owner_name: "",
            phone: "",
            address: "",
            city: "",
            state: "",
            zip: "",
        });

        setCustomerErrors({});
        }
    } catch (error) {
        console.error(error);
        toast.error("Failed to add customer");
    }
    };


  // ---------------------------------------------------------
  return (
    <AuthenticatedLayout header={<h2 className="text-xl font-semibold">Create Sale</h2>}>
      <Head title="Create Sale" />

      <div className="container-fluid">
        <Row>

          {/* CUSTOMER PANEL */}
          <Col md={12} className="p-2">
            <div className="shadow-sm bg-white rounded-3 p-3 h-100">
              <div className="d-flex justify-content-between mb-2">
                <h6>Customers</h6>

                <Button size="sm" className="btn-success" onClick={() => setShowCustomerModal(true)}>
                  + Add New
                </Button>
              </div>

              <Table bordered id="customerTable" size="sm">
                <thead>
                  <tr>
                    <th>Customer</th>
                    <th>Pick</th>
                  </tr>
                </thead>

                <tbody>
                  {customers.map((c, i) => (
                    <tr key={i}>
                      <td>{c.owner_name}</td>
                      <td>
                        <Button variant="outline-dark" size="sm" onClick={() => setSelectedCustomer(c)}>
                          ADD
                        </Button>
                      </td>
                    </tr>
                  ))}

                  {customers.length === 0 && (
                    <tr>
                      <td colSpan={1} className="text-center text-muted">
                        No customers
                      </td>
                    </tr>
                  )}
                </tbody>
              </Table>
            </div>
          </Col>
          {/* LEFT PANEL - BILLING */}
          <Col md={6} className="p-2">
            <div className="shadow-sm bg-white rounded-3 p-3 h-100">
              <div className="d-flex justify-content-between">
                <div>
                  <h6 className="fw-bold">BILLED TO</h6>
                  <p>Name: {selectedCustomer?.owner_name || "-"}</p>
                  <p>Phone: {selectedCustomer?.phone || "-"}</p>
                  <p>User ID: {selectedCustomer?.id || "-"}</p>
                </div>

                <div>
                  {/* <img src={logo} alt="Logo" className="w-50" /> */}
                  <p className="fw-bold mb-1">Invoice</p>
                  <p>Date: {new Date().toISOString().slice(0, 10)}</p>
                </div>
              </div>

              <hr />
                  <div className="dt-layout-row dt-layout-table">
              {/* Invoice table - Option A (full GST breakdown) */}
             <div className="dt-layout-cell  dt-layout-full">
                 <Table bordered size="sm">
                <thead>
                  <tr>
                    <th>Name</th>
                    <th>HSN Code (GST)</th>
                    <th>GST %</th>
                    <th>Base Price</th>
                    <th>GST Amt (per unit)</th>
                    <th>Qty</th>
                    <th>Total (incl GST)</th>
                    <th>Remove</th>
                  </tr>
                </thead>
                <tbody>
                  {invoiceItems.map((item, index) => (
                    <tr key={index}>
                      <td>{item.product_name}</td>
                      <td>{item.hsn?.hsn_code ?? "N/A"}</td>
                      <td>{item.gst_rate}%</td>
                      <td>₹{item.base_price.toFixed(2)}</td>
                      <td>₹{item.gst_amount_per_unit.toFixed(2)}</td>
                      <td>{item.qty}</td>
                      <td>₹{item.total_incl.toFixed(2)}</td>
                      <td>
                        <Button variant="outline-danger" size="sm" onClick={() => removeItem(index)}>
                          ×
                        </Button>
                      </td>
                    </tr>
                  ))}

                  {invoiceItems.length === 0 && (
                    <tr>
                      <td colSpan={8} className="text-center text-muted">
                        No products added
                      </td>
                    </tr>
                  )}
                </tbody>
              </Table>
</div>
             </div>
              <hr />

              {/* Summary */}
              <div>
                <p>Subtotal (excl. GST): ₹{subtotalDisplay.toFixed(2)}</p>
                <p>Discount: ₹{discountDisplay.toFixed(2)}</p>
                <p>Total GST: ₹{totalGstDisplay.toFixed(2)}</p>
                <p className="fw-bold">PAYABLE: ₹{payable.toFixed(2)}</p>

                {/* <Form.Group className="mt-2">
                  <Form.Label>Discount (%)</Form.Label>
                  <Form.Control
                    type="number"
                    value={discountPercent}
                    onChange={(e) => setDiscountPercent(parseFloat(e.target.value) || 0)}
                  />
                </Form.Group> */}
                <Form.Group className="mt-2">
                <Form.Label>Discount Type</Form.Label>
                <Form.Select
                    value={discountType}
                    onChange={(e) => setDiscountType(e.target.value)}
                >
                    <option value="amount">Flat Discount Amount (₹)</option>
                    <option value="percent">Percentage (%)</option>

                </Form.Select>
                </Form.Group>

                <Form.Group className="mt-2">
                <Form.Label>
                    Discount {discountType === "percent" ? "(%)" : "(₹)"}
                </Form.Label>
                <Form.Control
                    type="number"
                    value={discountValue}
                    onChange={(e) =>
                    setDiscountValue(parseFloat(e.target.value) || 0)
                    }
                />
                </Form.Group>


                <Button className="mt-3 w-100" variant="success" onClick={createInvoice}>
                  CONFIRM
                </Button>
              </div>
            </div>
          </Col>

          {/* PRODUCT PANEL */}
          <Col md={6} className="p-2">
            <div className="shadow-sm bg-white rounded-3 p-3 h-100">
              <h6>Products</h6>

              <Table bordered id="productTable" size="sm">
                <thead>
                  <tr>
                    <th>Product</th>
                    <th>Pick</th>
                  </tr>
                </thead>

                <tbody>
                  {products.map((p, i) => (
                    <tr key={i}>
                      <td>
                        <img src={p.img_url} style={{ width: "30px", marginRight: "8px" }} />
                        {p.name} (₹{p.price})
                      </td>

                      <td>
                        <Button
                          variant="outline-dark"
                          size="sm"
                          onClick={() => {
                            setModalProduct({
                              id: p.id,
                              name: p.name,
                              hsn: p.hsn ?? { hsn_code: "-", gst_rate: "0.00" },
                              price: p.price,
                              qty: 1,
                            });
                            setShowModal(true);
                          }}
                        >
                          ADD
                        </Button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </Table>
            </div>
          </Col>

        </Row>

        {/* ---------------- CUSTOMER MODAL ---------------- */}
        <Modal show={showCustomerModal} onHide={() => setShowCustomerModal(false)} centered>
          <Modal.Header closeButton>
            <Modal.Title>Add Customer</Modal.Title>
          </Modal.Header>

          <Modal.Body>
            <Form>
              <Form.Group className="mb-2">
                <Form.Label>Name</Form.Label>
                <Form.Control
                  value={customerForm.owner_name}
                  onChange={(e) => setCustomerForm({ ...customerForm, owner_name: e.target.value })}
                />
              </Form.Group>

              <Form.Group className="mb-2">
                <Form.Label>Phone</Form.Label>
                <Form.Control
                  value={customerForm.phone}
                  onChange={(e) => setCustomerForm({ ...customerForm, phone: e.target.value })}
                />
              </Form.Group>

              <Form.Group className="mb-2">
                <Form.Label>Address</Form.Label>
                <Form.Control
                  value={customerForm.address}
                  onChange={(e) => setCustomerForm({ ...customerForm, address: e.target.value })}
                />
              </Form.Group>

              <Row>
                <Col>
                  <Form.Group className="mb-2">
                    <Form.Label>City</Form.Label>
                    <Form.Control
                      value={customerForm.city}
                      onChange={(e) => setCustomerForm({ ...customerForm, city: e.target.value })}
                    />
                  </Form.Group>
                </Col>

                <Col>
                  <Form.Group className="mb-2">
                    <Form.Label>State</Form.Label>
                    <Form.Control
                      value={customerForm.state}
                      onChange={(e) => setCustomerForm({ ...customerForm, state: e.target.value })}
                    />
                  </Form.Group>
                </Col>
              </Row>

              <Form.Group>
                <Form.Label>ZIP</Form.Label>
                <Form.Control
                  value={customerForm.zip}
                  onChange={(e) => setCustomerForm({ ...customerForm, zip: e.target.value })}
                />
              </Form.Group>
            </Form>
          </Modal.Body>

          <Modal.Footer>
            <Button variant="secondary" onClick={() => setShowCustomerModal(false)}>
              Close
            </Button>
            <Button variant="success" onClick={saveCustomer}>
              Save
            </Button>
          </Modal.Footer>
        </Modal>

        {/* ---------------- PRODUCT MODAL ---------------- */}
        <Modal show={showModal} onHide={() => setShowModal(false)} centered>
          <Modal.Header closeButton>
            <Modal.Title>Add Product</Modal.Title>
          </Modal.Header>

          <Modal.Body>
            <Form>
              <Form.Group>
                <Form.Label>Product ID</Form.Label>
                <Form.Control value={modalProduct.id} readOnly />
              </Form.Group>
              <Form.Group>
                <Form.Label>Product Name</Form.Label>
                <Form.Control value={modalProduct.name} readOnly />
              </Form.Group>

              <Form.Group>
                <Form.Label>HSN Code</Form.Label>
                <Form.Control value={modalProduct.hsn?.hsn_code} readOnly />
              </Form.Group>

              <Form.Group>
                <Form.Label>GST Rate</Form.Label>
                <Form.Control value={modalProduct.hsn?.gst_rate + "%"} readOnly />
              </Form.Group>

              <Form.Group>
                <Form.Label>Product Price (GST included)</Form.Label>
                <Form.Control value={modalProduct.price} readOnly />
              </Form.Group>

              <Form.Group>
                <Form.Label>Quantity</Form.Label>
                <Form.Control
                  type="number"
                  value={modalProduct.qty}
                  onChange={(e) => setModalProduct({ ...modalProduct, qty: e.target.value })}
                />
              </Form.Group>
            </Form>
          </Modal.Body>

          <Modal.Footer>
            <Button variant="secondary" onClick={() => setShowModal(false)}>
              Close
            </Button>
            <Button variant="success" onClick={addItem}>
              Add
            </Button>
          </Modal.Footer>
        </Modal>
      </div>
    </AuthenticatedLayout>
  );
};

export default CreateSale;

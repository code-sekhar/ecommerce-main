import React, { useEffect, useState } from "react";
import { Table, Button, Modal, Form, Row, Col } from "react-bootstrap";
import AuthenticatedLayout from "@/Layouts/AuthenticatedLayout";
import { Head } from "@inertiajs/react";
import axios from "axios";
import $ from "jquery";

import "bootstrap/dist/css/bootstrap.min.css";
import "datatables.net-dt/js/dataTables.dataTables";
import "datatables.net-dt/css/dataTables.dataTables.min.css";


const GstReports = () => {


  // ---------------------------------------------------------
  return (
    <AuthenticatedLayout header={<h2 className="text-xl font-semibold">GST Reports</h2>}>
      <Head title="GST Reports" />

      <div className="container-fluid">

        <div className="row p-5">
            <div className="py-8 card p-5 shadow-lg text-center mt-5">
                <h3 className="text-gray">GST Reports Page Coming Soon...</h3>
            </div>
        </div>


      </div>
    </AuthenticatedLayout>
  );
};

export default GstReports;

import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head } from '@inertiajs/react';

export default function Dashboard() {
    return (
        <AuthenticatedLayout
            header={
                <h2 className="text-xl font-semibold leading-tight text-gray-800">
                    Dashboard
                </h2>
            }
        >
            <Head title="Dashboard" />

            <div className="py-4">
                {/* <div className="mx-auto max-w-7xl sm:px-5 lg:px-5">
                    <div className="overflow-hidden bg-white shadow-sm sm:rounded-lg">
                        <div className="p-6 text-gray-900">
                            You're logged in!
                        </div>
                    </div>
                </div> */}
                <div className="page-body mx-auto max-w-8xl sm:px-5 lg:px-5">
                <div className="row">
                    {/* task, page, download counter  start */}
                    <div className="col-xl-3 col-md-6">
                    <div className="card bg-c-yellow update-card">
                        <div className="card-body">
                        <div className="row align-items-end">
                            <div className="col-8">
                            <h4 className="text-white">500</h4>
                            <h6 className="text-white m-b-0">Total Product</h6>
                            </div>
                            <div className="col-4 text-end">
                            <canvas
                                id="update-chart-1"
                                height={50}
                                style={{
                                display: "block",
                                boxSizing: "border-box",
                                height: 50,
                                width: "46.2px"
                                }}
                                width={46}
                            />
                            </div>
                        </div>
                        </div>
                        <div className="card-footer">
                        <p className="text-white m-b-0">
                            <i className="feather icon-clock text-white f-14 m-r-10" />
                            update : 2:15 am
                        </p>
                        </div>
                    </div>
                    </div>
                    <div className="col-xl-3 col-md-6">
                    <div className="card bg-c-green update-card">
                        <div className="card-body">
                        <div className="row align-items-end">
                            <div className="col-8">
                            <h4 className="text-white">60+</h4>
                            <h6 className="text-white m-b-0">Total Categories</h6>
                            </div>
                            <div className="col-4 text-end">
                            <canvas
                                id="update-chart-2"
                                height={50}
                                width={46}
                                style={{
                                display: "block",
                                boxSizing: "border-box",
                                height: 50,
                                width: "46.2px"
                                }}
                            />
                            </div>
                        </div>
                        </div>
                        <div className="card-footer">
                        <p className="text-white m-b-0">
                            <i className="feather icon-clock text-white f-14 m-r-10" />
                            update : 2:15 am
                        </p>
                        </div>
                    </div>
                    </div>
                    <div className="col-xl-3 col-md-6">
                    <div className="card bg-c-pink update-card">
                        <div className="card-body">
                        <div className="row align-items-end">
                            <div className="col-8">
                            <h4 className="text-white">145</h4>
                            <h6 className="text-white m-b-0">Offline sale</h6>
                            </div>
                            <div className="col-4 text-end">
                            <canvas
                                id="update-chart-3"
                                height={50}
                                width={46}
                                style={{
                                display: "block",
                                boxSizing: "border-box",
                                height: 50,
                                width: "46.2px"
                                }}
                            />
                            </div>
                        </div>
                        </div>
                        <div className="card-footer">
                        <p className="text-white m-b-0">
                            <i className="feather icon-clock text-white f-14 m-r-10" />
                            update : 2:15 am
                        </p>
                        </div>
                    </div>
                    </div>
                    <div className="col-xl-3 col-md-6">
                    <div className="card bg-c-lite-green update-card">
                        <div className="card-body">
                        <div className="row align-items-end">
                            <div className="col-8">
                            <h4 className="text-white">30</h4>
                            <h6 className="text-white m-b-0">Total Orders</h6>
                            </div>
                            <div className="col-4 text-end">
                            <canvas
                                id="update-chart-4"
                                height={50}
                                width={46}
                                style={{
                                display: "block",
                                boxSizing: "border-box",
                                height: 50,
                                width: "46.2px"
                                }}
                            />
                            </div>
                        </div>
                        </div>
                        <div className="card-footer">
                        <p className="text-white m-b-0">
                            <i className="feather icon-clock text-white f-14 m-r-10" />
                            update : 2:15 am
                        </p>
                        </div>
                    </div>
                    </div>
                    {/* task, page, download counter  end */}
                    {/*  sale analytics start */}



                    {/* wather user */}
                    {/* social download  start */}
                    {/* <div className="col-xl-4 col-md-6">
                    <div className="card social-card bg-simple-c-blue">
                        <div className="card-body">
                        <div className="row align-items-center">
                            <div className="col-auto">
                            <i className="feather icon-mail f-34 text-c-blue social-icon" />
                            </div>
                            <div className="col">
                            <h6 className="m-b-0">Mail</h6>
                            <p>231.2w downloads</p>
                            <p className="m-b-0">
                                Lorem Ipsum is simply dummy text of the printing
                            </p>
                            </div>
                        </div>
                        </div>
                        <a href="#!" className="download-icon">
                        <i className="feather icon-arrow-down" />
                        </a>
                    </div>
                    </div>
                    <div className="col-xl-4 col-md-6">
                    <div className="card social-card bg-simple-c-pink">
                        <div className="card-body">
                        <div className="row align-items-center">
                            <div className="col-auto">
                            <i className="feather icon-twitter f-34 text-c-pink social-icon" />
                            </div>
                            <div className="col">
                            <h6 className="m-b-0">twitter</h6>
                            <p>231.2w downloads</p>
                            <p className="m-b-0">
                                Lorem Ipsum is simply dummy text of the printing
                            </p>
                            </div>
                        </div>
                        </div>
                        <a href="#!" className="download-icon">
                        <i className="feather icon-arrow-down" />
                        </a>
                    </div>
                    </div>
                    <div className="col-xl-4 col-md-12">
                    <div className="card social-card bg-simple-c-green">
                        <div className="card-body">
                        <div className="row align-items-center">
                            <div className="col-auto">
                            <i className="feather icon-instagram f-34 text-c-green social-icon" />
                            </div>
                            <div className="col">
                            <h6 className="m-b-0">Instagram</h6>
                            <p>231.2w downloads</p>
                            <p className="m-b-0">
                                Lorem Ipsum is simply dummy text of the printing
                            </p>
                            </div>
                        </div>
                        </div>
                        <a href="#!" className="download-icon">
                        <i className="feather icon-arrow-down" />
                        </a>
                    </div>
                    </div> */}
                    {/* social download  end */}
                </div>
                </div>
            </div>


        </AuthenticatedLayout>
    );
}

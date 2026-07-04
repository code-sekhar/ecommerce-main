import { Head, useForm } from "@inertiajs/react";
import AuthenticatedLayout from "@/Layouts/AuthenticatedLayout.jsx";

const Create = () => {

    const { data, setData, post, processing, errors } = useForm({

        title: "",

        subtitle: "",

        offer_text: "",

        youtube_url: "",

        sort_order: 1,

        status: 1,

        image: null,

    });

    const submit = (e) => {

        e.preventDefault();

        post(route("admin.advertisement.store"));

    };

    return (

        <AuthenticatedLayout
            header={
                <h2 className="text-xl font-semibold leading-tight text-gray-800">
                    Add Advertisement
                </h2>
            }
        >

            <Head title="Add Advertisement" />

            <div className="py-8">

                <div className="max-w-5xl mx-auto">

                    <div className="bg-white shadow rounded-lg p-6">

                        <form onSubmit={submit}>

                            <div className="grid grid-cols-2 gap-6">

                                {/* Offer */}

                                <div>

                                    <label className="font-medium">
                                        Offer Text
                                    </label>

                                    <input
                                        type="text"
                                        className="w-full border rounded mt-2 p-2"
                                        placeholder="-20%"
                                        value={data.offer_text}
                                        onChange={(e)=>setData("offer_text",e.target.value)}
                                    />

                                    <p className="text-red-500 text-sm">
                                        {errors.offer_text}
                                    </p>

                                </div>

                                {/* Sort */}

                                <div>

                                    <label className="font-medium">
                                        Sort Order
                                    </label>

                                    <input
                                        type="number"
                                        className="w-full border rounded mt-2 p-2"
                                        value={data.sort_order}
                                        onChange={(e)=>setData("sort_order",e.target.value)}
                                    />

                                </div>

                                {/* Title */}

                                <div>

                                    <label className="font-medium">
                                        Title
                                    </label>

                                    <input
                                        type="text"
                                        className="w-full border rounded mt-2 p-2"
                                        value={data.title}
                                        onChange={(e)=>setData("title",e.target.value)}
                                    />

                                    <p className="text-red-500 text-sm">
                                        {errors.title}
                                    </p>

                                </div>

                                {/* Subtitle */}

                                <div>

                                    <label className="font-medium">
                                        Subtitle
                                    </label>

                                    <input
                                        type="text"
                                        className="w-full border rounded mt-2 p-2"
                                        value={data.subtitle}
                                        onChange={(e)=>setData("subtitle",e.target.value)}
                                    />

                                </div>

                                {/* Youtube */}

                                <div className="col-span-2">

                                    <label className="font-medium">
                                        Youtube URL
                                    </label>

                                    <input
                                        type="text"
                                        className="w-full border rounded mt-2 p-2"
                                        value={data.youtube_url}
                                        onChange={(e)=>setData("youtube_url",e.target.value)}
                                    />

                                </div>

                                {/* Image */}

                                <div>

                                    <label className="font-medium">
                                        Banner Image
                                    </label>

                                    <input
                                        type="file"
                                        className="w-full border rounded mt-2 p-2"
                                        onChange={(e)=>setData("image",e.target.files[0])}
                                    />

                                    <p className="text-red-500 text-sm">
                                        {errors.image}
                                    </p>

                                </div>

                                {/* Status */}

                                <div>

                                    <label className="font-medium">
                                        Status
                                    </label>

                                    {/* <select
                                        className="w-full border rounded mt-2 p-2"
                                        value={data.status}
                                        onChange={(e)=>setData("status",e.target.value)}
                                    >

                                        <option value="active">
                                            Active
                                        </option>

                                        <option value="inactive">
                                            Inactive
                                        </option>

                                    </select> */}
                                    <select
                                        value={data.status}
                                        onChange={(e) => setData("status", Number(e.target.value))}
                                        className="w-full border rounded  mt-2 p-2"
                                    >
                                        <option value={1}>Active</option>
                                        <option value={0}>Inactive</option>
                                    </select>

                                </div>

                            </div>

                            <div className="mt-8">

                                <button
                                    type="submit"
                                    disabled={processing}
                                    className="bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700"
                                >

                                    Save Advertisement

                                </button>

                            </div>

                        </form>

                    </div>

                </div>

            </div>

        </AuthenticatedLayout>

    );

};

export default Create;

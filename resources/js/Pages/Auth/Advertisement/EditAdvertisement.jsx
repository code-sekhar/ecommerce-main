import { Head, useForm, usePage } from "@inertiajs/react";
import AuthenticatedLayout from "@/Layouts/AuthenticatedLayout.jsx";
    import { router } from "@inertiajs/react";
const EditAdvertisement = () => {

    const { advertisement } = usePage().props;

    const { data, setData, post, processing, errors } = useForm({

        title: advertisement.title || "",

        subtitle: advertisement.subtitle || "",

        offer_text: advertisement.offer_text || "",

        youtube_url: advertisement.youtube_url || "",

        sort_order: advertisement.sort_order || 1,

        status: advertisement.status,

        image: null,

    });



    const submit = (e) => {
        e.preventDefault();

        router.post(
            route("admin.advertisement.update", advertisement.id),
            {
                _method: "PUT",
                ...data,
            },
            {
                forceFormData: true,
            }
        );
    };

    return (

        <AuthenticatedLayout

            header={
                <h2 className="text-xl font-semibold">
                    Edit Advertisement
                </h2>
            }

        >

            <Head title="Edit Advertisement"/>

            <div className="py-8">

                <div className="max-w-5xl mx-auto">

                    <div className="bg-white p-6 rounded shadow">

                        <form onSubmit={submit}>

                            <div className="grid grid-cols-2 gap-5">

                                <div>

                                    <label>Title</label>

                                    <input
                                        type="text"
                                        className="w-full border rounded p-2 mt-2"
                                        value={data.title}
                                        onChange={(e)=>setData("title",e.target.value)}
                                    />

                                    <p className="text-red-500">
                                        {errors.title}
                                    </p>

                                </div>

                                <div>

                                    <label>Subtitle</label>

                                    <input
                                        type="text"
                                        className="w-full border rounded p-2 mt-2"
                                        value={data.subtitle}
                                        onChange={(e)=>setData("subtitle",e.target.value)}
                                    />

                                </div>

                                <div>

                                    <label>Offer Text</label>

                                    <input
                                        type="text"
                                        className="w-full border rounded p-2 mt-2"
                                        value={data.offer_text}
                                        onChange={(e)=>setData("offer_text",e.target.value)}
                                    />

                                </div>

                                <div>

                                    <label>Sort Order</label>

                                    <input
                                        type="number"
                                        className="w-full border rounded p-2 mt-2"
                                        value={data.sort_order}
                                        onChange={(e)=>setData("sort_order",e.target.value)}
                                    />

                                </div>

                                <div className="col-span-2">

                                    <label>Youtube URL</label>

                                    <input
                                        type="text"
                                        className="w-full border rounded p-2 mt-2"
                                        value={data.youtube_url}
                                        onChange={(e)=>setData("youtube_url",e.target.value)}
                                    />

                                </div>

                                <div>

                                    <label>Status</label>

                                    <select

                                        className="w-full border rounded p-2 mt-2"

                                        value={data.status}

                                        onChange={(e)=>setData("status", Number(e.target.value))}

                                    >

                                        <option value={1}>Active</option>

                                        <option value={0}>Inactive</option>

                                    </select>

                                </div>

                                <div>

                                    <label>Current Image</label>

                                    <img

                                        src={advertisement.image_url}

                                        className="w-28 h-28 object-cover border rounded mt-2"

                                    />

                                </div>

                                <div className="col-span-2">

                                    <label>Change Image</label>

                                    <input

                                        type="file"

                                        className="w-full border rounded p-2 mt-2"

                                        onChange={(e)=>setData("image",e.target.files[0])}

                                    />

                                </div>

                            </div>

                            <button

                                className="mt-6 bg-blue-600 text-white px-6 py-2 rounded"

                                disabled={processing}

                            >

                                Update Advertisement

                            </button>

                        </form>

                    </div>

                </div>

            </div>

        </AuthenticatedLayout>

    );

};

export default EditAdvertisement;

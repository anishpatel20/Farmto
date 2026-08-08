import { useForm } from "react-hook-form";
import { PlusIcon, CloudUploadIcon, SendIcon, FlameIcon } from "lucide-animated";
import { useState } from "react";
import IconDetail from "../../components/icon_with_detail";
import { Link, useNavigate } from "react-router-dom";
import api from "../../api/axios";
import { useToast } from "../../context/ToastContext";


export default function AddProduct() {

    const {
        register,
        handleSubmit,
        reset,
        formState: { errors }
    } = useForm({
        defaultValues: {
            productName: "",
            category: "",
            quantity: "",
            harvestDate: "",
            expiryDate: "",
            status: "available",
            description: "",

            price: "",
            minimumOrder: "",
            priceType: "fixed",

            state: "",
            district: "",
            city: "",
            area: "",
            landmark: "",
            pincode: "",

            agree: false
        }
    });

    const [images, setImages] = useState([]);
    const [imageError, setImageError] = useState("");
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();
    const { showToast } = useToast();


    const handleImageUpload = (e) => {
        // e.target.files is a FileList, not a normal array.
        const files = Array.from(e.target.files);

        if (images.length + files.length > 5) {
            alert("Maximum 5 images allowed");
            return;
        }


        // React cannot directly display the File object.
        const imageUrls = files.map((file) => ({
            file,
            // creates a temporary URL.
            preview: URL.createObjectURL(file),
        }));

        setImages((prev) => [...prev, ...imageUrls]);
        setImageError("");
    };



    const removeImage = (index) => {
        // But when removing image, you should also clear memory.
        URL.revokeObjectURL(
            images[index].preview
        );


        setImages(
            images.filter((_, i) => i !== index)
        );
    };


    const onSubmit = async (data) => {
        setLoading(true);

        try {
            const formData = new FormData();

            // normal fields
            formData.append(
                "productName",
                data.productName
            );

            formData.append(
                "category",
                data.category
            );

            formData.append(
                "quantity",
                data.quantity
            );

            formData.append(
                "harvestDate",
                data.harvestDate
            );

            formData.append(
                "expiryDate",
                data.expiryDate
            );

            formData.append(
                "description",
                data.description
            );

            formData.append(
                "status",
                data.status
            );


            // pricing

            formData.append(
                "price",
                data.price
            );

            formData.append(
                "minimumOrder",
                data.minimumOrder
            );

            formData.append(
                "priceType",
                data.priceType
            );


            // location

            formData.append(
                "state",
                data.state
            );

            formData.append(
                "district",
                data.district
            );

            formData.append(
                "city",
                data.city
            );

            formData.append(
                "area",
                data.area
            );

            formData.append(
                "landmark",
                data.landmark
            );

            formData.append(
                "pincode",
                data.pincode
            );


            // images 
            images.forEach((image) => {

                formData.append(
                    "images",
                    image.file
                );

            });


            const response = await api.post(
                "/fresh-products",
                formData,
                {
                    headers: {
                        //multipart/form-data enconding type , on this type we can send any type file img,pdf,..
                        "Content-Type": "multipart/form-data"
                    }
                }
            );


            // console.log(response.data);

            showToast(
                "Product added successfully"
            );


            reset();
            setImages([]);
            setImageError("");

            setTimeout(() => {
                navigate("/marketplace");
            }, 500);
            //after submit all images url , form data will clear

        } catch (error) {

            console.log(
                error.response?.data || error.message
            );

        }
        finally {
            setLoading(false);
        }

    };


    return (
        <div className="grid grid-cols-12 flex flex-col gap-5 p-5">
            <title>Add New Listing - FarmTo</title>
            <div className="col-span-9 ">
                <div className="h-25  rounded-lg shadow-2xl shadow-[1px_1px_4px_black] flex items-center p-5 gap-5">
                    <div className="h-20 w-20 bg-green-100 flex items-center justify-center rounded-[50%]">
                        <PlusIcon size={50} />
                    </div>
                    <div>
                        <h1 className="text-3xl font-semibold">Add New Listing</h1>
                        <p>List your fresh produce and reach thousand of potential buyer.</p>
                    </div>
                </div>

                <div className=" shadow-[1px_1px_4px_black] mt-5 rounded-lg p-7">


                    <form onSubmit={handleSubmit(onSubmit)}>

                        <div className="flex items-center gap-3">
                            <div className="h-10 w-10 flex items-center justify-center bg-green-700 text-white rounded-[50%]">1</div>
                            <p className="text-lg font-bold ">Basic Information</p>
                        </div>

                        <div className="grid grid-cols-3 pt-5">
                            <div>
                                <label htmlFor="productName" className="block font-semibold">Product Name</label>

                                <input type="text"
                                    name="productName" id="productName"
                                    placeholder="e.g.,Organic Tomatoes"
                                    {...register("productName", {
                                        //  this are the validation instead of write outside we can written here
                                        required: "Product name is required",

                                        minLength: {
                                            value: 3,
                                            message: "Minimum 3 characters"
                                        }
                                    })}


                                    className="border rounded-lg w-[80%] ml-[-10px] h-10 pl-5 mt-1" />
                                <p className="mt-1 text-sm text-red-600">{errors.productName?.message}</p>
                            </div>

                            <div>
                                <label htmlFor="category" className="block font-semibold">Category</label>
                                <select name="category" id="category" {...register("category", {
                                    required: "Please select category"
                                })}

                                    className="border rounded-lg w-[80%] ml-[-10px] h-10 pl-5 mt-1">
                                    <option value="">Select</option>
                                    <option value="Vegetables">Vegetables</option>
                                    <option value="Fruits">Fruits</option>
                                    <option value="Grains">Grains</option>
                                </select>

                                <p className="mt-1 text-sm text-red-600">{errors.category?.message}</p>
                            </div>



                            <div className="">
                                <label htmlFor="quantity" className="block font-semibold">Quantity Available</label>

                                <input type="number"
                                    name="quantity" id="quantity"
                                    placeholder="e.g.,10/KG"
                                    {...register("quantity", {

                                        required: "Quantity required",
                                        min: {
                                            value: 1,
                                            message: "Minimum quantity is 1"
                                        }

                                    })}
                                    className="border rounded-lg w-[80%] ml-[-10px] h-10 pl-5 mt-1" />
                                <p className="mt-1 text-sm text-red-600">{errors.quantity?.message}</p>

                            </div>


                            <div>
                                <label htmlFor="harvestDate" className="block mt-5 font-semibold">Harvest Date</label>
                                <input
                                    type="date"
                                    name="harvestDate"
                                    id="harvestDate"
                                    {...register("harvestDate", {

                                        required: "Harvest date required"

                                    })}

                                    className="border rounded-lg w-[80%] ml-[-10px] h-10 pl-5 mt-1" />
                                <p className="mt-1 text-sm text-red-600">{errors.harvestDate?.message}</p>
                            </div>


                            <div>
                                <label htmlFor="expiryDate" className="block mt-5 font-semibold">Expiry Date</label>
                                <input
                                    type="date"
                                    name="expiryDate"
                                    id="expiryDate"
                                    {...register("expiryDate", {

                                        required: "Expiry Date required"

                                    })}

                                    className="border rounded-lg w-[80%] ml-[-10px] h-10 pl-5 mt-1" />
                                <p className="mt-1 text-sm text-red-600">{errors.expiryDate?.message}</p>
                            </div>

                        </div>

                        <div className="mt-5">
                            <label htmlFor="description" className="font-semibold">Description</label>
                            <textarea
                                type="number"
                                placeholder="Describe your product...,its quality , farming method,etc..."

                                rows={4}
                                name="description"
                                id="description"
                                {...register("description", {
                                    required: "Description required",
                                    maxLength: {
                                        value: 500,
                                        message: "Maximum 500 characters"

                                    }

                                })}
                                className="border rounded-lg  ml-[-10px] w-full p-2 mt-1"
                            />

                            <p className="mt-1 text-sm text-red-600">{errors.description?.message}</p>
                        </div>



                        <div className="flex items-center gap-3 mt-7">
                            <div className="h-10 w-10 flex items-center justify-center bg-green-700 text-white rounded-[50%]">2</div>
                            <p className="text-lg font-bold ">Pricing </p>
                        </div>



                        <div className="grid grid-cols-3 mt-5">
                            <div>
                                <label htmlFor="price" className="block font-semibold">Price per KG (&#8377;)</label>
                                <input type="number"
                                    name="price"
                                    id="price"
                                    placeholder="e.g.,25"
                                    {...register("price", {
                                        required: "Price required",
                                        min: {
                                            value: 1,
                                            message: "Invalid price"

                                        }

                                    })}
                                    className="border rounded-lg w-[90%] ml-[-10px] h-10 pl-5 mt-1" />
                                <p className="mt-1 text-sm text-red-600">{errors.price?.message}</p>
                            </div>

                            <div>
                                <label htmlFor="minimumOrder" className="block font-semibold">Minimum Order Quality (KG)</label>
                                <input type="number"
                                    name="minimumOrder"
                                    id="minimumOrder"
                                    placeholder="e.g.,25"
                                    {...register("minimumOrder", {
                                        required: "Minimum Order required",
                                        min: {
                                            value: 1,
                                            message: " Enter the minimumOrder"

                                        }

                                    })}
                                    className="border rounded-lg w-[90%] ml-[-10px] h-10 pl-5 mt-1" />
                                <p className="mt-1 text-sm text-red-600">{errors.minimumOrder?.message}</p>
                            </div>

                            <div>
                                <label htmlFor="priceType" className="block font-semibold mb-2">Price Type</label>

                                <input
                                    type="radio"
                                    value="fixed"
                                    {...register("priceType")}
                                />
                                <label className="ml-2 text-lg">
                                    Fixed
                                </label>

                                <input
                                    type="radio"
                                    value="negotiable"
                                    {...register("priceType")}
                                    className="ml-5"
                                />
                                <label className="ml-2 text-lg">
                                    Negotiable
                                </label>
                            </div>

                        </div>



                        <div className="flex items-center gap-3 mt-7">
                            <div className="h-10 w-10 flex items-center justify-center bg-green-700 text-white rounded-[50%]">3</div>
                            <p className="text-lg font-bold ">Location & Address</p>
                        </div>



                        {/* Loction and Address section  */}

                        <div className="grid grid-cols-3 gap-4 mt-7">
                            <div>

                                <label htmlFor="state" className="block font-semibold">State</label>
                                <input
                                    placeholder="Enter the State"
                                    name="state"
                                    id="state"
                                    {...register("state", {
                                        required: "State required"
                                    })}
                                    className="border rounded-lg w-[90%] ml-[-10px] h-10 pl-5 mt-1"
                                />
                                <p className="mt-1 text-sm text-red-600">{errors.state?.message}</p>
                            </div>


                            <div>
                                <label htmlFor="district" className="block font-semibold">District</label>
                                <input
                                    placeholder="Enter the district"
                                    name="district"
                                    id="district"
                                    {...register("district", {
                                        required: "district required"
                                    })}
                                    className="border rounded-lg w-[90%] ml-[-10px] h-10 pl-5 mt-1"
                                />
                                <p className="mt-1 text-sm text-red-600">{errors.district?.message}</p>
                            </div>



                            <div>
                                <label htmlFor="city" className="block font-semibold">City</label>
                                <input
                                    placeholder="Enter the Near City"
                                    name="city"
                                    id="city"
                                    {...register("city", {
                                        required: "City required"
                                    })}
                                    className="border rounded-lg w-[90%] ml-[-10px] h-10 pl-5 mt-1"
                                />
                                <p className="mt-1 text-sm text-red-600">{errors.city?.message}</p>
                            </div>


                            <div>
                                <label htmlFor="area" className="block font-semibold">Area/Village</label>
                                <input
                                    placeholder="Enter the Area/Village Name"
                                    name="area"
                                    id="area"
                                    {...register("area", {
                                        required: "Area required"
                                    })}
                                    className="border rounded-lg w-[90%] ml-[-10px] h-10 pl-5 mt-1"
                                />
                                <p className="mt-1 text-sm text-red-600">{errors.area?.message}</p>
                            </div>


                            <div>
                                <label htmlFor="landmark" className="block font-semibold">Landmark</label>
                                <input
                                    placeholder="Enter the landmark/Store or house no/name"
                                    name="landmark"
                                    id="landmark"
                                    {...register("landmark", {
                                        required: "landmark required"
                                    })}
                                    className="border rounded-lg w-[90%] ml-[-10px] h-10 pl-5 mt-1"
                                />
                                <p className="mt-1 text-sm text-red-600">{errors.landmark?.message}</p>
                            </div>

                            <div>
                                <label htmlFor="" className="block font-bold">Pincode</label>
                                <input type="number" name="pincode" id="pincode"
                                    placeholder="e.g.,422191"

                                    {...register("pincode", {
                                        required: "Pincode required",
                                        pattern: {
                                            value: /^[0-9]{6}$/,
                                            message: "Invalid pincode"
                                        }
                                    })}
                                    className="border rounded-lg w-[80%] ml-[-10px] h-10 pl-5 mt-1"
                                />
                            </div>
                        </div>


                        <div className="flex items-center gap-3 mt-7">
                            <div className="h-10 w-10 flex items-center justify-center bg-green-700 text-white rounded-[50%]">4</div>
                            <p className="text-lg font-bold ">Photos</p>
                        </div>

                        <div>
                            <label htmlFor="">Add clear photos of your product. Good photos get more buyers!</label>
                            <div className="flex gap-2 ">
                                <label className="w-68 h-35 mt-5 border-2 border-dashed border-gray-500 rounded-xl cursor-pointer flex flex-col items-center justify-center hover:border-blue-600">
                                    <input
                                        type="file"
                                        multiple
                                        accept="image/*"
                                        className="hidden"
                                        onChange={handleImageUpload}
                                    />
                                    <CloudUploadIcon size={40} className="text-gray-500" />
                                    <p className="mt-2 font-medium">
                                        Click to upload photo
                                    </p>

                                    <span className="text-xs text-gray-500">
                                        JPG, PNG up to 5MB
                                    </span>
                                </label>


                                <div className="mt-5 flex gap-4 overflow-x-auto ">
                                    {images.map((image, index) => (
                                        <div
                                            key={index}
                                            className="relative w-40 h-35 rounded-xl overflow-hidden"
                                        >
                                            <img
                                                src={image.preview}
                                                alt=""
                                                className="w-full h-full object-cover"
                                            />

                                            <button
                                                type="button"
                                                onClick={() => removeImage(index)}
                                                className="absolute top-2 right-2 bg-white rounded-[50%] h-5 w-5  shadow"
                                            >
                                                ✕
                                            </button>
                                        </div>
                                    ))}



                                    {images.length > 0 && images.length < 5 && (

                                        <label className="w-40 h-35  border-2 border-dashed rounded-xl cursor-pointer flex flex-col items-center justify-center hover:border-green-600">

                                            <input
                                                type="file"
                                                multiple
                                                accept="image/*"
                                                className="hidden"
                                                onChange={handleImageUpload}
                                            />

                                            <PlusIcon size={40} />

                                            <p>Add More</p>

                                        </label>

                                    )}
                                </div>
                            </div>
                            <p className="mt-1 text-sm text-red-600">{imageError}</p>
                        </div>

                        <div className="mt-5 flex items-center justify-between">
                            <div>


                                <input
                                    type="checkbox"
                                    {...register("agree", {

                                        required: "Accept Terms "
                                    })}
                                    className="mr-2"
                                />

                                <label htmlFor="agree">I agree to the <p className="inline text-green-700">Terms & Conditions</p></label>
                                <p className="mt-1 text-sm text-red-600">{errors.agree?.message}</p>
                            </div>

                            <div>
                                <button type="submit" disabled={loading} className={`h-10 w-50 rounded-lg flex items-center justify-center gap-2 text-white transition
                                     ${loading
                                        ? "bg-gray-400 cursor-not-allowed"
                                        : "bg-green-700 hover:bg-green-800 cursor-pointer"
                                    }`}>    

                                    <SendIcon size={22} />
                                    {loading ? "Publishing..." : "Publish Listing"}
                                    
                                </button>
                            </div>
                        </div>

                    </form>
                </div>
            </div>

            <div className="col-span-3">
                <div className="bg-green-100 p-7 shadow-[1px_1px_2px_black] rounded-lg">
                    <span className="flex items-center gap-3">
                        <i className="fa-regular fa-lightbulb text-2xl text-green-700"></i>
                        <p className="font-semibold ">Tips for a Successful Listing</p>
                    </span>

                    <div className="flex items-center gap-3 mt-5 ">
                        <span>
                            <i class="fa-regular fa-image text-2xl text-green-700"></i>
                        </span>

                        <span>
                            <p>Add clear,high-quality photos</p>
                            <p className="text-sm text-gray-600">Good photos attract more buyers</p>
                        </span>
                    </div>


                    <div className="flex items-center gap-3 mt-5 ">
                        <span>
                            <i class="fa-solid fa-pen text-2xl text-green-700"></i>
                        </span>

                        <span>
                            <p>Write accurate description</p>
                            <p className="text-sm text-gray-600">Mention quality,freshness & farming method</p>
                        </span>
                    </div>


                    <div className="flex items-center gap-3 mt-5 ">
                        <span>
                            <i class="fa-solid fa-money-bill text-2xl text-green-700"></i>
                        </span>

                        <span>
                            <p>Set fair price</p>
                            <p className="text-sm text-gray-600">Check market rates for similar products</p>
                        </span>
                    </div>


                    <div className="flex items-center gap-4 mt-5 ">
                        <span>
                            <i class="fa-solid fa-arrow-rotate-right text-2xl text-green-700"></i>
                        </span>

                        <span>
                            <p>Update regularly</p>
                            <p className="text-sm text-gray-600">Keep listing update for better visibility</p>
                        </span>
                    </div>


                </div>

                <div className="bg-green-100 p-7 shadow-[1px_1px_2px_black] rounded-lg mt-5">
                    <span className="flex items-center gap-3">
                        <p className="font-semibold text-xl">Why List on FarmCycle?</p>
                    </span>

                    <div className="flex items-center gap-3 mt-5 ">
                        <span>
                            <i class="fa-solid fa-user text-2xl text-green-700"></i>
                        </span>

                        <span>
                            <p>Reach More Buyer</p>
                            <p className="text-sm text-gray-600">Connect with thousand of verified buyers</p>
                        </span>
                    </div>


                    <div className="flex items-center gap-3 mt-5 ">
                        <span>
                            <i class="fa-solid fa-dollar-sign text-2xl text-green-700"></i>
                        </span>

                        <span>
                            <p>Fair & Transparent</p>
                            <p className="text-sm text-gray-600">Get Fair prices for your produce</p>
                        </span>
                    </div>


                    <div className="flex items-center gap-3 mt-5 ">
                        <span>
                            <i class="fa-solid fa-shield text-2xl text-green-700"></i>
                        </span>

                        <span>
                            <p>Safe & Secure</p>
                            <p className="text-sm text-gray-600">100% secure transactions</p>
                        </span>
                    </div>


                    <div className="flex items-center gap-4 mt-5 ">
                        <span>
                            <i class="fa-brands fa-amazon-pay text-2xl text-green-700"></i>
                        </span>

                        <span>
                            <p>Quick Payments</p>
                            <p className="text-sm text-gray-600">Get paid quickly and hassle-free</p>
                        </span>
                    </div>


                </div>

                <div className="bg-green-100 p-7 shadow-[1px_1px_2px_black] rounded-lg mt-15">
                    <div className="flex items-center gap-4 ">
                        <span className="mb-5">
                            <i class="fa-regular fa-user text-3xl text-green-700"></i>
                        </span>

                        <span>
                            <p className="font-semibold">Need Help?</p>
                            <p className="text-sm text-gray-600">Our support team is here to help</p>
                            <Link to={"/contact"}>

                                <button type="button " className="h-10 border-1 border-green-700 rounded-lg p-2 text-green-700 mt-3 "> <i class="fa-regular fa-headphones"></i> Contact Support</button>
                            </Link>
                        </span>

                    </div>
                </div>
            </div>
        </div>
    );
}



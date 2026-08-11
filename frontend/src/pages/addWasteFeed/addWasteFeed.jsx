import { useForm } from "react-hook-form";
import { PlusIcon, CloudUploadIcon, SendIcon, FlameIcon } from "lucide-animated";
import { useState } from "react";
import IconDetail from "../../components/icon_with_detail";
import { Link, useNavigate } from "react-router-dom";
import { useToast } from "../../context/ToastContext";
import { addWasteProduct } from "../../api/wasteProductApi";
import wasteToValue from "../../assets/waste_to_value.jpeg"


export default function AddWasteFeed() {

    const {
        register,
        handleSubmit,
        reset,
        watch,
        setValue,
        control,
        formState: { errors },
    } = useForm({
        defaultValues: {
            WasteName:"",
            wasteType: "",
            suitableFor: "",
            condition: "",
            quantity: "",
            collectionDate: "",
            description: "",
            status: "Available",
            price: "",
            minimumOrder: "",
            priceType: "fixed",
            pickupOption: "pickup",

            state: "",
            district: "",
            village: "",
            city: "",
            landmark: "",
            pincode: "",

            agree: false,
        },
    });


    const currentPickupOption = watch("pickupOption");

    const [images, setImages] = useState([]);
    const [imageError, setImageError] = useState("");
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();
    const { showToast } = useToast();

    const handleImageUpload = (e) => {
        const files = Array.from(e.target.files);

        if (images.length + files.length > 5) {
            alert("Maximum 5 images allowed");
            return;
        }

        const imageUrls = files.map((file) => ({
            file,
            preview: URL.createObjectURL(file),
        }));

        setImages((prev) => [...prev, ...imageUrls]);
        setImageError("");
    };



    const removeImage = (index) => {
        URL.revokeObjectURL(images[index].preview);
        setImages(images.filter((_, i) => i !== index));
    };


    const onSubmit = async (data) => {
        setLoading(true);

        try {
            const formData = new FormData();


            formData.append("WasteName", data.WasteName);
            formData.append("wasteType", data.wasteType);
            formData.append("suitableFor", data.suitableFor);
            formData.append("condition", data.condition);
            formData.append("quantity", data.quantity);
            formData.append("collectionDate", data.collectionDate);
            formData.append("description", data.description);

            formData.append("price", data.price);
            formData.append("minimumOrder", data.minimumOrder);
            formData.append("priceType", data.priceType);
            formData.append("pickupOption", data.pickupOption);

            formData.append("state", data.state);
            formData.append("district", data.district);
            formData.append("city", data.city);
            formData.append("village", data.village);
            formData.append("landmark", data.landmark);
            formData.append("pincode", data.pincode);

            images.forEach((image) => {
                formData.append("images", image.file);
            });

            await addWasteProduct(formData);

            showToast("Waste listing added successfully");

            reset();
            setImages([]);
            setImageError("");

            setTimeout(() => {
                navigate("/waste-marketplace");
            }, 500);

        } catch (error) {
            console.log(error.response?.data || error.message);
        }
        finally {
            setLoading(false);
        }
    };


    return (
        <div className="grid grid-cols-12 flex flex-col gap-5 p-5">
            <title>Add Waste Feed</title>
            <div className="col-span-9 ">
                <div className="h-25  rounded-lg shadow-2xl shadow-[1px_1px_4px_black] flex items-center p-5 gap-5">
                    <div className="h-20 w-20 bg-green-100 flex items-center justify-center rounded-[50%]">
                        <PlusIcon size={50} />
                    </div>
                    <div>
                        <h1 className="text-3xl font-semibold">Add Waste Listing</h1>
                        <p>List your farm waste and connect with buyer who need it for animal feed and other uses.</p>
                    </div>
                </div>

                <div className=" shadow-[1px_1px_4px_black] mt-5 rounded-lg p-7">


                    <form onSubmit={handleSubmit(onSubmit)}>

                        <div className="flex items-center gap-3">
                            <div className="h-10 w-10 flex items-center justify-center bg-green-700 text-white rounded-[50%]">1</div>
                            <p className="text-lg font-bold ">Waste Information</p>
                        </div>

                        <div className="grid grid-cols-3 pt-5">
                            
                            <div >
                                <label htmlFor="WasteName" className="block font-semibold">Waste Name</label>

                                <input type="text"
                                    name="WasteName" id="WasteName"
                                    placeholder="e.g.,Paddy waste , cabbages leaves...."
                                    {...register("WasteName", {
                                        //  this are the validation instead of write outside we can written here
                                        required: "WasteName is required",

                                        minLength: {
                                            value: 3,
                                            message: "Minimum 3 characters"
                                        }
                                    })}


                                    className="border rounded-lg w-[80%] ml-[-10px] h-10 pl-5 mt-1" />
                                <p className="mt-1 text-sm text-red-600">{errors.WasteName?.message}</p>
                            </div>

                            <div>
                                <label htmlFor="wasteType" className="block font-semibold">Waste Type</label>

                                <select
                                    name="wasteType"
                                    id="wasteType"
                                    {...register("wasteType", {
                                        required: "Waste type is required"
                                    })}
                                    className="border rounded-lg w-[80%] ml-[-10px] h-10 pl-5 mt-1"
                                >
                                    <option value="">Select Waste</option>
                                    <option value="VegatableWaste">Vegetable Waste</option>
                                    <option value="FruitPeels">Fruit Peels</option>
                                    <option value="DryLeaves">Dry Leaves</option>
                                    <option value="others">Others</option>
                                </select>
                                <p className="mt-1 text-sm text-red-600">{errors.wasteType?.message}</p>
                            </div>


                            <div>
                                <label htmlFor="suitableFor" className="block font-semibold">suitable For</label>
                                <select name="suitableFor" id="suitableFor" {...register("suitableFor", {
                                    required: "Please select suitableFor"
                                })}
                                    className="border rounded-lg w-[80%] ml-[-10px] h-10 pl-5 mt-1">
                                    <option value="">Select Suitable For</option>
                                    {[
                                        "Cow",
                                        "Buffalo",
                                        "Goat",
                                        "Sheep",
                                        "Compost",
                                        "Biogas",
                                        "Poultry",
                                        "Organic Farming",
                                    ].map((category) => (
                                        <option key={category} value={category}>
                                            {category}
                                        </option>
                                    ))}
                                </select>

                                <p className="mt-1 text-sm text-red-600">{errors.suitableFor?.message}</p>
                            </div>


                            <div className="mt-5">
                                <label htmlFor="condition" className="block font-semibold">
                                    Condition
                                </label>

                                <select
                                    name="condition"
                                    id="condition"
                                    {...register("condition", {
                                        required: "Please select the condition",
                                    })}
                                    className="border rounded-lg w-[80%] ml-[-10px] h-10 pl-5 mt-1"
                                >
                                    <option value="">Select Condition</option>

                                    {[
                                        "Fresh",
                                        "Semi-Dry",
                                        "Dry",
                                        "Wet",
                                        "Mixed",
                                    ].map((condition) => (
                                        <option key={condition} value={condition}>
                                            {condition}
                                        </option>
                                    ))}
                                </select>

                                <p className="mt-1 text-sm text-red-600">
                                    {errors.condition?.message}
                                </p>
                            </div>



                            <div className="mt-5">
                                <label htmlFor="quantity" className="block font-semibold">Quantity</label>

                                <input type="number"
                                    name="quantity" id="quantity"
                                    placeholder="e.g.,10/KG"
                                    {...register("quantity", {

                                        required: "Quantity required",
                                        valueAsNumber: true,
                                        min: {
                                            value: 1,
                                            message: "Minimum quantity is 1"
                                        }

                                    })}
                                    className="border rounded-lg w-[80%] ml-[-10px] h-10 pl-5 mt-1" />
                                <p className="mt-1 text-sm text-red-600">{errors.quantity?.message}</p>

                            </div>


                            <div>
                                <label htmlFor="collectionDate" className="block mt-5 font-semibold">collection Date</label>
                                <input
                                    type="date"
                                    name="collectionDate"
                                    id="collectionDate"
                                    {...register("collectionDate", {

                                        required: "collection Date required"

                                    })}

                                    className="border rounded-lg w-[80%] ml-[-10px] h-10 pl-5 mt-1" />
                                <p className="mt-1 text-sm text-red-600">{errors.collectionDate?.message}</p>
                            </div>

                        </div>

                        <div className="mt-5">
                            <label htmlFor="description" className="font-semibold">Description</label>
                            <textarea
                                type="number"
                                placeholder="Describe the waste,its source,quality,and special instructions...."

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
                            <p className="text-lg font-bold ">Pricing & Location</p>
                        </div>



                        {/* pricing Section  */}
                        <div className="grid grid-cols-3 mt-5">
                            <div>
                                <label htmlFor="price" className="block font-semibold">Price per KG (&#8377;)</label>
                                <input type="number"
                                    name="price"
                                    id="price"
                                    placeholder="e.g.,25"
                                    {...register("price", {
                                        required: "Price required",
                                        valueAsNumber: true,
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
                                        valueAsNumber: true,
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




                        {/* {Pickup / Delivery Options} */}

                        <label className="block font-semibold mb-2 mt-3">
                            Pickup / Delivery Options
                        </label>

                        <div className="flex gap-10">
                            {/* Pickup */}
                            <button
                                type="button"
                                className={`w-[38%] p-5 rounded-xl border transition-all duration-300
                             ${currentPickupOption === "pickup"
                                        ? "border-green-600 bg-green-50 shadow-md"
                                        : "border-gray-300 hover:border-green-400"
                                    }`}
                                onClick={() =>
                                    setValue("pickupOption", "pickup", {
                                        shouldValidate: true,
                                    })
                                }
                            >
                                <div className="flex justify-between items-start">
                                    <div className="flex gap-4">
                                        <i className="fa-solid fa-truck-ramp-box text-2xl text-green-700 mt-1"></i>

                                        <div className="text-left">
                                            <p className="font-semibold">Pickup Only</p>
                                            <p className="text-sm text-gray-500">
                                                Buyers will pickup from my location
                                            </p>
                                        </div>
                                    </div>

                                    <div
                                        className={`h-5 w-5 rounded-full border-2 flex items-center justify-center ${currentPickupOption === "pickup"
                                            ? "border-green-600"
                                            : "border-gray-400"
                                            }`}
                                    >
                                        {currentPickupOption === "pickup" && (
                                            <div className="h-2.5 w-2.5 rounded-full bg-green-600"></div>
                                        )}
                                    </div>

                                </div>
                            </button>

                            {/* Delivery */}
                            <button
                                type="button"
                                className={`w-[38%] p-5 rounded-xl border transition-all duration-300
                                    ${currentPickupOption === "delivery"
                                        ? "border-green-600 bg-green-50 shadow-md"
                                        : "border-gray-300 hover:border-green-400"
                                    }`}
                                onClick={() =>
                                    setValue("pickupOption", "delivery", {
                                        shouldValidate: true,
                                    })
                                }
                            >
                                <div className="flex justify-between items-start">
                                    <div className="flex gap-4">
                                        <i className="fa-solid fa-truck text-2xl text-green-700 mt-1"></i>

                                        <div className="text-left">
                                            <p className="font-semibold">Delivery Available</p>
                                            <p className="text-sm text-gray-500">
                                                I can arrange delivery
                                            </p>
                                        </div>
                                    </div>

                                    <div
                                        className={`h-5 w-5 rounded-full border-2 flex items-center justify-center ${currentPickupOption === "delivery"
                                            ? "border-green-600"
                                            : "border-gray-400"
                                            }`}
                                    >
                                        {currentPickupOption === "delivery" && (
                                            <div className="h-2.5 w-2.5 rounded-full bg-green-600"></div>
                                        )}
                                    </div>
                                </div>
                            </button>
                        </div>

                        {errors.pickupOption && (
                            <p className="text-red-600 text-sm mt-2">
                                {errors.pickupOption.message}
                            </p>
                        )}




                        {/* location & Address Sections  */}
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
                                <label htmlFor="village" className="block font-semibold">Area/Village</label>
                                <input
                                    placeholder="Enter the Area/Village Name"
                                    name="village"
                                    id="village"
                                    {...register("village", {
                                        required: "village/Area  required"
                                    })}
                                    className="border rounded-lg w-[90%] ml-[-10px] h-10 pl-5 mt-1"
                                />
                                <p className="mt-1 text-sm text-red-600">{errors.village?.message}</p>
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
                            <div className="h-10 w-10 flex items-center justify-center bg-green-700 text-white rounded-[50%]">3</div>
                            <p className="text-lg font-bold ">Waste Product Photos</p>
                        </div>

                        <div>
                            <label htmlFor="">Add clear photos of the Waste. Good photos get more buyers!</label>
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
                                <button
                                    type="submit"
                                    disabled={loading}
                                    className={`h-10 w-50 rounded-lg flex items-center justify-center gap-2 text-white transition
                                        ${loading
                                            ? "bg-gray-400 cursor-not-allowed"
                                            : "bg-green-700 hover:bg-green-800 cursor-pointer"
                                        }`}
                                >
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
                            <i className="fa-regular fa-image text-2xl text-green-700"></i>
                        </span>

                        <span>
                            <p>Add clear,high-quality photos</p>
                            <p className="text-sm text-gray-600">Good photos attract more buyers</p>
                        </span>
                    </div>


                    <div className="flex items-center gap-3 mt-5 ">
                        <span>
                            <i className="fa-solid fa-pen text-2xl text-green-700"></i>
                        </span>

                        <span>
                            <p>Write accurate description</p>
                            <p className="text-sm text-gray-600">Mention quality,freshness & farming method</p>
                        </span>
                    </div>


                    <div className="flex items-center gap-3 mt-5 ">
                        <span>
                            <i className="fa-solid fa-money-bill text-2xl text-green-700"></i>
                        </span>

                        <span>
                            <p>Set fair price</p>
                            <p className="text-sm text-gray-600">Check market rates for similar products</p>
                        </span>
                    </div>


                    <div className="flex items-center gap-4 mt-5 ">
                        <span>
                            <i className="fa-solid fa-arrow-rotate-right text-2xl text-green-700"></i>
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
                            <i className="fa-solid fa-user text-2xl text-green-700"></i>
                        </span>

                        <span>
                            <p>Reach More Buyer</p>
                            <p className="text-sm text-gray-600">Connect with thousand of verified buyers</p>
                        </span>
                    </div>


                    <div className="flex items-center gap-3 mt-5 ">
                        <span>
                            <i className="fa-solid fa-dollar-sign text-2xl text-green-700"></i>
                        </span>

                        <span>
                            <p>Fair & Transparent</p>
                            <p className="text-sm text-gray-600">Get Fair prices for your produce</p>
                        </span>
                    </div>


                    <div className="flex items-center gap-3 mt-5 ">
                        <span>
                            <i className="fa-solid fa-shield text-2xl text-green-700"></i>
                        </span>

                        <span>
                            <p>Safe & Secure</p>
                            <p className="text-sm text-gray-600">100% secure transactions</p>
                        </span>
                    </div>


                    <div className="flex items-center gap-4 mt-5 ">
                        <span>
                            <i className="fa-brands fa-amazon-pay text-2xl text-green-700"></i>
                        </span>

                        <span>
                            <p>Quick Payments</p>
                            <p className="text-sm text-gray-600">Get paid quickly and hassle-free</p>
                        </span>
                    </div>


                </div>

                <div className="bg-green-100 p-7 shadow-[1px_1px_2px_black] rounded-lg mt-5">
                    <div className="flex items-center gap-4 ">
                        <span className="mb-5">
                            <i className="fa-regular fa-user text-3xl text-green-700"></i>
                        </span>

                        <span>
                            <p className="font-semibold">Need Help?</p>
                            <p className="text-sm text-gray-600">Our support team is here to help</p>
                            <Link to={"/contact"}>

                                <button type="button " className="h-10 border-1 border-green-700 rounded-lg p-2 text-green-700 mt-3 "> <i className="fa-regular fa-headphones"></i> Contact Support</button>
                            </Link>
                        </span>

                    </div>
                </div>

                <div className="bg-green-100 shadow-[1px_1px_2px_black] rounded-lg m-5 ">
                    <img src={wasteToValue} alt="" className="w-full rounded-xl"/>
                </div>
            </div>
        </div>
    );
}
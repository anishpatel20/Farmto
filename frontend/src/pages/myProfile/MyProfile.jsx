import { useEffect, useState } from "react";
import { getProfile } from "../../api/userApi";
import { useNavigate } from "react-router-dom";
import defualt_image from '../../assets/user_default.avif'
import { Link } from "react-router-dom";


const MyProfile = () => {

    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchProfile();
    }, []);

    const fetchProfile = async () => {
        try {
            const data = await getProfile();
            console.log(data);
            setUser(data.user);
        } catch (error) {
            console.error(error);
        } finally {
            setLoading(false);
        }
    };

    if (loading) {
        return (
            <div className="text-center py-20">
                Loading...
            </div>
        );
    }

    return (
        <div className="max-w-4xl mx-auto py-10 px-4">
            <title>My Profile - FarmTo</title>

            <div className="bg-white rounded-xl shadow-lg shadow-green-700 p-8">

                <div className="flex flex-col items-center">

                    <img
                        src={
                            user.profileImage?.url ||
                            defualt_image
                        }
                        alt={user.name}
                        className="w-32 h-32 rounded-full object-cover border-4 border-green-500"
                    />

                    <h2 className="text-2xl font-bold mt-4">
                        {user.name}
                    </h2>

                    <p className="text-gray-500 capitalize">
                        {user.role}
                    </p>

                    <p className="text-sm text-gray-400 mt-2">
                        Joined {new Date(user.createdAt).toLocaleDateString()}
                    </p>

                </div>

                <div className="grid md:grid-cols-2 gap-6 mt-10">

                    <div>
                        <label className="font-semibold">
                            Email
                        </label>

                        <p>{user.email}</p>
                    </div>

                    <div>
                        <label className="font-semibold">
                            Phone
                        </label>

                        <p>{user.phone || "-"}</p>
                    </div>

                    <div className="md:col-span-2">

                        <label className="font-semibold">
                            Address
                        </label>

                        <p>{user.address || "-"}</p>

                    </div>

                    <div>
                        <label className="font-semibold">
                            City
                        </label>

                        <p>{user.city || "-"}</p>
                    </div>

                    <div>
                        <label className="font-semibold">
                            State
                        </label>

                        <p>{user.state || "-"}</p>
                    </div>

                    <div>
                        <label className="font-semibold">
                            Pincode
                        </label>

                        <p>{user.pincode || "-"}</p>
                    </div>

                </div>

            </div>

            <div className="mt-10 flex justify-end gap-10">

                <Link
                    to="/profile/change-password"
                    className="bg-orange-500 hover:bg-orange-600 text-white px-5 py-2 rounded-lg transition"
                >
                    Change Password
                </Link>
                
                <Link
                    to="/profile/edit"
                    className="bg-green-600 hover:bg-green-700 text-white px-6 py-2 rounded-lg transition"
                >
                    Edit Profile
                </Link>
            </div>

        </div>
    );
};

export default MyProfile;
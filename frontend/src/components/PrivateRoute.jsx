import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useToast } from "../context/ToastContext";
import { useEffect } from "react";


const PrivateRoute = ({ children, role }) => {
    const { user, loading } = useAuth();
    const { showToast } = useToast();


    //after render all , this useEffect will execute
    useEffect(() => {

        if (!loading && user && role && user.role !== role) {

            showToast(
                "This page is only available for farmers/Sellers.",
                "error"
            );
        }
    }, [loading, user, role]);


    if (loading) {
        return <h2>Loading...</h2>;
    }


    if (!user) {
        showToast(
                "Do login first",
                "error"
            );
        return <Navigate to="/auth/login" />;
    }


    //     <PrivateRoute role="farmer">
    //         {
    //             name:"Anish",
    //         role:"farmer"
    //          }

    //         "farmer" !== "farmer"  
    

    if (role && user.role !== role) {
        return <Navigate to="/" />;
    }


    return children;
}

export default PrivateRoute;
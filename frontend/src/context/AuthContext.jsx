import { createContext, useContext, useEffect, useState } from "react";
import api from "../api/axios";

// creating a global storage box.
const AuthContext = createContext();

export const AuthProvider = ({ children }) => {

    // children means: Everything inside <AuthProvider> can access authentication.
    // <AuthProvider>
    // <App/>
    // </AuthProvider>


    const [user, setUser] = useState(null);  // inside this user data will store, owner ir current user , ant that is access globally
    const [loading, setLoading] = useState(true);

    // console.log(user);      // for testing 

    // Runs once when the app starts.
    useEffect(() => {
        checkAuth();
    }, []);


    const checkAuth = async () => {
        try {
            const response = await api.get("/auth/me");
            setUser(response.data.user); // user data come form bakend and store into the setUser
        }
        catch (error) {
            setUser(null);
        }
        finally {
            setLoading(false);
        }
    };

    //Login api
    const login = async (credentials) => {
        const response = await api.post("/auth/login", credentials);
        setUser(response.data.user);
        return response.data;
    };


    //Logout APi 
    const logout = async () => {
        try 
        {
            await api.post("/auth/logout");
        }

        catch (error) 
        {
            console.error("Logout request failed:", error);
        } 
        
        finally 
        {
            setUser(null);
        }
    };




    return (

        // This makes these values available everywhere Globally.
        <AuthContext.Provider
            // this are the value stored into: const AuthContext = createContext();
            value={{
                user,
                login,
                logout,
                setUser,
                loading,
                checkAuth,
            }}
        >
            {children}
        </AuthContext.Provider>

    );
};

export function useAuth() {
    return useContext(AuthContext);
}
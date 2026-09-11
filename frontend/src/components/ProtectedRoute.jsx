import axios from "axios";
import React, { useEffect, useState } from "react";
import { Navigate } from "react-router-dom";

const ProtectedRoute = ({ children }) => {

    const [isAuth, setIsAuth] = useState(null);

    useEffect(() => {

        async function isUserLogin() {
            try {
                const res = await axios.get(
                    "http://localhost:500/check-login",
                    {
                        withCredentials: true,
                    }
                );

                console.log(res.data);

                if (res.data.success) {
                    setIsAuth(true);
                } else {
                    setIsAuth(false);
                }

            } catch (error) {
                console.log(error);
                setIsAuth(false);
            }
        }

        isUserLogin();

    }, []);

    if (isAuth === null) {
        return <h2>Loading...</h2>;
    }

    return isAuth ? children : <Navigate to="/login" replace />;
};

export default ProtectedRoute;
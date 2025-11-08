import Cookies from "js-cookie"
// import type { ReactNode } from "react";
import { Navigate, Outlet } from "react-router-dom";
const PrivateRoute = () => {
    const token = Cookies.get("token");
    console.log(token);
    if (!token) {
      return <Navigate to="/login" />;
    }
  return (
    <Outlet/>
  )
}

export default PrivateRoute

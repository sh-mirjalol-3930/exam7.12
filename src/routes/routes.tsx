import { createBrowserRouter } from "react-router-dom";
import Dashboard from "../pages/dashboard/Dashboard";
import LoginPage from "../pages/loginPage/LoginPage";
import PrivateRoute from "./private-route/PrivateRoute";
import Managers from "../components/managers/Managers";
import Admins from "../components/admins/Admins";
import Teachers from "../components/teachers/Teachers";
import Students from "../components/students/Students";
import MainLayout from "../pages/layout/MainLayout";
import Groups from "../components/groups/Groups";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <PrivateRoute />, 
    children: [
      {
        element: <MainLayout />,
        children: [
          { 
            index: true,
            element: <Dashboard /> 
          },
          { 
            path: "managers", 
            element: <Managers /> 
          },
          { 
            path: "admins", 
            element: <Admins /> 
          },
          { 
            path: "teachers", 
            element: <Teachers /> 
          },
          { 
            path: "students", 
            element: <Students /> 
          },
          { 
            path: "groups", 
            element: <Groups /> 
          },
        ],
      },
    ],
  },
  {
    path: "/login",
    element: <LoginPage />,
  },
]);

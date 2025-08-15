import "./index.css";

import { store } from "./store/auth-store";

import Homepage from "./pages/Homepage";
import SignUp from "./pages/SignUp";
import Login from "./pages/Login";
import ForgotPassword from "./pages/ForgotPassword";
import Home from "./pages/Home";
import PropertyDetails from "./pages/PropertyDetails";
import RequestDetails from "./pages/RequestDetails";
import Inspection from "./pages/Inspection";
import Inspections from "./pages/Inspections";
import RescheduleInspection from "./pages/RescheduleInspection";
import Request from "./pages/Request";
import Report from "./pages/Report";
import CreateReport from "./pages/CreateReport";
import InspectorRequest from "./pages/InspectorRequest";
import Profile from "./pages/Profile";
import Account from "./pages/Account";
import Layout from "./components/Layout";
import InspectorLayout from "./components/InspectorLayout";
import AdminLayout from "./components/AdminLayout";
import AdminDashboard from "./pages/AdminDashboard";
import Dashboard from "./pages/Dashboard";
import Payment from "./pages/Payment";
import Users from "./pages/Users";
import AddNewUser from "./pages/AddNewUser";
import AddNewInspector from "./pages/AddNewInspector";
import Inspector from "./pages/Inspector";
import UpdatePassword from "./pages/UpdatePassword";
import ViewPdf from "./pages/ViewPdf";
import ViewReportPDF from "./pages/ViewReportPDF";
import TermsandConditions from "./pages/TermsandConditions";
import { createRoot } from "react-dom/client";

import { createBrowserRouter, RouterProvider } from "react-router-dom";

import { GoogleOAuthProvider } from "@react-oauth/google";

import { UserProvider } from "./context/UserContext";

import AuthProvider from "react-auth-kit";
import AuthOutlet from "@auth-kit/react-router/AuthOutlet";

const router = createBrowserRouter([
  {
    path: "/",
    element: <Homepage />,
  },
  {
    element: <AuthOutlet fallbackPath="/login" />,
    children: [
      {
        element: <AdminLayout />,
        children: [
          {
            path: "/dashboard/admin",
            element: <AdminDashboard />,
          },
          {
            path: "/payments",
            element: <Payment />,
          },
          {
            path: "/inspections",
            element: <Inspections />,
          },
          {
            path: "/users",
            element: <Users />,
          },
          {
            path: "/user/add",
            element: <AddNewUser />,
          },
          {
            path: "/inspectors",
            element: <Inspector />,
          },
          {
            path: "/inspector/add",
            element: <AddNewInspector />,
          },
        ],
      },
      {
        element: <InspectorLayout />,
        children: [
          {
            path: "/dashboard",
            element: <Dashboard />,
          },
          {
            path: "/request",
            element: <InspectorRequest />,
          },
          {
            path: "/report",
            element: <Report />,
          },
          {
            path: "/report/create",
            element: <CreateReport />,
          },
          {
            path: "/account",
            element: <Account />,
          },
        ],
      },
      {
        element: <Layout />,
        children: [
          // {
          //   path: "/dashboard",
          //   element: <Dashboard />,
          // },
          {
            path: "/home",
            element: <Home />,
          },
          {
            path: "/user/request",
            element: <Request />,
          },
          {
            path: "/property/:id",
            element: <PropertyDetails />,
          },
          {
            path: "/inspection",
            element: <Inspection />,
          },
          {
            path: "/reschedule",
            element: <RescheduleInspection />,
          },
          {
            path: "/inspection/property/:id",
            element: <RequestDetails />,
          },
          {
            path: "/profile",
            element: <Profile />,
          },
          {
            path: "/update-password",
            element: <UpdatePassword />,
          },
        ],
      },
      {
        path: "/report/view/:id",
        element: <ViewPdf />,
      },
      {
        path: "/report/download/:id",
        element: <ViewReportPDF />,
      },
    ],
  },
  {
    path: "/signup",
    element: <SignUp />,
  },
  {
    path: "/login",
    element: <Login />,
  },
  {
    path: "/forgotpassword",
    element: <ForgotPassword />,
  },
  {
    path: "/terms-and-conditions",
    element: <TermsandConditions />,
  },
]);

createRoot(document.getElementById("root") as HTMLElement).render(
  <AuthProvider store={store}>
    <GoogleOAuthProvider clientId="484079181130-ncuden0c8jca88ch03dmdf6m8a1dj1bf.apps.googleusercontent.com">
      <UserProvider>
        <RouterProvider router={router} />
      </UserProvider>
    </GoogleOAuthProvider>
  </AuthProvider>
);

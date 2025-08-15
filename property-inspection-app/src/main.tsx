import "./index.css";

import { Suspense } from "react";
import { store } from "./store/auth-store";
import Loader from "./components/Loader";

import Homepage from "./pages/Homepage";
import SignUp from "./pages/SignUp";
import Login from "./pages/Login";
import ForgotPassword from "./pages/ForgotPassword";
import Home from "./pages/Home";
import PropertyDetails from "./pages/PropertyDetails";
import InspectedProperties from "./pages/InspectedProperties";
import TotalProperties from "./pages/TotalProperties";
import Properties from "./pages/Properties";
import RequestDetails from "./pages/RequestDetails";
import Inspection from "./pages/Inspection";
import Inspections from "./pages/Inspections";
import CompletedInspections from "./pages/CompletedInspections";
import UpcomingInspections from "./pages/UpcomingInspections";
import RejectedInspections from "./pages/RejectedInspections";
import Request from "./pages/Request";
import Report from "./pages/Report";
import CreateReport from "./pages/CreateReport";
import InspectorRequest from "./pages/InspectorRequest";
import InspectorPayments from "./pages/InspectorPayments";
import Profile from "./pages/Profile";
import Account from "./pages/Account";
import Layout from "./components/Layout";
import InspectorLayout from "./components/InspectorLayout";
import AdminLayout from "./components/AdminLayout";
import AdminDashboard from "./pages/AdminDashboard";
import Reports from "./pages/Reports";
import ReportEdit from "./pages/ReportEdit";
import ReportView from "./pages/ReportView";
import Dashboard from "./pages/Dashboard";
import Payment from "./pages/Payment";
import Users from "./pages/Users";
import AddNewUser from "./pages/AddNewUser";
import AddNewInspector from "./pages/AddNewInspector";
import AddCategory from "./pages/AddCategory";
import Inspector from "./pages/Inspector";
import UpdatePassword from "./pages/UpdatePassword";
import ViewReportPDF from "./pages/ViewReportPDF";
import TermsandConditions from "./pages/TermsandConditions";
import PaymentSuccessful from "./pages/PaymentSuccessful";
import UserPayments from "./pages/UserPayments";
import { createRoot } from "react-dom/client";

import { createBrowserRouter, RouterProvider } from "react-router-dom";

import { UserProvider } from "./context/UserContext";

import AuthProvider from "react-auth-kit";
import AuthOutlet from "@auth-kit/react-router/AuthOutlet";
import AddProperty from "./pages/AddProperty";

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
            path: "/admin/dashboard",
            element: <AdminDashboard />,
          },
          {
            path: "/properties",
            element: <Properties />,
          },
          {
            path: "/admin/reports",
            element: <Reports />,
          },
          {
            path: "/admin/reports/report/edit/:id",
            element: <ReportEdit />,
          },
          {
            path: "/admin/reports/report/view/:id",
            element: <ReportView />,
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
            path: "/inspections/completed-inspections",
            element: <CompletedInspections />,
          },
          {
            path: "/inspections/upcoming-inspections",
            element: <UpcomingInspections />,
          },
          {
            path: "/inspections/rejected-inspections",
            element: <RejectedInspections />,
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
            path: "/inspections/category/add",
            element: <AddCategory />,
          },
          {
            path: "/property/category/add",
            element: <AddProperty />,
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
            path: "/inspector/payments",
            element: <InspectorPayments />,
          },
          {
            path: "/report/create",
            element: <CreateReport />,
          },
          {
            path: "/report/view/:id",
            element: <ViewReportPDF />,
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
            path: "/properties/inspected-properties",
            element: <InspectedProperties />,
          },
          {
            path: "/properties/total-properties",
            element: <TotalProperties />,
          },
          {
            path: "/user/payments",
            element: <UserPayments />,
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
          {
            path: "/user/payment-successful",
            element: <PaymentSuccessful />,
          },
        ],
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
    <UserProvider>
      <Suspense fallback={<Loader />}>
        <RouterProvider router={router} />
      </Suspense>
    </UserProvider>
  </AuthProvider>
);

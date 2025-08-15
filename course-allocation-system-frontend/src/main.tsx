import React from "react";
import ReactDOM from "react-dom/client";
import "./index.css";

import Login from "./pages/Login.tsx";
import ForgotPassword from "./pages/ForgotPassword.tsx";
import Dashboard from "./pages/Dashboard.tsx";
import Courses from "./pages/Courses.tsx";
import Lecturers from "./pages/Lecturers.tsx";
import Register from "./pages/Register.tsx";
import EditCourse from "./pages/EditCourse.tsx";

import { createBrowserRouter, RouterProvider } from "react-router-dom";
import AuthProvider from "react-auth-kit";
import AuthOutlet from "@auth-kit/react-router/AuthOutlet";
import { store } from "./store/authStore.ts";

const router = createBrowserRouter([
  {
    element: <AuthOutlet fallbackPath="/" />,
    children: [
      {
        path: "/dashboard",
        element: <Dashboard />,
      },
      {
        path: "/courses",
        element: <Courses />,
      },
      {
        path: "/courses/course/:id/edit",
        element: <EditCourse />,
      },
    ],
  },
  {
    path: "/",
    element: <Login />,
  },
  {
    path: "/lecturer/register",
    element: <Register />,
  },
  {
    path: "/lecturers",
    element: <Lecturers />,
  },
  {
    path: "/forgotpassword",
    element: <ForgotPassword />,
  },
]);

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <AuthProvider store={store}>
      <RouterProvider router={router} />
    </AuthProvider>
  </React.StrictMode>
);

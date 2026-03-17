import React from "react";
import { Outlet, useNavigate, Navigate, Link } from "react-router-dom";
import { useAuth } from "../context/authProvider";
import { logoutService } from "../services/authService";

function Layout() {
  const { logoutAuth, isAuthenticated, loading, user } = useAuth();

  const adminItems = [
    { text: "Dashboard", path: "/admin" },
    { text: "Users", path: "/admin/users" },
  ];

  const patientItems = [
    { text: "Dashboard", path: "/patient" },
    { text: "My Appointments", path: "/patient/appointments" },
    { text: "Book Appointment", path: "/patient/book" }, 
    { text: "My Prescriptions", path: "/patient/prescriptions" },
    {text : "My Reports", path: "/patient/reports"}
  ];

  const doctorItems = [
    { text: "Queue", path: "/doctor" },
    // { text: "Add Prescription", path: "/doctor/prescriptions" },
    // { text: "Add report", path: "/doctor/reports" },

  ];

  const items =
    user?.role === "admin"
      ? adminItems
      : user?.role === "patient"
        ? patientItems
        : user?.role === "doctor"
          ? doctorItems
          : [];

  const navigate = useNavigate();

  const handleLogout = () => {
    logoutService();
    logoutAuth();
    navigate("/login");
  };

  if (loading) return <div>Loading...</div>;
  if (!isAuthenticated) return <Navigate to="/login" replace />;

  return (
    <>
      <nav className="navbar navbar-expand-lg bg-body-tertiary">
        <div className="container-fluid">
          <Link
            className="navbar-brand"
            to={user?.role === "admin" ? "/admin" : user?.role === "doctor" ? "/doctor" : "/patient"}
          >
            {user?.name} ({user?.role})
          </Link>

          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarNav"
          >
            <span className="navbar-toggler-icon"></span>
          </button>

          <div className="collapse navbar-collapse" id="navbarNav">
            <ul className="navbar-nav me-auto mb-2 mb-lg-0">
              {items.map((item, index) => (
                <li className="nav-item" key={index}>
                  <Link className="nav-link" to={item.path}>
                    {item.text}
                  </Link>
                </li>
              ))}
            </ul>

            <button className="btn btn-danger" onClick={handleLogout}>
              Logout
            </button>
          </div>
        </div>
      </nav>
      <Outlet />
    </>
  );
}

export default Layout;

import { useState } from "react";
import Login from "./pages/login";
import { BrowserRouter, Routes, Route, useNavigate } from "react-router-dom";
import Layout from "./components/layout";
import Dashboard from "./pages/Dashboard";
import { AuthProvider } from "./context/authProvider";
import ProtectedRoute from "./components/ProtectedRoute";
import Users from "./pages/Users";

import PatientDashboard from "./pages/PatientDashboard";
import BookAppointment from "./pages/BookAppointment";
import Appointments from "./pages/Appointments";
import AppointmentDetail from "./pages/AppointmentDetail";
import MyPrescription from "./pages/MyPrescription";
import MyReports from "./pages/MyReports";
import DoctorDashboard from "./pages/DoctorDashboard";
import AddPrescription from "./pages/AddPrescription";
import AddReport from "./pages/AddReport";
import Queue from "./pages/Queue";



function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/login" element={<Login />} />
          
          <Route
            path="/admin"
            element={
              <ProtectedRoute allowedRoles={["admin"]}>
                <Layout />
              </ProtectedRoute>
            }
          >
            <Route index element={<Dashboard />}></Route>
            <Route path="users" element={<Users />}></Route>
          </Route>

          <Route
            path="/patient"
            element={
              <ProtectedRoute allowedRoles={["patient"]}>
                <Layout />
              </ProtectedRoute>
            }
          >
            <Route index element={<PatientDashboard />} />
            <Route path="book" element={<BookAppointment />} />
            <Route path="appointments" element={<Appointments />} />
            <Route path="appointment/:id" element={<AppointmentDetail />} />
            <Route path="prescriptions" element={<MyPrescription />} />
            <Route path="reports" element={<MyReports />} />
          </Route>

          <Route
            path="/doctor"
            element={
              <ProtectedRoute allowedRoles={["doctor"]}>
                <Layout />
              </ProtectedRoute>
            }
          >
            <Route index element={<Queue />} />
            <Route path="prescription/:id" element={<AddPrescription />} />
            <Route path="reports" element={<AddReport />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;

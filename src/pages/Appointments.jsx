import React, { useEffect, useState } from "react";
import { getAppointmentsService } from "../services/bookappointmentService";
import { Link } from "react-router-dom";

export default function Appointments() {
  const [appointments, setAppointments] = useState([]);

  const fetchAppointments = async () => {
    try {
      const res = await getAppointmentsService();
      setAppointments(res);
    } catch (err) {
      console.log(err.message);
    }
  };

  useEffect(() => {
    fetchAppointments();
  }, []);

  return (
    <div className="container mt-5">
      <div className="card shadow p-4">
        <h4 className="mb-3">My Appointments</h4>

        <table className="table table-bordered table-striped">
          <thead className="table-dark">
            <tr>
              <th>No.</th>
              <th>Appointment Date</th>
              <th>Time Slot</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {appointments.length > 0 ? (
              appointments.map((app, index) => (
                <tr key={app.id}>
                  <td>{index + 1}</td>

                  {/* Format Date */}
                  <td>
                    {new Date(app.appointmentDate).toLocaleDateString()}
                  </td>

                  <td>{app.timeSlot}</td>
                  <td>
                    <span className="badge bg-info text-dark">
                      {app.status}
                    </span>
                  </td>

                  <td>
                    <Link to={`/patient/appointment/${app.id}`}>
                      <button className="btn btn-warning btn-sm">
                      Medicines & Report
                    </button>
                    </Link>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="5" className="text-center">
                  No Appointments Found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
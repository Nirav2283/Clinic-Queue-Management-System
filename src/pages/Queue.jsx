import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getQueueService } from "../services/queueService"; // create this

export default function Queue() {
  const [appointments, setAppointments] = useState([]);

  const fetchAppointments = async () => {
    try {
      const res = await getQueueService();
      setAppointments(res);
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    fetchAppointments();
  }, []);

  return (
    <div className="container mt-5">
      <div className="card shadow p-4">
        <h4 className="mb-3">Queue List</h4>

        <table className="table table-bordered table-striped">
          <thead className="table-dark">
            <tr>
              <th>Token</th>
              <th>Patient Name</th>
              <th>Status</th>
              <th>Appointment ID</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {appointments.length > 0 ? (
              appointments.map((q) => (
                <tr key={q.id}>
                  <td>{q.tokenNumber}</td>
                  <td>{q.patientName || "-"}</td>
                  <td>
                    <span className="badge bg-warning text-dark">
                      {q.status}
                    </span>
                  </td>
                  <td>{q.appointmentId}</td>
                  <td>
                    <Link to={`/doctor/prescription/${q.appointmentId}`}>
                      <button className="btn btn-primary btn-sm">
                        Prescribe
                      </button>
                    </Link>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="5" className="text-center">
                  No Queue Found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
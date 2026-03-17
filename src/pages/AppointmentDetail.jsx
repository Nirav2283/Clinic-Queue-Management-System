import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { getAppointmentDetailService } from "../services/bookappointmentService";

export default function AppointmentDetails() {
  const navigate = useNavigate();
  const {id} = useParams();
  const [appointment, setAppointment] = useState(null);

  const fetchAppointmentDetails = async () => {
    const details = await getAppointmentDetailService(id)
    setAppointment(details);
  }
  useEffect(() => {
    fetchAppointmentDetails();
  }, []);

  if (!appointment) {
    return (
      <div className="container mt-5 text-center">
          <span className="visually-hidden">Loading...</span>
        <p className="mt-2 text-muted">Fetching appointment details...</p>
      </div>
    );
  }

  return (
    <div className="container mt-4">
      
      <h4 className="fw-bold mb-3">Appointment Details</h4>

      <button
        className="btn btn-light border mb-3"
        onClick={() => navigate('/patient/appointments')}
      >
         Back to appointments
      </button>

      <div className="card shadow-sm mb-3">
        <div className="card-body">
          <h5 className="fw-semibold mb-3">Appointment</h5>

          <p className="mb-2">
            <strong>Date:</strong> {new Date(appointment.appointmentDate).toLocaleDateString()} &nbsp;
            <strong>Time:</strong> {appointment.timeSlot}
          </p>

          <p className="mb-0">
            <strong>Patient ID:</strong> {appointment.patientId} &nbsp;
            <strong>Status:</strong>{" "}
            <span className="badge bg-warning text-dark">
              {appointment.status}
            </span>
          </p>
        </div>
      </div>

    
      <div className="card shadow-sm mb-3">
        <div className="card-body">
          <h5 className="fw-semibold mb-2">Medicines (Prescription)</h5>
          <p className="text-muted mb-0">
            {appointment.prescription || "No prescription added for this appointment yet."}
          </p>
        </div>
      </div>

      <div className="card shadow-sm">
        <div className="card-body">
          <h5 className="fw-semibold mb-2">Medical Report</h5>
          <p className="text-muted mb-0">
            {appointment.report || "No report added for this appointment yet."}
          </p>
        </div>
      </div>

    </div>
  );
}
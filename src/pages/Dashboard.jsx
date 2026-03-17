import { useEffect, useState } from "react";
import { useAuth } from "../context/authProvider";
import {api} from "../services/api";

function Dashboard() {
  const [clinicStats, setClinicStats] = useState(null);
  const {user} = useAuth();

  const getDetails = async () => {
    try {
      const details = await api.get("/admin/clinic");
      setClinicStats(details.data);
    } catch (error) {
      console.error("Failed to fetch clinic details", error);
    }
  }

  useEffect(() => {
    getDetails();
  }, []);

  return (
    <div className="container mt-4">
      <div className="card shadow-sm p-4">
        
        <h5 className="fw-bold mb-3">{user.name} Clinic</h5>

        <p className="mb-2">
          <strong>Clinic code:</strong>{" "}
          <span className="badge bg-light text-dark border">
            {user.clinicCode}
          </span>
        </p>


        <p className="text-muted mb-3">
          Share this code with patients, doctors, and receptionists so they can register and join your clinic.
        </p>

        <p className="mb-0">
          <strong>Users:</strong>{" "}
          <span className="badge bg-primary">{clinicStats?.userCount}</span>
          &nbsp;&nbsp;
          <strong>Appointments:</strong> {clinicStats?.appointmentCount}
        </p>

      </div>
    </div>
  );
}

export default Dashboard;
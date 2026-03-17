import React from "react";
import { useNavigate } from "react-router-dom";

export default function MyPrescription() {
  const navigate = useNavigate();

  const prescription = {
    medicines: [
      {
        name: "Paracetamol",
        dosage: "500mg",
        duration: "5 days",
      },
      {
        name: "Azithromycin",
        dosage: "250mg",
        duration: "3 days",
      },
    ],
    notes: "After food",
  };

  return (
    <div className="container mt-4">

      <div className="d-flex justify-content-between align-items-center mb-3">
        <h4 className="fw-bold">Prescription Details</h4>

    
      </div>

      <div className="row">
        {prescription.medicines.length > 0 ? (
          prescription.medicines.map((med, index) => (
            <div className="col-md-6 mb-3" key={index}>
              <div className="card shadow-sm h-100">
                <div className="card-body">

                  <h5 className="fw-semibold mb-2">
                    {med.name}
                  </h5>

                  <p className="mb-1">
                    <strong>Dosage:</strong> {med.dosage}
                  </p>

                  <p className="mb-0">
                    <strong>Duration:</strong> {med.duration}
                  </p>

                </div>
              </div>
            </div>
          ))
        ) : (
          <p className="text-muted">No medicines prescribed.</p>
        )}
      </div>

      {/* Notes */}
      <div className="card shadow-sm mt-3">
        <div className="card-body">
          <h5 className="fw-semibold mb-2">Doctor Notes</h5>

          {prescription.notes ? (
            <p className="mb-0">{prescription.notes}</p>
          ) : (
            <p className="text-muted mb-0">No notes available.</p>
          )}
        </div>
      </div>

    </div>
  );
}
import React from "react";
import { useNavigate } from "react-router-dom";

export default function MyReports() {
  const navigate = useNavigate();

  const prescription = {
    medicines: [
      {
        diagnosis: "static data",
        testRecommended: "data",
        remarks: "static data",
      },
    ],
  };

  return (
    <div className="container mt-4">
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h4 className="fw-bold">Report Details</h4>
      </div>

      <div className="row">
        {prescription.medicines.length > 0 ? (
          prescription.medicines.map((med, index) => (
            <div className="col-md-6 mb-3" key={index}>
              <div className="card shadow-sm h-100">
                <div className="card-body">
                  <h5 className="fw-semibold mb-2">{med.diagnosis}</h5>

                  <p className="mb-1">
                    <strong>Test Recommended:</strong> {med.testRecommended}
                  </p>


                  <p className="mb-0">
                    <strong>Remarks:</strong> {med.remarks}
                  </p>
                </div>
              </div>
            </div>
          ))
        ) : (
          <p className="text-muted">No medicines prescribed.</p>
        )}
      </div>
    </div>
  );
}

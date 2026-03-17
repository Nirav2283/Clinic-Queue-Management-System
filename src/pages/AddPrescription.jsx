import React, { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { addprescription } from "../services/prescriptionService";

export default function AddPrescription() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    medicines: [{ name: "", dosage: "", duration: "" }],
    notes: "",
  });

  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const handleMedicineChange = (index, field, value) => {
    const updated = [...formData.medicines];
    updated[index][field] = value;
    
    setFormData({ ...formData, medicines: updated });
  };

  const addMedicine = () => {
    setFormData({
      ...formData,
      medicines: [
        ...formData.medicines,
        { name: "", dosage: "", duration: "" },
      ],
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage("");
    setError("");

    try {
      const payload = {
        medicines: formData.medicines.map(med => ({
          name: med.name,
          dosage: med.dosage,
          duration: med.duration
        })),
        notes: formData.notes,
      };

      console.log("Submitting:", JSON.stringify(payload, null, 2));

      await addprescription(id, payload);

      setMessage("Prescription saved successfully!");
      setTimeout(() => navigate("/doctor"), 1500);

    } catch (err) {
      console.error(err);
      setError("Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container mt-5">
      <div className="card shadow p-4">

        <h4 className="mb-4">Add Prescription</h4>

        {message && <div className="alert alert-success">{message}</div>}
        {error && <div className="alert alert-danger">{error}</div>}

        <form onSubmit={handleSubmit}>

          <div className="mb-3">
            <label className="form-label">Appointment ID</label>
            <input
              type="text"
              className="form-control"
              value={id}
              disabled
            />
          </div>

          <h5 className="mb-3">Medicines</h5>

          {formData.medicines.map((med, index) => (
            <div className="row mb-3" key={index}>
              <div className="col-md-4">
                <input
                  type="text"
                  className="form-control"
                  placeholder="Name"
                  value={med.name}
                  onChange={(e) =>
                    handleMedicineChange(index, "name", e.target.value)
                  }
                  required
                />
              </div>

              <div className="col-md-4">
                <input
                  type="text"
                  className="form-control"
                  placeholder="Dosage (e.g. 500mg)"
                  value={med.dosage}
                  onChange={(e) =>
                    handleMedicineChange(index, "dosage", e.target.value)
                  }
                  required
                />
              </div>

              <div className="col-md-4">
                <input
                  type="text"
                  className="form-control"
                  placeholder="Duration (e.g. 5 days)"
                  value={med.duration}
                  onChange={(e) =>
                    handleMedicineChange(index, "duration", e.target.value)
                  }
                  required
                />
              </div>
            </div>
          ))}

          
          <button
            type="button"
            className="btn btn-secondary btn-sm mb-3"
            onClick={addMedicine}
          >
            + Add Medicine
          </button>

          <div className="mb-3">
            <label className="form-label">Notes (optional)</label>
            <textarea
              className="form-control"
              rows="3"
              placeholder="e.g. After food"
              value={formData.notes}
              onChange={(e) =>
                setFormData({ ...formData, notes: e.target.value })
              }
            />
          </div>

          <button
            type="submit"
            className="btn btn-dark"
            disabled={loading}
          >
            {loading ? "Saving..." : "Save Prescription"}
          </button>

        </form>
      </div>
    </div>
  );
}
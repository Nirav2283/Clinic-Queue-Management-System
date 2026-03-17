import React, { useState } from "react";
import { bookappointmentService } from "../services/bookappointmentService";

export default function BookAppointment() {
  const [formData, setFormData] = useState({
    appointmentDate: "",
    timeSlot: "",
  });

  const [message, setMessage] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    console.log("Sending Data:", formData);

    const res = await bookappointmentService(formData);

    setMessage("Appointment booked successfully");
    setFormData({ appointmentDate: "", timeSlot: "" });
  };
  return (
    <div className="container mt-5">
      <div className="card shadow-sm p-4">
        <h5 className="mb-4 fw-semibold">Book Appointment</h5>

        {message && <div className="alert alert-info">{message}</div>}

        <form onSubmit={handleSubmit}>
          {/* Date */}
          <div className="mb-3">
            <label className="form-label">Date</label>
            <input
              type="date"
              className="form-control"
              name="appointmentDate"
              value={formData.appointmentDate}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  appointmentDate: e.target.value,
                })
              }
              required
            />
          </div>

          {/* Time Slot */}
          <div className="mb-3">
            <label className="form-label">Time slot</label>
            <select
              className="form-select"
              name="timeSlot"
              value={formData.timeSlot}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  timeSlot: e.target.value,
                })
              }
              required
            >
              <option value="" disabled>
                Select slot
              </option>

              <option value="09:00-09:15">09:00 AM - 09:15 AM</option>
              <option value="09:15-09:30">09:15 AM - 09:30 AM</option>
              <option value="09:30-10:00">09:30 AM - 10:00 AM</option>
              <option value="10:00-10:30">10:00 AM - 10:30 AM</option>
              <option value="10:30-11:00">10:30 AM - 11:00 AM</option>
              <option value="11:00-11:30">11:00 AM - 11:30 AM</option>
              <option value="11:30-12:00">11:30 AM - 12:00 PM</option>
              <option value="12:00-12:30">12:00 PM - 12:30 PM</option>
              <option value="12:30-13:00">12:30 PM - 01:00 PM</option>
              <option value="13:00-13:30">01:00 PM - 01:30 PM</option>
              <option value="13:30-14:00">01:30 PM - 02:00 PM</option>
              <option value="14:00-14:30">02:00 PM - 02:30 PM</option>
              <option value="14:30-15:00">02:30 PM - 03:00 PM</option>
              <option value="15:00-15:30">03:00 PM - 03:30 PM</option>
              <option value="15:30-16:00">03:30 PM - 04:00 PM</option>
              <option value="16:00-16:30">04:00 PM - 04:30 PM</option>
              <option value="16:30-17:00">04:30 PM - 05:00 PM</option>
            </select>
          </div>

          <button type="submit" className="btn btn-primary">
            Book
          </button>
        </form>
      </div>
    </div>
  );
}

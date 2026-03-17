import React from 'react'

export default function DoctorDashboard() {
  return (
    <div>
      <h2 className='m-3 text-primary'>Doctor Dashboard</h2>
      <div className="container mt-4">
        <div className="card shadow-sm p-4">

          <h5 className="fw-bold mb-3"> Welcome, Doctor</h5>

          <p className="text-muted mb-3">
            Use the Navbar to manage your patient queue, add prescriptions, and upload reports.
          </p>
        </div>
      </div>
    </div>
  )
}

import React from 'react'

export default function PatientDashboard() {
  return (
    <div>
      <h2 className='m-3 text-danger'>Patient Dashboard</h2>
      <div className="container mt-4">
        <div className="card shadow-sm p-4">

          <h5 className="fw-bold mb-3"> Welcome</h5>

          <p className="text-muted mb-3">
            use Navbar to navigate through the dashboard. and access your appointments, prescriptions, and medical records.
          </p>


        </div>
      </div>
    </div>
  )
}

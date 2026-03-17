import React, { useEffect, useState } from "react";
import { addUserService, getAllUsersService } from "../services/userService";

function Users() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    role: "receptionist",
    phone: "",
  });

  const [users, setUsers] = useState([]);
  const [message, setMessage] = useState("");


  const fetchUsers = async () => {
    try {
      const res = await getAllUsersService();
      setUsers(res);
      console.log(res);
    } catch (err) {
      console.log(err.message);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");

    try {
      await addUserService(formData);
      
      setFormData({
        name: "",
        email: "",
        password: "",
        role: "receptionist",
        phone: "",
      });

      setMessage("User added successfully");

      fetchUsers(); 
    } catch (err) {
      setMessage(err.message);
    }
  };

  return (
    <div className="container mt-4">
      
      <div className="card shadow p-4 mb-4">
        <h4 className="mb-3">Add User</h4>

        {message && <div className="alert alert-info">{message}</div>}

        <form onSubmit={handleSubmit}  className="row g-3">
          <div className="col-md-4">
            <input
              type="text"
              className="form-control"
              name="name"
              value={formData.name}
              onChange={(e)=> setFormData({ ...formData, name: e.target.value })}
              placeholder="Name"
              required
            />
          </div>

          <div className="col-md-4">
            <input
              type="email"
              className="form-control"
              name="email"
              value={formData.email}
              onChange={(e)=> setFormData({ ...formData, email: e.target.value })}
              placeholder="Email"
              required
            />
          </div>

          <div className="col-md-4">
            <input
              type="text"
              className="form-control"
              name="password"
              value={formData.password}
              onChange={(e)=> setFormData({ ...formData, password: e.target.value })}
              placeholder="Password"
              required
            />
          </div>

          <div className="col-md-3">
            <select
              className="form-select"
              name="role"
              value={formData.role}
              onChange={(e)=> setFormData({ ...formData, role: e.target.value })}
            >
              <option value="admin">Admin</option>
              <option value="doctor">Doctor</option>
              <option value="receptionist">Receptionist</option>
              <option value="patient">Patient</option>
            </select>
          </div>

          <div className="col-md-3">
            <input
              type="text"
              className="form-control"
              name="phone"
              value={formData.phone}
              onChange={(e)=> setFormData({ ...formData, phone: e.target.value })}
              placeholder="Phone"
              required
            />
          </div>

          <div className="col-md-3">
            <button className="btn btn-primary w-100">
              Add User
            </button>
          </div>
        </form>
      </div>

      <div className="card shadow p-4">
        <h4 className="mb-3">User List</h4>

        <table className="table table-bordered table-striped">
          <thead className="table-dark">
            <tr>
              <th>No.</th>
              <th>Name</th>
              <th>Email</th>
              <th>Role</th>
              <th>Phone</th>
            </tr>
          </thead>

          <tbody>
            {users.length > 0 ? (
              users.map((user, index) => (
                <tr key={user.id}>
                  <td>{index + 1}</td>
                  <td>{user.name}</td>
                  <td>{user.email}</td>
                  <td>{user.role}</td>
                  <td>{user.phone}</td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="5" className="text-center">
                  No users found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default Users;
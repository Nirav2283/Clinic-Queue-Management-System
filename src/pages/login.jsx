import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { loginService, getCurrentUser } from "../services/authService";
import { useAuth } from "../context/authProvider";


function Login() {
  const [data, setData] = useState({
    email: "",
    password: "",
  });
  const [error , setError] = useState("");


  const navigate = useNavigate();
  const { loginAuth ,user } = useAuth();


  const handleSubmit = async (e) => {
  e.preventDefault();
    try {
      const resdata = await loginService(data);
      if (resdata === 200) {
        const curruser = getCurrentUser();
        loginAuth(curruser);
        if (curruser.role === "admin") {
          navigate("/admin");
        } else if (curruser.role === "patient") {
          navigate("/patient");
        } 
        else if (curruser.role === "doctor") {
          navigate("/doctor");
        }
        else {
          navigate("/");
        }
      } else {
        setError("Login failed. Please check your credentials and try again.");
      }

    } catch (err) {
      setError("Login failed. Please check your credentials and try again.");
    }
  };

  return (
    <div className="container d-flex justify-content-center align-items-center vh-100">
      <div className="card shadow p-4" style={{ width: "350px" }}>
        <h3 className="text-center mb-3">Login</h3>

        <form onSubmit={handleSubmit}>

          {error && <div className="alert alert-danger">{error}</div>}
         
          <div className="mb-3">
            <label className="form-label">Email address</label>
            <input
              type="email"
              className="form-control"
              name="email"
              value={data.email}
              onChange={(e)=>setData({...data, email: e.target.value})}
              placeholder="Enter email"
              required
            />
          </div>

          <div className="mb-3">
            <label className="form-label">Password</label>
            <input
              type="password"
              className="form-control"
              name="password"
              value={data.password}
              onChange={(e)=>setData({...data, password: e.target.value})}
              placeholder="Enter password"
              required
            />
          </div>

          <button type="submit" className="btn btn-primary w-100">
            Login
          </button>
        </form>
      </div>
    </div>
  );
}

export default Login;
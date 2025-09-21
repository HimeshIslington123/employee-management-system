import React, { useState } from "react";
import axios from "axios";
import { Navigate, useNavigate } from "react-router-dom";

const Form = () => {
  const navigate=useNavigate();
  const [user, setUser] = useState({
    name: "",
    email: "",
    password: "",
  });

  const [error, setError] = useState("");
  const [msg, setMsg] = useState("");
  const [formMode, setFormMode] = useState("register"); // "register" or "login"

  // Validation function
  const validateForm = () => {
    if (formMode === "register") {
      if (!user.name) {
        setError("Name cannot be empty");
        return false;
      }
      const nameRegex = /^[a-zA-Z\s]+$/;
      if (!nameRegex.test(user.name)) {
        setError("Name should contain only letters");
        return false;
      }
    }

    if (!user.email) {
      setError("Email cannot be empty");
      return false;
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(user.email)) {
      setError("Enter a valid email");
      return false;
    }

    if (!user.password) {
      setError("Password cannot be empty");
      return false;
    }

    setError("");
    return true;
  };

  // Handle form submission
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validateForm()) return;

    try {
      if (formMode === "register") {
        const res = await axios.post("http://localhost:4000/registeruser", user);
        setMsg(res.data.message);
        setUser({ name: "", email: "", password: "" });
        
      } else {
        const res = await axios.post("http://localhost:4000/loginuser", user);
        setMsg(res.data.message);
        setUser({ email: "", password: "" });
        navigate("/home");
      }
    } catch (err) {
      setError(err.response?.data?.message || "Something went wrong");
    }
  };

  // Handle input changes
  const handleChange = (e) => {
    const { name, value } = e.target;
    setUser((prev) => ({ ...prev, [name]: value }));
  };

  return (
    <div className="d-flex flex-column justify-content-center align-items-center vh-100 bg-light">
      {/* Success Message */}

      
      {msg && (
        <div className="toast mb-3 bg-success show text-white border-0">
          <div className="d-flex">
            <div className="toast-body">{msg}</div>
            <button
              type="button"
              className="btn-close btn-close-white me-2 m-auto"
              onClick={() => setMsg("")}
              aria-label="Close"
            ></button>
          </div>
        </div>
      )}

      {/* Error Message */}
      {error && (
        <div className="toast mb-3 bg-danger show text-white border-0">
          <div className="d-flex">
            <div className="toast-body">{error}</div>
            <button
              type="button"
              className="btn-close btn-close-white me-2 m-auto"
              onClick={() => setError("")}
              aria-label="Close"
            ></button>
          </div>
        </div>
      )}

      <form
        onSubmit={handleSubmit}
        className="p-5 bg-white rounded shadow"
        style={{ minWidth: "300px" }}
      >
        {/* Name field only in register mode */}
        {formMode === "register" && (
          <div className="mb-3">
            <label htmlFor="name" className="form-label">
              Name
            </label>
            <input
              type="text"
              className="form-control"
              id="name"
              name="name"
              value={user.name}
              onChange={handleChange}
            />
          </div>
        )}

        <div className="mb-3">
          <label htmlFor="email" className="form-label">
            Email
          </label>
          <input
            type="email"
            className="form-control"
            id="email"
            name="email"
            value={user.email}
            onChange={handleChange}
          />
        </div>

        <div className="mb-3">
          <label htmlFor="password" className="form-label">
            Password
          </label>
          <input
            type="password"
            className="form-control"
            id="password"
            name="password"
            value={user.password}
            onChange={handleChange}
          />
        </div>

        <button type="submit" className="btn btn-success w-100 mb-3">
          {formMode === "register" ? "Register" : "Login"}
        </button>

        {/* Toggle between login/register */}
        {formMode === "register" ? (
          <p className="text-center">
            Already have an account?{" "}
            <button
              type="button"
              className="btn btn-link p-0"
              onClick={() => setFormMode("login")}
            >
              Login here
            </button>
          </p>
        ) : (
          <p className="text-center">
            No account?{" "}
            <button
              type="button"
              className="btn btn-link p-0"
              onClick={() => setFormMode("register")}
            >
              Register here
            </button>
          </p>
        )}
      </form>
    </div>
  );
};

export default Form;

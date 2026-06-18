import { useState } from "react";
import axios from "axios";
import { Link, useNavigate } from "react-router-dom";
import "./Login.css";


function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      const response = await axios.post(
        "http://localhost:7000/api/login",
        {
          email,
          password,
        }
      );

      localStorage.setItem("token", response.data.token);

      alert(response.data.message);

      navigate("/dashboard");
    } catch (error) {
      alert(error.response?.data?.message || "Login failed");
    }
  };

  return (
    <div className="login-container">
      <div className="container-fluid h-100">
        <div className="row h-100">

          {/* Left Side */}
          <div className="col-lg-7 d-none d-lg-flex left-panel">
            <div className="overlay">
              <div className="text-white text-center">
                <h1 className="display-4 fw-bold">
                  Inventory Management System
                </h1>
                <p className="lead">
                  Manage products, stock, sales and reports efficiently.
                </p>
              </div>
            </div>
          </div>

          {/* Right Side */}
          <div className="col-lg-5 d-flex align-items-center justify-content-center">
            <div className="login-card">

              <h2 className="text-center fw-bold mb-4">
                Welcome Back
              </h2>

              <form onSubmit={handleLogin}>
                <div className="mb-3">
                  <label className="form-label">
                    Email Address
                  </label>
                  <input
                    type="email"
                    className="form-control form-control-lg"
                    placeholder="Enter email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                  />
                </div>

                <div className="mb-4">
                  <label className="form-label">
                    Password
                  </label>
                  <input
                    type="password"
                    className="form-control form-control-lg"
                    placeholder="Enter password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                  />
                </div>

                <button
                  type="submit"
                  className="btn btn-primary btn-lg w-100"
                >
                  Login
                </button>
              </form>

              <p className="text-center mt-4">
                Don't have an account?{" "}
                <Link
                  to="/register"
                  className="text-decoration-none fw-bold"
                >
                  Register
                </Link>
              </p>

            </div>
          </div>

        </div>
      </div>
    </div>
  );
}

export default Login;
import { useState } from "react";
import axios from "axios";
import { Link, useNavigate } from "react-router-dom";


function Register() {
  const [fullname, setFullname] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const navigate = useNavigate();

  const handleRegister = async (e) => {
    e.preventDefault();

    try {
      const response = await axios.post(
        "http://localhost:7000/api/register",
        {
          fullname,
          email,
          password,
        }
      );

      alert(response.data.message);

      setFullname("");
      setEmail("");
      setPassword("");

      navigate("/");
    } catch (error) {
      alert(
        error.response?.data?.message ||
        "Registration failed"
      );
    }
  };

  return (
    <div className="register-container">
      <div className="container-fluid h-100">
        <div className="row h-100">

          {/* Left Side */}
          <div className="col-lg-7 d-none d-lg-flex register-left-panel">
            <div className="overlay">
              <div className="text-white text-center">
              <h2 className="text-center fw-bold">
  Create Account
</h2>

<p className="text-center text-light mb-4">
  Start managing your inventory smarter.
</p>
              </div>
            </div>
          </div>

          {/* Right Side */}
          <div className="col-lg-5 d-flex align-items-center justify-content-center">
            <div className="register-card">

              <h2 className="text-center fw-bold mb-4">
                Register
              </h2>

              <form onSubmit={handleRegister}>

                <div className="mb-3">
                  <label className="form-label">
                    Full Name
                  </label>
                  <input
                    type="text"
                    className="form-control form-control-lg"
                    placeholder="Enter full name"
                    value={fullname}
                    onChange={(e) =>
                      setFullname(e.target.value)
                    }
                    required
                  />
                </div>

                <div className="mb-3">
                  <label className="form-label">
                    Email Address
                  </label>
                  <input
                    type="email"
                    className="form-control form-control-lg"
                    placeholder="Enter email"
                    value={email}
                    onChange={(e) =>
                      setEmail(e.target.value)
                    }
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
                    placeholder="Create password"
                    value={password}
                    onChange={(e) =>
                      setPassword(e.target.value)
                    }
                    required
                  />
                </div>

                <button
                  type="submit"
                  className="btn btn-success btn-lg w-100"
                >
                  Create Account
                </button>

              </form>

              <p className="text-center mt-4">
                Already have an account?{" "}
                <Link
                  to="/"
                  className="text-decoration-none fw-bold"
                >
                  Login
                </Link>
              </p>

            </div>
          </div>

        </div>
      </div>
    </div>
  );
}

export default Register;
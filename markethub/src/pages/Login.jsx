import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";

function Login() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [message, setMessage] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await axios.post(
        "http://localhost:5000/api/auth/login",
        {
          email,
          password,
        }
      );

      // Save Token
      localStorage.setItem("token", res.data.token);

      // Save User
      localStorage.setItem(
        "user",
        JSON.stringify(res.data.user)
      );

      alert(res.data.message);

      navigate("/profile");

    } catch (err) {

      setMessage(
        err.response?.data?.message ||
        "Login Failed"
      );

    }
  };

  return (
    <div className="container py-5">

      <div className="row justify-content-center">

        <div className="col-lg-5">

          <div className="card shadow border-0 rounded-4">

            <div className="card-body p-5">

              <h2 className="text-center fw-bold mb-4">
                Welcome Back
              </h2>

              <p className="text-center text-muted mb-4">
                Login to your account
              </p>

              {message && (
                <div className="alert alert-danger">
                  {message}
                </div>
              )}

              <form onSubmit={handleSubmit}>

                <div className="mb-3">

                  <label className="form-label">
                    Email
                  </label>

                  <input
                    type="email"
                    className="form-control"
                    placeholder="Enter your email"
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
                    className="form-control"
                    placeholder="Enter your password"
                    value={password}
                    onChange={(e) =>
                      setPassword(e.target.value)
                    }
                    required
                  />

                </div>

                <button
                  className="btn text-white w-100"
                  style={{ backgroundColor: "#d63384" }}
                  type="submit"
                >
                  Login
                </button>

              </form>

              <div className="text-center mt-4">

                <p>
                  Don't have an account?{" "}
                  <Link
                    to="/register"
                    style={{ color: "#d63384", fontWeight: "bold" }}
                  >
                    Register
                  </Link>
                </p>

                <Link
                  to="/"
                  className="text-decoration-none"
                  style={{ color: "#d63384" }}
                >
                  ← Back to Home
                </Link>

              </div>

            </div>

          </div>

        </div>

      </div>

    </div>
  );
}

export default Login;
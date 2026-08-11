import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import {
  FaUser,
  FaEnvelope,
  FaUserTag,
  FaCalendarAlt,
  FaEdit,
  FaSave,
  FaSignOutAlt,
  FaUserCircle,
} from "react-icons/fa";

function Profile() {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [edit, setEdit] = useState(false);

  const [form, setForm] = useState({
    name: "",
    email: "",
  });

  const token = localStorage.getItem("token");

  useEffect(() => {
    getProfile();
  }, []);

  const getProfile = async () => {
    try {
      const res = await axios.get(
        "http://localhost:5000/api/auth/profile",
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setUser(res.data);

      setForm({
        name: res.data.name,
        email: res.data.email,
      });
    } catch (err) {
      console.log(err);
    }
  };

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const saveProfile = async () => {
    try {
      await axios.put(
        "http://localhost:5000/api/auth/profile",
        form,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      alert("Profile Updated Successfully");
      setEdit(false);
      getProfile();
    } catch (err) {
      console.log(err);
      alert("Update Failed");
    }
  };

  // ==========================
  // Logout Function
  // ==========================
  const handleLogout = () => {
    localStorage.removeItem("token");
    alert("Logged out successfully");
    navigate("/login");
  };

  if (!user) {
    return (
      <div className="container text-center mt-5">
        <h2>Loading...</h2>
      </div>
    );
  }

  return (
    <div className="container py-5">
      <div className="card shadow p-5 border-0">
        <div className="text-center">
          
          {/* Default User Avatar Icon */}
          <FaUserCircle
            size={130}
            className="mb-3"
            style={{ color: "#d63384" }}
          />

          {edit ? (
            <input
              className="form-control mb-3 w-50 mx-auto text-center"
              name="name"
              value={form.name}
              onChange={handleChange}
            />
          ) : (
            <h2>{user.name}</h2>
          )}

          <p className="text-muted">
            Welcome To veloria, your profile page.
          </p>
        </div>

        <hr />

        <div className="row">
          <div className="col-md-6 mb-4">
            <h5>
              <FaUser className="me-2" style={{ color: "#d63384" }} />
              Name
            </h5>
            <p>{user.name}</p>
          </div>

          <div className="col-md-6 mb-4">
            <h5>
              <FaEnvelope className="me-2" style={{ color: "#d63384" }} />
              Email
            </h5>

            {edit ? (
              <input
                className="form-control"
                name="email"
                value={form.email}
                onChange={handleChange}
              />
            ) : (
              <p>{user.email}</p>
            )}
          </div>

          <div className="col-md-6 mb-4">
            <h5>
              <FaUserTag className="me-2" style={{ color: "#d63384" }} />
              Role
            </h5>
            <p>{user.role}</p>
          </div>

          <div className="col-md-6 mb-4">
            <h5>
              <FaCalendarAlt className="me-2" style={{ color: "#d63384" }} />
              Joined
            </h5>
            <p>
              {new Date(user.createdAt).toLocaleDateString()}
            </p>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="text-center mt-3 d-flex justify-content-center gap-3">
          {edit ? (
            <button
              className="btn btn-success px-4"
              onClick={saveProfile}
            >
              <FaSave className="me-2" />
              Save Changes
            </button>
          ) : (
            <button
              className="btn text-white px-4"
              style={{ backgroundColor: "#d63384" }}
              onClick={() => setEdit(true)}
            >
              <FaEdit className="me-2" />
              Edit Profile
            </button>
          )}

          {/* Logout Button */}
          <button
            className="btn btn-outline-danger px-4"
            onClick={handleLogout}
          >
            <FaSignOutAlt className="me-2" />
            Logout
          </button>
        </div>
      </div>
    </div>
  );
}

export default Profile;
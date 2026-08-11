import { useEffect, useState } from "react";
import axios from "axios";
import {
  FaUser,
  FaEnvelope,
  FaUserTag,
  FaCalendarAlt,
  FaEdit,
  FaSave,
} from "react-icons/fa";

function Profile() {

  const [user, setUser] = useState(null);

  const [edit, setEdit] = useState(false);

  const [form, setForm] = useState({
    name: "",
    email: "",
  });

  useEffect(() => {
    getProfile();
  }, []);

  const token = localStorage.getItem("token");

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

  if (!user) {

    return (
      <div className="container text-center mt-5">
        <h2>Loading...</h2>
      </div>
    );

  }

  return (
    <div className="container py-5">

      <div className="card shadow p-5">

        <div className="text-center">

          <img
            src="https://i.pravatar.cc/200"
            alt=""
            width="150"
            className="rounded-circle mb-3"
          />

          {edit ? (

            <input
              className="form-control mb-3"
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

              <FaUser className="me-2 text-primary" />

              Name

            </h5>

            <p>{user.name}</p>

          </div>

          <div className="col-md-6 mb-4">

            <h5>

              <FaEnvelope className="me-2 text-primary" />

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

              <FaUserTag className="me-2 text-primary" />

              Role

            </h5>

            <p>{user.role}</p>

          </div>

          <div className="col-md-6 mb-4">

            <h5>

              <FaCalendarAlt className="me-2 text-primary" />

              Joined

            </h5>

            <p>
              {new Date(user.createdAt).toLocaleDateString()}
            </p>

          </div>

        </div>

        <div className="text-center">

          {edit ? (

            <button
              className="btn btn-success"
              onClick={saveProfile}
            >

              <FaSave className="me-2" />

              Save Changes

            </button>

          ) : (

            <button
              className="btn btn-primary"
              onClick={() => setEdit(true)}
            >

              <FaEdit className="me-2" />

              Edit Profile

            </button>

          )}

        </div>

      </div>

    </div>
  );
}

export default Profile;
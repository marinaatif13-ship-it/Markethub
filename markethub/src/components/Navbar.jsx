import { Link } from "react-router-dom";
import { FaShoppingCart, FaHeart, FaUser, FaSearch } from "react-icons/fa";

function Navbar() {
  return (
    <nav className="navbar navbar-expand-lg navbar-dark shadow-sm sticky-top" 
  style={{ backgroundColor: 'rgba(95, 14, 38, 0.67)', backdropFilter: 'blur(8px)' }}
>
      <div className="container">

        {/* Logo */}
        <Link
        class="navbar-brand fw-bold fs-2 text-black text-uppercase" href="/" data-discover="true"
          to="/"
        >
          VELORIA
        </Link>

        {/* Mobile Button */}
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbar"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="navbar">

          {/* Search */}
          <form className="d-flex mx-auto w-50">
            <div className="input-group">

              <span className="input-group-text bg-pink-900  border-0">
                <FaSearch />
              </span>

              <input
                className="form-control"
                type="search"
                placeholder="Search perfume collactions..."
              />

            </div>
          </form>

          {/* Links */}
          <ul className="navbar-nav ms-auto align-items-center">

            <li className="nav-item">
              <Link className="nav-link" to="/">
                Home
              </Link>
            </li>

            <li className="nav-item">
              <Link className="nav-link" to="/products">
                Products
              </Link>
            </li>

            <li className="nav-item">
              <Link className="nav-link" to="/wishlist">
                <FaHeart size={20} />
              </Link>
            </li>

            <li className="nav-item">
              <Link className="nav-link position-relative" to="/cart">
                <FaShoppingCart size={20} />

                <span
                  className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-pink text-white"
                >
                  0
                </span>

              </Link>
            </li>

            <li className="nav-item dropdown">

              <a
                href="/#"
                className="nav-link dropdown-toggle"
                role="button"
                data-bs-toggle="dropdown"
              >
                <FaUser size={20} />
              </a>

              <ul className="dropdown-menu dropdown-menu-end">

                <li>
                  <Link className="dropdown-item" to="/login">
                    Login
                  </Link>
                </li>

                <li>
                  <Link className="dropdown-item" to="/register">
                    Register
                  </Link>
                </li>

                <li>
                  <Link className="dropdown-item" to="/profile">
                    Profile
                  </Link>
                </li>

                <li>
                  <Link className="dropdown-item" to="/orders">
                    Orders
                  </Link>
                </li>

                <li>
                  <Link className="dropdown-item" to="/seller">
                    Seller Dashboard
                  </Link>
                </li>

                <li>
                  <Link className="dropdown-item" to="/admin">
                    Admin Dashboard
                  </Link>
                </li>

              </ul>

            </li>

          </ul>

        </div>
      </div>
    </nav>
  );
}

export default Navbar;
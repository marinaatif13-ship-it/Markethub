import { Link } from "react-router-dom";
import {
  FaFacebook,
  FaInstagram,
  FaLinkedin,
  FaGithub,
} from "react-icons/fa";

function Footer() {
  return (
    <footer className="text-white pt-5 pb-3 mt-5" style={{ backgroundColor: '#af5884' }}>
      <div className="container">

        <div className="row">

          {/* Logo */}
          <div className="col-lg-4 mb-4">
<h3 className="fw-bold" style={{ color: '#151414' }}>VELORIA</h3>
            <p className="text-light mt-3">
              Buy  Luxury Perfumes Easily.
              Discover premium perfume collections,
              fragrances, and much more.
            </p>
          </div>

          {/* Quick Links */}
          <div className="col-lg-2 col-md-6 mb-4">
            <h5>Quick Links</h5>

            <ul className="list-unstyled">

              <li>
                <Link
                  className="text-white text-decoration-none"
                  to="/"
                >
                  Home
                </Link>
              </li>

              <li>
                <Link
                  className="text-white text-decoration-none"
                  to="/products"
                >
                  Products
                </Link>
              </li>

              <li>
                <Link
                  className="text-white text-decoration-none"
                  to="/wishlist"
                >
                  Wishlist
                </Link>
              </li>

              <li>
                <Link
                  className="text-white text-decoration-none"
                  to="/cart"
                >
                  Cart
                </Link>
              </li>

            </ul>
          </div>

          {/* Seller */}
          <div className="col-lg-3 col-md-6 mb-4">

            <h5>Seller</h5>

            <ul className="list-unstyled">

              <li>
                <Link
                  className="text-white text-decoration-none"
                  to="/upload"
                >
                  Upload Product
                </Link>
              </li>

              <li>
                <Link
                  className="text-white text-decoration-none"
                  to="/seller"
                >
                  Seller Dashboard
                </Link>
              </li>

              <li>
                <Link
                  className="text-white text-decoration-none"
                  to="/orders"
                >
                  Orders
                </Link>
              </li>

            </ul>

          </div>

          {/* Social */}
          <div className="col-lg-3 mb-4">

            <h5>Follow Us</h5>

            <div className="d-flex gap-3 fs-4 mt-3">

              <a
                href="#"
                className="text-white"
              >
                <FaFacebook />
              </a>

              <a
                href="#"
                className="text-white"
              >
                <FaInstagram />
              </a>

              <a
                href="#"
                className="text-white"
              >
                <FaLinkedin />
              </a>

              <a
                href="#"
                className="text-white"
              >
                <FaGithub />
              </a>

            </div>

          </div>

        </div>

        <hr className="border-secondary" />

        <div className="text-center">

          <p className="mb-0">
            © 2026 MARINA. All Rights Reserved.
          </p>

        </div>

      </div>
    </footer>
  );
}

export default Footer;
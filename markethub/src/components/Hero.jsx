import { Link } from "react-router-dom";

function Hero() {
  return (
    <section className="py-5 bg-light">
      <div className="container">

        <div className="row align-items-center">

          {/* Left Side */}
          <div className="col-lg-6">

            <h1 className="display-3 fw-bold">
              Buy & Sell
              <span className="text-primary"> Digital Products</span>
            </h1>

            <p className="lead my-4">
              Discover premium UI Kits, Templates, Logos,
              E-books, Icons, Mockups and much more.
            </p>

            <div className="d-flex gap-3">

              <Link
                to="/products"
                className="btn btn-primary btn-lg"
              >
                Explore Products
              </Link>

              <Link
                to="/register"
                className="btn btn-outline-dark btn-lg"
              >
                Become Seller
              </Link>

            </div>

          </div>

          {/* Right Side */}
          <div className="col-lg-6 text-center">

            <img
              src="https://i.pinimg.com/1200x/08/f4/10/08f4107b32ffe07f13ce5cd47b89f72b.jpg w=800"
              alt="Hero"
              className="img-fluid rounded-4 shadow"
            />

          </div>

        </div>

      </div>
    </section>
  );
}

export default Hero;
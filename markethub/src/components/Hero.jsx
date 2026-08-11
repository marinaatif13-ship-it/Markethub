import { Link } from "react-router-dom";

function Hero() {
  return (
    <section className="py-5 bg-light">
      <div className="container">

        <div className="row align-items-center">

          {/* Left Side */}
          <div className="col-lg-6">

            <h1 className="display-3 fw-bold">
              VELORIA
              <span className="text-primary"> Your Ultimate Destination for Premium Digital Products </span>
            </h1>

            <p className="lead my-4">
              Discover a world of creativity and innovation at VELORIA, the premier marketplace for buying and selling high-quality digital products. From stunning templates to cutting-edge UI kits, our platform connects talented creators with eager buyers, making it easy to find the perfect digital solution for your needs. Join our vibrant community today and unlock endless possibilities for your projects!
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
                View New Collections
              </Link>

            </div>

          </div>

          {/* Right Side */}
          <div className="col-lg-6 text-center">

            <img
              src="https://i.pinimg.com/1200x/08/f4/10/08f4107b32ffe07f13ce5cd47b89f72b.jpg"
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
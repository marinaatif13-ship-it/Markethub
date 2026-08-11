import { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
<Helmet>

<title>Luxury perfumes | VELORIA</title>

<meta
name="description"
content="Explore  luxury perfumes from top smells."/>

</Helmet>



import {
  FaShoppingCart,
  FaHeart,
  FaStar,
} from "react-icons/fa";

function Products() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  const token = localStorage.getItem("token");

  useEffect(() => {
    getProducts();
  }, []);

  // ===============================
  // Get Products
  // ===============================
  const getProducts = async () => {
    try {
      const res = await axios.get(
        "http://localhost:5000/api/products"
      );

      setProducts(res.data);
    } catch (err) {
      console.log(err);
      alert("Failed to load products");
    } finally {
      setLoading(false);
    }
  };

  // ===============================
  // Add To Cart
  // ===============================
  const addToCart = async (productId) => {
    if (!token) {
      alert("Please login first");
      return;
    }

    try {
      await axios.post(
        "http://localhost:5000/api/cart",
        {
          productId,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      alert("Product added to cart");

    } catch (err) {
      console.log(err);
      alert(
        err.response?.data?.message ||
          "Failed to add product"
      );
    }
  };

  // ===============================
  // Add To Wishlist
  // ===============================
  const addWishlist = async (productId) => {
    if (!token) {
      alert("Please login first");
      return;
    }

    try {
      const res = await axios.post(
        "http://localhost:5000/api/wishlist",
        {
          productId,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      alert(res.data.message || "Added to wishlist");

    } catch (err) {
      console.log(err);
      alert(
        err.response?.data?.message ||
          "Failed to add to wishlist"
      );
    }
  };

  if (loading) {
    return (
      <div className="container text-center py-5">
        <h2>Loading Products...</h2>
      </div>
    );
  }

  return (
    <div className="container py-5">

      <h2 className="text-center fw-bold mb-5">
        Our Products
      </h2>

      <div className="row">

        {products.map((product) => (

          <div
            className="col-lg-3 col-md-6 mb-4"
            key={product._id}
          >

            <div className="card shadow border-0 h-100">

              <Link
                to={`/product/${product._id}`}
                className="text-decoration-none text-dark"
              >
                <img
                  src={product.image}
                  alt={product.title}
                  className="card-img-top"
                  style={{
                    height: "220px",
                    objectFit: "cover",
                  }}
                />
              </Link>

              <div className="card-body">

                <small className="text-primary fw-bold">
                  {product.category}
                </small>

                <Link
                  to={`/product/${product._id}`}
                  className="text-decoration-none text-dark"
                >
                  <h5 className="mt-2">
                    {product.title}
                  </h5>
                </Link>

                <p className="text-muted">
                  {product.description.length > 70
                    ? product.description.substring(0, 70) + "..."
                    : product.description}
                </p>

                <div className="d-flex align-items-center mb-3">
                  <FaStar className="text-warning me-2" />
                  <span>{product.rating}</span>
                </div>

                <div className="d-flex justify-content-between align-items-center">

                  <h4 className="text-success">
                    ${product.price}
                  </h4>

                  <div>

                    <button
                      className="btn btn-outline-danger me-2"
                      onClick={() =>
                        addWishlist(product._id)
                      }
                    >
                      <FaHeart />
                    </button>

                    <button
                      className="btn btn-primary"
                      onClick={() =>
                        addToCart(product._id)
                      }
                    >
                      <FaShoppingCart />
                    </button>

                  </div>

                </div>

              </div>

            </div>

          </div>

        ))}

      </div>

    </div>
  );
}

export default Products;
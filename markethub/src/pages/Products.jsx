import { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { FaShoppingCart, FaHeart, FaStar, FaTrash, FaEdit } from "react-icons/fa";

function Products() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  const token = localStorage.getItem("token");
  const API = "http://localhost:5000";

  useEffect(() => {
    getProducts();
  }, []);

  // ===============================
  // Get Products
  // ===============================
  const getProducts = async () => {
    try {
      const res = await axios.get(`${API}/api/products`);
      setProducts(res.data);
    } catch (err) {
      console.log("Error loading products:", err);
    } finally {
      setLoading(false);
    }
  };

  // ===============================
  // Delete Product
  // ===============================
  const deleteProduct = async (productId) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this product?"
    );

    if (!confirmDelete) return;

    if (!token) {
      alert("Please login first as Admin or Seller");
      return;
    }

    try {
      await axios.delete(`${API}/api/products/${productId}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      // تحديث قائمة المنتجات فوراً بعد الحذف
      setProducts(products.filter((p) => (p._id || p.id) !== productId));
      alert("Product deleted successfully!");
    } catch (err) {
      console.log("Delete error:", err);
      alert(err.response?.data?.message || "Failed to delete product");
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
        `${API}/api/cart`,
        { productId },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );
      alert("Product added to cart");
    } catch (err) {
      console.log(err);
      alert(err.response?.data?.message || "Failed to add product");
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
        `${API}/api/wishlist`,
        { productId },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );
      alert(res.data.message || "Added to wishlist");
    } catch (err) {
      console.log(err);
      alert(err.response?.data?.message || "Failed to add to wishlist");
    }
  };

  if (loading) {
    return (
      <div className="container text-center py-5">
        <div
          className="spinner-border"
          role="status"
          style={{ color: "#d63384" }}
        >
          <span className="visually-hidden">Loading...</span>
        </div>
      </div>
    );
  }

  return (
    <>
      <Helmet>
        <title>Luxury Perfumes | VELORIA</title>
        <meta
          name="description"
          content="Explore luxury perfumes from top smells."
        />
      </Helmet>

      <div className="container py-5" style={{ minHeight: "60vh" }}>
        <h2 className="text-center fw-bold mb-5">Our Products</h2>

        {products.length === 0 ? (
          <div className="text-center text-muted py-5">
            <h4>No products found!</h4>
            <p>Make sure your Node.js backend server is running on port 5000.</p>
          </div>
        ) : (
          <div className="row">
            {products.map((product) => {
              const productId = product._id || product.id;

              return (
                <div className="col-lg-3 col-md-6 mb-4" key={productId}>
                  <div className="card shadow-sm border-0 h-100 rounded-3 overflow-hidden position-relative">
                    
                    {/* أزرار الإدارة (Edit & Delete) العائمة أعلى الصورة */}
                    <div
                      className="position-absolute top-0 end-0 m-2 d-flex gap-1"
                      style={{ zIndex: 10 }}
                    >
                      {/* زر Edit */}
                      <Link
                        to={`/edit-product/${productId}`}
                        className="btn btn-sm btn-warning rounded-circle shadow-sm d-flex align-items-center justify-content-center text-white"
                        style={{ width: "32px", height: "32px", padding: 0 }}
                        title="Edit Product"
                      >
                        <FaEdit size={13} />
                      </Link>

                      {/* زر Delete */}
                      <button
                        className="btn btn-sm btn-danger rounded-circle shadow-sm d-flex align-items-center justify-content-center"
                        style={{ width: "32px", height: "32px", padding: 0 }}
                        title="Remove Product"
                        onClick={() => deleteProduct(productId)}
                      >
                        <FaTrash size={12} />
                      </button>
                    </div>

                    <Link
                      to={`/product/${productId}`}
                      className="text-decoration-none text-dark"
                    >
                      <img
                        src={
                          product.image?.startsWith("http")
                            ? product.image
                            : `${API}${product.image || ""}`
                        }
                        alt={product.title}
                        className="card-img-top"
                        style={{
                          height: "220px",
                          objectFit: "cover",
                        }}
                        onError={(e) => {
                          e.target.src =
                            "https://via.placeholder.com/220?text=No+Image";
                        }}
                      />
                    </Link>

                    <div className="card-body d-flex flex-column justify-content-between">
                      <div>
                        <small
                          className="fw-bold"
                          style={{ color: "#d63384" }}
                        >
                          {product.category}
                        </small>

                        <Link
                          to={`/product/${productId}`}
                          className="text-decoration-none text-dark"
                        >
                          <h5 className="mt-2 text-truncate">{product.title}</h5>
                        </Link>

                        <p className="text-muted small">
                          {product.description &&
                          product.description.length > 60
                            ? product.description.substring(0, 60) + "..."
                            : product.description}
                        </p>
                      </div>

                      <div>
                        <div className="d-flex align-items-center mb-2">
                          <FaStar className="text-warning me-1" />
                          <span className="small">{product.rating || 5}</span>
                        </div>

                        <div className="d-flex justify-content-between align-items-center mt-3">
                          <h4 className="fw-bold mb-0" style={{ color: "#d63384" }}>
                            ${product.price}
                          </h4>

                          <div className="d-flex gap-2">
                            <button
                              className="btn btn-outline-danger btn-sm"
                              onClick={() => addWishlist(productId)}
                              title="Add to Wishlist"
                            >
                              <FaHeart />
                            </button>

                            <button
                              className="btn btn-sm text-white"
                              style={{ backgroundColor: "#d63384" }}
                              onClick={() => addToCart(productId)}
                              title="Add to Cart"
                            >
                              <FaShoppingCart />
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </>
  );
}

export default Products;
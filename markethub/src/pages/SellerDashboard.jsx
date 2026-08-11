import { useEffect, useState } from "react";
import axios from "axios";
import { Link, useNavigate } from "react-router-dom";
import { FaTrash, FaEdit, FaPlus } from "react-icons/fa";

function SellerDashboard() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  const navigate = useNavigate();
  const token = localStorage.getItem("token");
  const API = "http://localhost:5000";

  useEffect(() => {
    if (!token) {
      navigate("/login");
      return;
    }

    getSellerProducts();
  }, []);

  // ==========================
  // Get Seller Products (المعدلة)
  // ==========================
  const getSellerProducts = async () => {
    try {
      setLoading(true);

      // الطلب المباشر من مسار المنتجات
      const res = await axios.get(`${API}/api/products`, {
        headers: { Authorization: `Bearer ${token}` },
      });

      // التأكد من استلام مصفوفة
      setProducts(Array.isArray(res.data) ? res.data : []);
    } catch (err) {
      console.log("Error loading seller products:", err);

      if (err.response?.status === 401 || err.response?.status === 403) {
        localStorage.removeItem("token");
        alert("Session expired. Please login again.");
        navigate("/login");
      } else {
        alert(
          err.response?.data?.message ||
            "Failed to load products. Please check server."
        );
      }
    } finally {
      setLoading(false);
    }
  };

  // ==========================
  // Delete Product
  // ==========================
  const deleteProduct = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this product?"
    );

    if (!confirmDelete) return;

    try {
      await axios.delete(`${API}/api/products/${id}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      setProducts(products.filter((p) => (p._id || p.id) !== id));
      alert("Product deleted successfully");
    } catch (err) {
      console.log("Delete error:", err);
      alert(err.response?.data?.message || "Delete Failed");
    }
  };

  if (loading) {
    return (
      <div className="container py-5 text-center">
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
    <div className="container py-5">
      {/* Header Bar */}
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2 className="fw-bold">Seller Dashboard</h2>

        <Link
          to="/upload-product"
          className="btn text-white px-4 py-2"
          style={{ backgroundColor: "#d63384" }}
        >
          <FaPlus className="me-2" />
          Upload Product
        </Link>
      </div>

      {/* Statistics Cards */}
      <div className="row mb-5">
        <div className="col-md-4 mb-3">
          <div className="card shadow-sm border-0 text-center p-4 rounded-3">
            <h5 className="text-muted mb-2">Total Products</h5>
            <h2 className="fw-bold" style={{ color: "#d63384" }}>
              {products.length}
            </h2>
          </div>
        </div>

        <div className="col-md-4 mb-3">
          <div className="card shadow-sm border-0 text-center p-4 rounded-3">
            <h5 className="text-muted mb-2">Total Revenue Value</h5>
            <h2 className="text-success fw-bold">
              $
              {products
                .reduce((sum, product) => sum + Number(product.price || 0), 0)
                .toFixed(2)}
            </h2>
          </div>
        </div>

        <div className="col-md-4 mb-3">
          <div className="card shadow-sm border-0 text-center p-4 rounded-3">
            <h5 className="text-muted mb-2">Average Rating</h5>
            <h2 className="text-warning fw-bold">
              {products.length
                ? (
                    products.reduce(
                      (sum, product) => sum + (Number(product.rating) || 0),
                      0
                    ) / products.length
                  ).toFixed(1)
                : "0.0"}
            </h2>
          </div>
        </div>
      </div>

      {/* Products Table */}
      <div className="card shadow-sm border-0 rounded-3 overflow-hidden">
        <div className="table-responsive">
          <table className="table table-hover align-middle mb-0">
            <thead style={{ backgroundColor: "#f8f9fa" }}>
              <tr>
                <th className="py-3 ps-3">Image</th>
                <th className="py-3">Title</th>
                <th className="py-3">Category</th>
                <th className="py-3">Price</th>
                <th className="py-3">Rating</th>
                <th className="py-3 text-center">Edit</th>
                <th className="py-3 text-center">Delete</th>
              </tr>
            </thead>

            <tbody>
              {products.length === 0 ? (
                <tr>
                  <td colSpan="7" className="text-center py-5 text-muted">
                    No Products Found
                  </td>
                </tr>
              ) : (
                products.map((product) => {
                  const pId = product._id || product.id;
                  return (
                    <tr key={pId}>
                      <td className="ps-3">
                        <img
                          src={
                            product.image?.startsWith("http")
                              ? product.image
                              : `${API}${product.image || ""}`
                          }
                          alt={product.title}
                          width="70"
                          height="70"
                          style={{
                            objectFit: "cover",
                            borderRadius: "8px",
                          }}
                          onError={(e) => {
                            e.target.src =
                              "https://via.placeholder.com/70?text=No+Image";
                          }}
                        />
                      </td>

                      <td className="fw-semibold">{product.title}</td>

                      <td>
                        <span className="badge bg-light text-dark border">
                          {product.category}
                        </span>
                      </td>

                      <td className="fw-bold" style={{ color: "#d63384" }}>
                        ${product.price}
                      </td>

                      <td>
                        <span className="text-warning me-1">★</span>
                        {product.rating || 0}
                      </td>

                      <td className="text-center">
                        <Link
                          to={`/edit-product/${pId}`}
                          className="btn btn-outline-warning btn-sm"
                        >
                          <FaEdit />
                        </Link>
                      </td>

                      <td className="text-center">
                        <button
                          className="btn btn-outline-danger btn-sm"
                          onClick={() => deleteProduct(pId)}
                        >
                          <FaTrash />
                        </button>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default SellerDashboard;
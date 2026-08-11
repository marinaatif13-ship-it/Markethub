import { useEffect, useState } from "react";
import axios from "axios";
import { FaTrash, FaShoppingCart } from "react-icons/fa";
import { Link } from "react-router-dom";

function Wishlist() {
  const [wishlist, setWishlist] = useState([]);
  const [loading, setLoading] = useState(true);

  const token = localStorage.getItem("token");
  const API = "http://localhost:5000";

  useEffect(() => {
    getWishlist();
  }, []);

  // ==========================
  // Get Wishlist
  // ==========================
  const getWishlist = async () => {
    try {
      setLoading(true);
      const res = await axios.get(`${API}/api/wishlist`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      // للتأكد من استقبال مصفوفة وتجنب أي خطأ
      setWishlist(Array.isArray(res.data) ? res.data : []);
    } catch (err) {
      console.log("Error loading wishlist:", err);
    } finally {
      setLoading(false);
    }
  };

  // ==========================
  // Remove Wishlist
  // ==========================
  const removeItem = async (id) => {
    try {
      await axios.delete(`${API}/api/wishlist/${id}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      // تحديث الحالة مباشرة في الفرونت إند لسرعة الاستجابة
      setWishlist((prev) => prev.filter((item) => item._id !== id));
    } catch (err) {
      console.log("Error removing item:", err);
      alert("Failed to remove item");
    }
  };

  // ==========================
  // Add To Cart
  // ==========================
  const addToCart = async (productId) => {
    if (!productId) {
      alert("Invalid product ID");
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

      alert("Added To Cart Successfully!");
    } catch (err) {
      console.log("Error adding to cart:", err);
      alert("Failed to add to cart");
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
    <div className="container py-5" style={{ minHeight: "60vh" }}>
      <h2 className="fw-bold mb-4">My Wishlist</h2>

      {wishlist.length === 0 ? (
        <div className="text-center py-5">
          <h4 className="text-muted mb-3">Your Wishlist Is Empty</h4>
          <Link to="/products" className="btn text-white px-4" style={{ backgroundColor: "#d63384" }}>
            Explore Products
          </Link>
        </div>
      ) : (
        wishlist.map((item) => {
          // استخراج بيانات المنتج سواء كان الكائن مرسل مباشرة أو داخل product
          const productData = item.product || item;
          const productId = productData._id || item.productId || item._id;

          // تجهيز رابط الصورة
          const imageUrl = productData.image?.startsWith("http")
            ? productData.image
            : productData.image
            ? `${API}${productData.image}`
            : "https://via.placeholder.com/200?text=No+Image";

          return (
            <div className="card mb-3 shadow-sm border-0 rounded-3 overflow-hidden" key={item._id || productId}>
              <div className="row g-0 align-items-center">
                <div className="col-md-3 text-center p-2">
                  <img
                    src={imageUrl}
                    className="img-fluid rounded"
                    alt={productData.title || "Product"}
                    style={{ maxHeight: "180px", objectFit: "cover" }}
                    onError={(e) => {
                      e.target.src = "https://via.placeholder.com/200?text=No+Image";
                    }}
                  />
                </div>

                <div className="col-md-9">
                  <div className="card-body">
                    <h4 className="fw-bold">{productData.title || "Untitled Product"}</h4>

                    <p className="text-muted">
                      {productData.description || "No description available."}
                    </p>

                    <h5 className="fw-bold mb-3" style={{ color: "#d63384" }}>
                      ${productData.price || 0}
                    </h5>

                    <button
                      className="btn text-white me-2"
                      style={{ backgroundColor: "#d63384" }}
                      onClick={() => addToCart(productData._id || productId)}
                    >
                      <FaShoppingCart className="me-2" />
                      Add To Cart
                    </button>

                    <button
                      className="btn btn-outline-danger"
                      onClick={() => removeItem(item._id)}
                    >
                      <FaTrash className="me-2" />
                      Remove
                    </button>
                  </div>
                </div>
              </div>
            </div>
          );
        })
      )}
    </div>
  );
}

export default Wishlist;
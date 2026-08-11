import { useEffect, useState } from "react";
import axios from "axios";
import { FaTrash, FaPlus, FaMinus } from "react-icons/fa";
import { useNavigate, Link } from "react-router-dom";

function Cart() {
  const [cart, setCart] = useState([]);
  const [loading, setLoading] = useState(true);

  const token = localStorage.getItem("token");
  const navigate = useNavigate();
  const API = "http://localhost:5000";

  useEffect(() => {
    getCart();
  }, []);

  // ==========================
  // Get Cart
  // ==========================
  const getCart = async () => {
    try {
      setLoading(true);
      const res = await axios.get(`${API}/api/cart`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      // التأكد من أن النتيجة array لمنع أي خطأ في Map
      setCart(Array.isArray(res.data) ? res.data : res.data?.items || []);
    } catch (err) {
      console.log("Error fetching cart:", err);
    } finally {
      setLoading(false);
    }
  };

  // ==========================
  // Increase Quantity
  // ==========================
  const increaseQuantity = async (id) => {
    try {
      await axios.put(
        `${API}/api/cart/increase/${id}`,
        {},
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );
      getCart();
    } catch (err) {
      console.log("Error increasing quantity:", err);
    }
  };

  // ==========================
  // Decrease Quantity
  // ==========================
  const decreaseQuantity = async (id) => {
    try {
      await axios.put(
        `${API}/api/cart/decrease/${id}`,
        {},
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );
      getCart();
    } catch (err) {
      console.log("Error decreasing quantity:", err);
    }
  };

  // ==========================
  // Remove Item
  // ==========================
  const removeItem = async (id) => {
    try {
      await axios.delete(`${API}/api/cart/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setCart((prev) => prev.filter((item) => item._id !== id));
    } catch (err) {
      console.log("Error removing item:", err);
    }
  };

  // ==========================
  // Clear Cart
  // ==========================
  const clearCart = async () => {
    try {
      await axios.delete(`${API}/api/cart`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setCart([]);
    } catch (err) {
      console.log("Error clearing cart:", err);
    }
  };

  // ==========================
  // Total Price (محمي تماماً)
  // ==========================
  const totalPrice = cart.reduce((total, item) => {
    const product = item.product || item;
    const price = Number(product?.price) || 0;
    const quantity = Number(item?.quantity) || 1;
    return total + price * quantity;
  }, 0);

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
      <h2 className="fw-bold mb-4">Shopping Cart</h2>

      {cart.length === 0 ? (
        <div className="text-center py-5">
          <div className="alert alert-warning d-inline-block px-5 py-3 fs-5">
            Your Cart Is Empty
          </div>
          <div className="mt-3">
            <Link
              to="/products"
              className="btn text-white px-4 py-2"
              style={{ backgroundColor: "#d63384" }}
            >
              Start Shopping
            </Link>
          </div>
        </div>
      ) : (
        <>
          {cart.map((item) => {
            const product = item.product || item;
            const itemId = item._id || product._id;

            const imageUrl = product?.image?.startsWith("http")
              ? product.image
              : product?.image
              ? `${API}${product.image}`
              : "https://via.placeholder.com/220?text=No+Image";

            return (
              <div className="card shadow-sm border-0 mb-4 rounded-3 overflow-hidden" key={itemId}>
                <div className="row g-0 align-items-center">
                  <div className="col-md-3 text-center p-2">
                    <img
                      src={imageUrl}
                      alt={product?.title || "Product"}
                      className="img-fluid rounded"
                      style={{
                        height: "180px",
                        width: "100%",
                        objectFit: "cover",
                      }}
                      onError={(e) => {
                        e.target.src =
                          "https://via.placeholder.com/220?text=No+Image";
                      }}
                    />
                  </div>

                  <div className="col-md-9">
                    <div className="card-body">
                      <h4 className="fw-bold">{product?.title || "Untitled Product"}</h4>

                      <p className="text-muted">
                        {product?.description || "No description provided."}
                      </p>

                      <h5 className="fw-bold" style={{ color: "#d63384" }}>
                        ${product?.price || 0}
                      </h5>

                      <div className="d-flex align-items-center mt-3">
                        <button
                          className="btn btn-outline-secondary btn-sm"
                          onClick={() => decreaseQuantity(itemId)}
                        >
                          <FaMinus />
                        </button>

                        <span className="mx-3 fs-5 fw-bold">
                          {item.quantity || 1}
                        </span>

                        <button
                          className="btn btn-outline-secondary btn-sm"
                          onClick={() => increaseQuantity(itemId)}
                        >
                          <FaPlus />
                        </button>
                      </div>

                      <button
                        className="btn btn-outline-danger btn-sm mt-3"
                        onClick={() => removeItem(itemId)}
                      >
                        <FaTrash className="me-2" />
                        Remove
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}

          {/* Cart Summary */}
          <div className="card shadow-sm border-0 rounded-3 mt-4">
            <div className="card-body d-flex flex-column flex-md-row justify-content-between align-items-center p-4">
              <h3 className="mb-3 mb-md-0 fw-bold">
                Total :
                <span className="ms-2" style={{ color: "#d63384" }}>
                  ${totalPrice.toFixed(2)}
                </span>
              </h3>

              <div className="d-flex gap-3">
                <button className="btn btn-outline-danger px-4" onClick={clearCart}>
                  Clear Cart
                </button>

                <button
                  className="btn text-white px-4"
                  style={{ backgroundColor: "#d63384" }}
                  onClick={() => navigate("/checkout")}
                >
                  Proceed To Checkout
                </button>
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
}

export default Cart;
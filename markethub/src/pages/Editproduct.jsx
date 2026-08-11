import { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate, useParams } from "react-router-dom";
import { FaEdit } from "react-icons/fa";

function EditProduct() {
  const navigate = useNavigate();
  const { id } = useParams();

  const token = localStorage.getItem("token");
  const API = "http://localhost:5000";

  const [product, setProduct] = useState({
    title: "",
    description: "",
    price: "",
    category: "",
  });

  const [image, setImage] = useState(null);
  const [currentImage, setCurrentImage] = useState("");
  const [preview, setPreview] = useState(null);
  const [loading, setLoading] = useState(true);
  const [updating, setUpdating] = useState(false);

  useEffect(() => {
    if (!token) {
      alert("Please login first!");
      navigate("/login");
      return;
    }
    getProduct();
  }, [id]);

  // ==========================
  // Get Product Details
  // ==========================
  const getProduct = async () => {
    try {
      setLoading(true);
      const res = await axios.get(`${API}/api/products/${id}`);

      setProduct({
        title: res.data.title || "",
        description: res.data.description || "",
        price: res.data.price || "",
        category: res.data.category || "",
      });

      if (res.data.image) {
        setCurrentImage(
          res.data.image.startsWith("http")
            ? res.data.image
            : `${API}${res.data.image}`
        );
      }
    } catch (err) {
      console.log("Error fetching product:", err);
      alert("Failed to fetch product details");
    } finally {
      setLoading(false);
    }
  };

  // ==========================
  // Handle Input Change
  // ==========================
  const handleChange = (e) => {
    setProduct({
      ...product,
      [e.target.name]: e.target.value,
    });
  };

  // ==========================
  // Handle New Image Select
  // ==========================
  const handleImage = (e) => {
    const file = e.target.files[0];
    if (file) {
      setImage(file);
      setPreview(URL.createObjectURL(file));
    }
  };

  // ==========================
  // Update Product
  // ==========================
  const updateProduct = async (e) => {
    e.preventDefault();
    setUpdating(true);

    try {
      const formData = new FormData();
      formData.append("title", product.title);
      formData.append("description", product.description);
      formData.append("price", product.price);
      formData.append("category", product.category);

      // إضافة الصورة الجديدة فقط لو تم اختيار واحدة
      if (image) {
        formData.append("image", image);
      }

      await axios.put(`${API}/api/products/${id}`, formData, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      alert("Product Updated Successfully 🎉");
      navigate("/seller"); // التوجيه الصحيح طبقاً لملف App.jsx
    } catch (err) {
      console.log("Update Error:", err);
      alert(err.response?.data?.message || "Update Failed");
    } finally {
      setUpdating(false);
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
      <div className="row justify-content-center">
        <div className="col-lg-7 col-md-9">
          <div className="card shadow-sm border-0 rounded-3 p-4 p-md-5">
            <div className="text-center mb-4">
              <FaEdit size={40} style={{ color: "#d63384" }} />
              <h2 className="fw-bold mt-2">Edit Product</h2>
              <p className="text-muted small">
                Update the details of your listed perfume
              </p>
            </div>

            <form onSubmit={updateProduct}>
              <div className="mb-3">
                <label className="form-label fw-semibold">Product Title</label>
                <input
                  type="text"
                  className="form-control"
                  name="title"
                  value={product.title}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="mb-3">
                <label className="form-label fw-semibold">Description</label>
                <textarea
                  className="form-control"
                  rows="3"
                  name="description"
                  value={product.description}
                  onChange={handleChange}
                  required
                ></textarea>
              </div>

              <div className="row">
                <div className="col-md-6 mb-3">
                  <label className="form-label fw-semibold">Price ($)</label>
                  <input
                    type="number"
                    step="0.01"
                    className="form-control"
                    name="price"
                    value={product.price}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="col-md-6 mb-3">
                  <label className="form-label fw-semibold">Category</label>
                  <select
                    className="form-select"
                    name="category"
                    value={product.category}
                    onChange={handleChange}
                    required
                  >
                    <option value="">Select Category</option>
                    <option value="Floral">Floral</option>
                    <option value="Woody">Woody</option>
                    <option value="Oriental">Oriental</option>
                    <option value="Fresh">Fresh</option>
                    <option value="Unisex">Unisex</option>
                  </select>
                </div>
              </div>

              {/* قسم الصورة */}
              <div className="mb-4">
                <label className="form-label fw-semibold">
                  Change Product Image (Optional)
                </label>
                <input
                  type="file"
                  className="form-control"
                  accept="image/*"
                  onChange={handleImage}
                />

                {/* عرض الصورة الحالية أو المعاينة الجديدة */}
                <div className="mt-3 text-center">
                  <p className="text-muted small mb-1">
                    {preview ? "New Image Preview:" : "Current Image:"}
                  </p>
                  <img
                    src={preview || currentImage}
                    alt="Product"
                    className="rounded border"
                    style={{ height: "120px", objectFit: "cover" }}
                    onError={(e) => {
                      e.target.src =
                        "https://via.placeholder.com/120?text=No+Image";
                    }}
                  />
                </div>
              </div>

              <button
                className="btn text-white w-100 py-2 fw-semibold"
                style={{ backgroundColor: "#d63384" }}
                type="submit"
                disabled={updating}
              >
                {updating ? "Saving Changes..." : "Save Changes"}
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}

export default EditProduct;
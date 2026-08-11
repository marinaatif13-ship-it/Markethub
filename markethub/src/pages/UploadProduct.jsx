import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { FaCloudUploadAlt } from "react-icons/fa";

function UploadProduct() {
  const navigate = useNavigate();
  const token = localStorage.getItem("token");

  const [product, setProduct] = useState({
    title: "",
    description: "",
    price: "",
    category: "",
  });

  const [image, setImage] = useState(null);
  const [preview, setPreview] = useState(null);
  const [loading, setLoading] = useState(false);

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
  // Handle Image & Preview
  // ==========================
  const handleImage = (e) => {
    const file = e.target.files[0];
    if (file) {
      setImage(file);
      setPreview(URL.createObjectURL(file));
    }
  };

  // ==========================
  // Upload Product
  // ==========================
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!token) {
      alert("Please login first to upload products!");
      navigate("/login");
      return;
    }

    if (!image) {
      alert("Please select an image!");
      return;
    }

    setLoading(true);

    try {
      const formData = new FormData();
      formData.append("title", product.title);
      formData.append("description", product.description);
      formData.append("price", product.price);
      formData.append("category", product.category);
      formData.append("image", image);

      const res = await axios.post(
        "http://localhost:5000/api/products",
        formData,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      alert(res.data.message || "Product Uploaded Successfully 🎉");
      navigate("/seller");
    } catch (err) {
      console.log("Upload Error:", err);
      const errorMsg =
        err.response?.data?.message ||
        err.response?.data?.error ||
        "Upload Failed! Check backend console.";

      alert(`Upload Failed: ${errorMsg}`);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container py-5">
      <div className="row justify-content-center">
        <div className="col-lg-7 col-md-9">
          <div className="card shadow-sm border-0 rounded-3 p-4 p-md-5">
            <div className="text-center mb-4">
              <FaCloudUploadAlt size={50} style={{ color: "#d63384" }} />
              <h2 className="fw-bold mt-2">Upload Product</h2>
              <p className="text-muted small">
                Add a new luxury perfume to your Veloria collection
              </p>
            </div>

            <form onSubmit={handleSubmit}>
              <div className="mb-3">
                <label className="form-label fw-semibold">Product Title</label>
                <input
                  type="text"
                  className="form-control"
                  placeholder="e.g. Royal Oud Luxury Perfume"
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
                  placeholder="Provide details about fragrance notes, size, etc."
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
                    placeholder="99.99"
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

              <div className="mb-4">
                <label className="form-label fw-semibold">Product Image</label>
                <input
                  type="file"
                  className="form-control"
                  accept="image/*"
                  onChange={handleImage}
                  required
                />
                
                {/* معاينة الصورة المرفوعة */}
                {preview && (
                  <div className="mt-3 text-center">
                    <img
                      src={preview}
                      alt="Preview"
                      className="rounded border"
                      style={{ height: "120px", objectFit: "cover" }}
                    />
                  </div>
                )}
              </div>

              <button
                className="btn text-white w-100 py-2 fw-semibold"
                style={{ backgroundColor: "#d63384" }}
                type="submit"
                disabled={loading}
              >
                {loading ? "Uploading..." : "Upload Product"}
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}

export default UploadProduct;
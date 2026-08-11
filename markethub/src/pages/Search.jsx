import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import axios from "axios";

function Search() {
  const { keyword } = useParams();

  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  const API = "http://localhost:5000";

  useEffect(() => {
    searchProducts();
  }, [keyword]);

  const searchProducts = async () => {
    try {
      setLoading(true);

      const res = await axios.get(
        `${API}/api/products/search/${keyword}`
      );

      setProducts(res.data);
    } catch (err) {
      console.log(err);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="container py-5 text-center">
        <div className="spinner-border"></div>
      </div>
    );
  }

  return (
    <div className="container py-5">

      <h2 className="mb-4">
        Search Results for "{keyword}"
      </h2>

      <div className="row">

        {products.length === 0 ? (

          <div className="alert alert-warning">
            No products found.
          </div>

        ) : (

          products.map((product) => (

            <div
              className="col-lg-3 col-md-6 mb-4"
              key={product._id}
            >

              <div className="card h-100 shadow-sm">

                <img
                  src={
                    product.image.startsWith("http")
                      ? product.image
                      : `${API}${product.image}`
                  }
                  className="card-img-top"
                  style={{
                    height: "220px",
                    objectFit: "cover",
                  }}
                  alt={product.title}
                />

                <div className="card-body">

                  <h5>{product.title}</h5>

                  <p className="text-muted">
                    {product.category}
                  </p>

                  <h4 className="text-success">
                    ${product.price}
                  </h4>

                </div>

                <div className="card-footer bg-pink">

                  <Link
                    to={`/product/${product._id}`}
                    className="btn btn-primary w-100"
                  >
                    View Details
                  </Link>

                </div>

              </div>

            </div>

          ))

        )}

      </div>

    </div>
  );
}

export default Search;
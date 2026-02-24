import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import axios from "axios";

function ProductDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);

  useEffect(() => {
    axios
      .get(`https://api.escuelajs.co/api/v1/products/${id}`)
      .then((res) => setProduct(res.data))
      .catch((err) => console.log(err));
  }, [id]);

  if (!product) {
    return <p className="text-center mt-20">Loading...</p>;
  }

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      
      {/* Back Button */}
      <button
        onClick={() => navigate(-1)}
        className="bg-red-800 text-white px-4 py-2 rounded-lg"
      >
        ← Back
      </button>

      <div className="bg-white max-w-xl mx-auto rounded-2xl shadow-lg p-6">
        <img
          src={product.images?.[0]}
          alt={product.title}
          className="h-64 w-full object-contain"
        />

        <h1 className="mt-4 text-xl font-bold">
          {product.title}
        </h1>

        <p className="text-gray-600 mt-2">
          {product.description}
        </p>

        <p className="text-red-800 font-bold text-lg mt-4">
          ${product.price}
        </p>
        {/* <button className="mt-4 w-full bg-red-800 text-white py-2 rounded-xl hover:bg-red-700 transition">
              <Link to={`/product/${item.id}`}>Add to Cart</Link>
            </button> */}
      </div>
    </div>
  );
}

export default ProductDetails;

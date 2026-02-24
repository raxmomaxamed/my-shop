import { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";



function Home() {
  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    axios
      .get("https://api.escuelajs.co/api/v1/products")
      .then((res) => setProducts(res.data))
      .catch((err) => console.log(err));
  }, []);

  const filteredProducts = products.filter((item) =>
    item.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Search */}
      <div className="flex justify-center pt-10">
        <input
          type="text"
          placeholder="Search product..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-[90%] sm:w-[60%] md:w-[40%] p-3 border rounded-xl outline-none focus:ring-2 focus:ring-red-500"
        />
      </div>

      {/* Products */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8 p-8">
        {filteredProducts.map((item) => (
          <div
            key={item.id}
            className="bg-white rounded-2xl shadow-md p-5 hover:shadow-xl hover:-translate-y-1 transition"
          >
            <div className="h-44 flex items-center justify-center">
              <img
                src={item.images?.[0] || "https://via.placeholder.com/150"}
                alt={item.title}
                className="max-h-full object-contain"
              />
            </div>

            <h2 className="mt-4 font-semibold text-sm line-clamp-2">
              {item.title}
            </h2>

            <p className="text-red-800 font-bold mt-2">
              ${item.price}
            </p>

            <button className="mt-4 w-full bg-red-800 text-white py-2 rounded-xl hover:bg-red-700 transition">
              <Link to={`/product/${item.id}`}>View Details</Link>
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Home;
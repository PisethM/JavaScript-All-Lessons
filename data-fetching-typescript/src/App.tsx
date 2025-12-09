import "./App.css";
import { useEffect, useState } from "react";
import type { ProductType } from "./types/productCard";
import Loading from "./components/loading/loading";
import ProductCard from "./components/cards/ProductCard";

function App() {
  const [products, setProducts] = useState<ProductType[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const BASE_URL = "https://api.escuelajs.co/api/v1/";
  useEffect(() => {
    fetch(`${BASE_URL}products`)
      .then((res) => {
        if (!res.ok) {
          throw new Error("Network response was not ok");
        }
        return res.json();
      })
      .then((data) => {
        setProducts(data);
        setLoading(false);
      })
      .catch((error) => {
        setError(`Error fetching products: ${error.message}`);
        setLoading(false);
      });
  }, []);
  return (
    <>
      <section className="w-[90%] mx-auto">
        {loading && products.length === 0 ? (
          <Loading />
        ) : error ? <p className="text-red-500 text-center mt-10">{error}</p> : (
          <div className="grid grid-cols-4 gap-5 mt-5 mb-3">
            {products.map((product) => (
              <ProductCard
                key={product.id}
                id={product.id}
                title={product.title}
                description={product.description}
                images={product.images}
                price={product.price}
                rating={product.rating}
              />
            ))}
          </div>
        )}
      </section>
    </>
  );
}

export default App;

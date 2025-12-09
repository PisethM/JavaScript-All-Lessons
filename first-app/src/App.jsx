import { useEffect, useState } from "react";
import "./App.css";
import AvatarDesc from "./components/avatar/AvatarDesc";
import AvatarGuest from "./components/avatar/AvatarGuest";
import AvatarProfile from "./components/avatar/AvatarProfile";
import { LogInButton, SignUpButton } from "./components/button/Button";
import MediaCard from "./components/card/MediaCard";
import ProductCard from "./components/card/ProductCard";
import Loading from "./components/loading/Loading";
// import { products } from "./components/data/product";

function App() {
  let isAnimal = true;
  if (isAnimal) {
    console.log("Welcome Animal!");
  }
  const [count, setCount] = useState(0);
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(false);
  const BASE_URL = "https://api.escuelajs.co/api/v1/";
  console.log(products);
  useEffect(() => {
    setLoading(true);
    fetch(`${BASE_URL}products`)
      .then((res) => res.json())
      .then((data) => setProducts(data));
  }, []);
  return (
    <>
      <h1 className="text-3xl font-bold underline">Hello world!</h1>
      <p className="text-blue-500">This is a blue text using Tailwind CSS</p>
      <div className="w-[90%] mx-auto mt-5">
        <button
          onClick={() => setCount(count + 1)}
          className="bg-green-500 hover:bg-green-700 text-white font-bold py-2 px-4 rounded cursor-pointer"
        >
          Increase
        </button>
        <span className="bg-amber-500 hover:bg-amber-700 text-white font-bold py-2 px-4 rounded mx-3">
          {count}
        </span>
      </div>
      {
        /* Add more components and elements here to showcase Tailwind CSS features */
        isAnimal == true ? (
          <p className="text-blue-500">This is animal.</p>
        ) : (
          <p className="text-cyan-500">This is not animal</p>
        )
      }
      <section className="w-[90%] mx-auto">
        {loading && products.length === 0 ? (
          <Loading />
        ) : (
          <div className="grid grid-cols-4 gap-5 mt-5 mb-3">
            {/* <ProductCard />
          <ProductCard />
          <ProductCard />
          <ProductCard /> */}
            {products.map((product) => (
              <ProductCard
                key={product.id}
                title={product.title}
                description={product.description}
                image={product.images}
                price={product.price}
                rating={product.rating}
              />
            ))}
          </div>
        )}
      </section>
      <section className="mt-5">
        <AvatarGuest />
        <AvatarGuest />
        <AvatarProfile
          src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT78iTmDLfJyMVd1UUK37wduEaPhVXcxxVvZA&s"
          alt="User Avatar"
        />
        <AvatarProfile
          src="https://img.freepik.com/free-psd/3d-rendering-hair-style-avatar-design_23-2151869123.jpg?semt=ais_hybrid&w=740"
          alt="Avatar User"
        />
        <AvatarDesc
          src="https://img.freepik.com/free-psd/3d-illustration-with-online-avatar_23-2151303048.jpg?semt=ais_hybrid&w=740&q=80"
          alt="Avatar User"
        />
      </section>
      <section>
        <LogInButton />
        <SignUpButton />
      </section>
      <section className="grid grid-cols-4 gap-5 mt-5">
        <MediaCard />
        <MediaCard />
        <MediaCard />
        <MediaCard />
      </section>
    </>
  );
}

export default App;

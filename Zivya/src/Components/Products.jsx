import React, { useEffect, useState } from "react";
import { Link } from "react-router";
import { useNavigate } from "react-router";

const Products = ({ addTocart }) => {
  const [products, setProducts] = useState([]);
  const navigate = useNavigate();

  const url = `https://fakestoreapi.com/products`;

  async function fetchData() {
    const response = await fetch(url);
    const data = await response.json();
    setProducts(data);
  }

  useEffect(() => {
    fetchData();
  }, []);

  return (
    <div className="bg-[#FAF7F5] min-h-screen px-5 md:px-10 py-8">

      {/* HERO SECTION */}
      <div className="relative overflow-hidden rounded-3xl min-h-[400px] md:min-h-[460px] bg-[url('https://images.unsplash.com/photo-1483985988355-763728e1935b?w=1600')] bg-cover bg-center">

        <div className="absolute inset-0 bg-black/30"></div>

        <div className="relative z-10 min-h-[400px] md:min-h-[460px] flex flex-col justify-center items-center text-center px-4 text-white">

          <p className="tracking-[5px] text-sm font-medium mb-5">
            THE NEW COLLECTION
          </p>

          <h1 className="text-4xl md:text-6xl font-bold font-['Playfair_Display'] mb-4">
            Discover Your Style
          </h1>

          <p className="text-base md:text-xl italic font-['Playfair_Display']">
            Elegance in every little detail.
          </p>

          <button
            onClick={() => document.getElementById("collection").scrollIntoView({ behavior: "smooth" })}
            className="mt-8 bg-[#B47B87] hover:bg-[#945E6C] text-white px-10 py-3 rounded-full transition duration-300"
          >
            Explore Collection
          </button>

        </div>
      </div>


      {/* CATEGORY SECTION */}
      <div className="mt-14">

        <div className="text-center mb-8">
          <p className="text-[#B47B87] tracking-[4px] text-xs font-semibold">
            FIND YOUR FAVORITE
          </p>

          <h2 className="text-3xl font-['Playfair_Display'] font-bold text-[#40333A] mt-2">
            Shop By Category
          </h2>
        </div>

        <div className="flex flex-wrap justify-center gap-3">

          {[
            "All Products",
            "Men's Wear",
            "Women's Wear",
            "Beauty",
            "Accessories",
            "Electronics"
          ].map((category, index) => (

            <button
              key={index}
              className={`px-6 py-3 rounded-full border text-sm font-medium transition duration-300
                ${index === 0
                  ? "bg-[#A66D7B] text-white border-[#A66D7B]"
                  : "bg-white text-[#59464E] border-[#E9DADD] hover:bg-[#A66D7B] hover:text-white hover:border-[#A66D7B]"
                }`}
            >
              {category}
            </button>

          ))}

        </div>
      </div>


      {/* PRODUCTS SECTION */}
      <div id="collection" className="mt-16">

        <div className="flex justify-between items-end mb-8">

          <div>
            <p className="text-[#B47B87] text-xs tracking-[4px] font-semibold">
              CURATED JUST FOR YOU
            </p>

            <h2 className="text-3xl font-['Playfair_Display'] font-bold text-[#40333A] mt-2">
              Our Collection
            </h2>
          </div>

          <p className="text-sm text-gray-500 hidden sm:block">
            {products.length} Products
          </p>

        </div>


        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">

          {products.map((item) => (

            <div
              key={item.id}
              className="bg-white rounded-2xl p-4 border border-[#F0E5E6] shadow-sm hover:shadow-lg transition duration-300 group"
            >

              {/* PRODUCT IMAGE */}
              <Link to={`/products/${item.id}`}>

                <div className="bg-[#F9F6F5] rounded-xl h-64 flex items-center justify-center overflow-hidden">

                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-52 object-contain group-hover:scale-105 transition duration-500"
                  />

                </div>

                {/* PRODUCT DETAILS */}
                <div className="mt-5">

                  <p className="text-xs text-[#B47B87] font-semibold tracking-wider">
                    ZIVYA COLLECTION
                  </p>

                  <h2 className="font-semibold text-[#40333A] mt-2 line-clamp-2 min-h-12">
                    {item.title}
                  </h2>

                </div>

              </Link>

              {/* PRICE */}
              <div className="flex items-center justify-between mt-3">

                <p className="text-lg font-bold text-[#9A596C]">
                  ${item.price}
                </p>

                <span className="text-xs text-gray-400">
                  ★ {item.rating?.rate || "New"}
                </span>

              </div>

              {/* ADD TO CART */}
              <button
                className="w-full bg-[#A66D7B] text-white py-3 rounded-xl mt-5 hover:bg-[#80515F] transition duration-300 font-medium"
                onClick={() => {
                  addTocart(item);
                  navigate("/cart");
                }}
              >
                Add to Cart +
              </button>

            </div>

          ))}

        </div>

      </div>


      {/* BOTTOM SECTION */}
      <div className="mt-20 bg-[#F0E5E6] rounded-3xl py-12 px-5 text-center">

        <p className="text-xs tracking-[4px] text-[#9A596C] font-semibold">
          A LITTLE SOMETHING SPECIAL
        </p>

        <h2 className="text-3xl md:text-4xl font-['Playfair_Display'] font-bold text-[#40333A] mt-4">
          Style That Speaks You.
        </h2>

        <p className="text-gray-600 mt-3">
          Discover pieces that make every moment special.
        </p>

      </div>

    </div>
  );
};

export default Products;
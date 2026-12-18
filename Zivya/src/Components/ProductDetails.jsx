import React, { useState } from "react";
import { useParams } from "react-router";
import Products from "./Products";
import { addTransitionType } from "react";

const ProductDetails = () => {
  const [product, setProduct] = useState();
  const [cart,setCart]=useState([])

  const { id } = useParams();

  const url = `https://fakestoreapi.com/products/${id}`;

  async function fetchDetails() {
    const response = await fetch(url);
    const data = await response.json();
    setProduct(data);
    // console.log(data[7])
  }

  fetchDetails();

  function addTocart(){
   const addTocart=(product)=>{
    setCart([...cart,product])
    console.log("function called")
   }
    
  }

  return (
    <div className="min-h-screen bg-[#fff1f4] py-14 px-5">

      <div className="max-w-6xl mx-auto bg-white rounded-3xl shadow-[0_10px_40px_rgba(190,100,130,0.12)] p-6 md:p-10">

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">

          {/* Product Image */}
          <div className="bg-[#fff6f8] rounded-2xl h-[450px] flex items-center justify-center p-10">
            <img
              src={product?.image}
              alt={product?.title}
              className="max-h-full max-w-full object-contain hover:scale-105 transition duration-500"
            />
          </div>

          {/* Product Information */}
          <div className="flex flex-col gap-5">

            <span className="w-fit bg-[#ffe0e8] text-[#c04d73] px-4 py-2 rounded-full text-xs font-bold uppercase tracking-widest">
              {product?.category}
            </span>

            <h1 className="text-3xl md:text-4xl font-bold text-[#39232d] leading-tight">
              {product?.title}
            </h1>

            {/* Rating */}
            <div className="flex items-center gap-2">
              <span className="text-[#e9a23b] text-2xl">★</span>
              <span className="text-[#39232d] font-semibold">
                {product?.rating?.rate}
              </span>
              <span className="text-gray-400 text-sm">
                ({product?.rating?.count} reviews)
              </span>
            </div>

            {/* Price */}
            <h2 className="text-4xl font-extrabold text-[#c04d73]">
              ${product?.price}
            </h2>

            {/* Description */}
            <div className="border-t border-[#f5dce4] pt-5">
              <h3 className="text-lg font-bold text-[#39232d] mb-3">
                Product Description
              </h3>

              <p className="text-[#806b74] leading-7">
                {product?.description}
              </p>
            </div>

            {/* Buttons */}
            <div className="flex flex-wrap gap-4 mt-5">

              <button className="bg-[#c04d73] text-white px-8 py-3 rounded-xl font-semibold shadow-md shadow-pink-200 hover:bg-[#a83c61] hover:-translate-y-1 transition duration-300"
              onClick={()=>{addTocart}}>
                Add to Cart
              </button>

              <button className="border-2 border-[#c04d73] text-[#c04d73] px-8 py-3 rounded-xl font-semibold hover:bg-[#fff0f4] transition duration-300">
                Buy Now
              </button>

            </div>

          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetails;

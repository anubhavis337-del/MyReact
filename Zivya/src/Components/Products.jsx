import React, { useEffect, useState } from "react";
import {Link} from "react-router";

const Products = () => {
  const [products, setProducts] = useState([]);
  // const [cart, setCart] = useState([]);

  const url=`https://fakestoreapi.com/products`

async function fetchData() {
      const response = await fetch(url)
      const data=await  response.json()
      // console.log(data)
        setProducts(data)
    }
  
     useEffect(() =>{
  fetchData()
    },[])

// function addTocart(){
  
// }
  
  return (
    <div className=" bg-[#FFF1F3] min-h-screen p-8">
      <div className="w-full-[600px]  bg-[url('https://img.magnific.com/free-photo/stylish-asian-senior-woman-going-shopping-wearing-trendy-clothes-sunglasses-holding-store-bags-w_1258-158236.jpg?semt=ais_hybrid&w=1920&q=100')] bg-cover bg-center bg-no-repeat">
        <div className=" ml-150 text-black py-16 flex flex-col justify-center items-center ">
          <h1 className="text-xs font-bold text-pink-bg-pink-900">
            NEW COLLECTION
          </h1>
          <h1 className="text-6xl md:text-6xl font-['Playfair_Display'] font-bold  mb-2">
            Discover Your Style
          </h1>
          <p className="text-xl md:text-2xl font-['Playfair_Display'] italic font-semibold">
            trendy. Comfortable. Always You.
          </p>
          <button className="bg-[#80566A] text-white hover:bg-[#843B59] h-12 w-40 rounded-4xl mt-5">
            Shop now
          </button>
        </div>
      </div>

      <div className="flex display:flex mt-10 gap-5">
        <button className=" h-10 w-40 bg-white border-2 border-pink-200 rounded-2xl text-black  hover:text-white hover:bg-pink-950">
          All products
        </button>
        <button className="h-10 w-40 bg-white border-2 border-pink-200 rounded-2xl  text-black  hover:text-white hover:bg-pink-950">
          Men's Wear
        </button>
        <button className="h-10 w-40 bg-white border-2 border-pink-200 rounded-2xl  text-black  hover:text-white hover:bg-pink-950">
          Women's Wear
        </button>
        <button className="h-10 w-40 bg-white border-2 border-pink-200 rounded-2xl  text-black  hover:text-white hover:bg-pink-950">
          Beauty
        </button>
        <button className="h-10 w-40 bg-white border-2 border-pink-200 rounded-2xl  text-black  hover:text-white hover:bg-pink-950">
          Accessories
        </button>
        <button className="h-10 w-40 bg-white border-2 border-pink-200 rounded-2xl  text-black  hover:text-white hover:bg-pink-950">
          Electronics
        </button>
      </div>

      <div>
    
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mt-10">
            {products.map((item) => (
              <Link to={`/products/${item.id}`}>
                
              <div key={item.id} className="bg-white rounded-2xl p-4 shadow-md">
               
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-60 object-cover rounded-xl"
                />

                <h2 className="font-semibold text-black mt-5">{item.title}</h2>

                <p className="text-gray-600 mt-2">₹{item.price}</p>

                <button className="bg-[#713B50] text-white w-full py-2 rounded-full mt-4 hover:bg-[#F8B8C7] ">
                  Add to Cart
                </button>
              </div>
          </Link>
            ))}
          </div>
        
      </div>
    </div>
  );
};

export default Products;

import React, { useState } from "react";
import { useParams } from "react-router"
import Products from "./Products";

const ProductDetails = () => {

    const [product, setProduct] =useState()
  
     const {id}=useParams();
    //  console.log(id)
    
    

     const url=`https://fakestoreapi.com/products/${id}`

     async function fetchDetails(){
        const response= await fetch(url)
        const data = await response.json()
        setProduct(data)
        //   console.log(data)
// console.log(product)
// console.log(product.title)
     }


     fetchDetails()

    return (
         
        <div>
            <h1>Product Details{id}</h1>
            <h2>product title:{product.title}</h2>
            
        </div>
    )

}

export default ProductDetails;
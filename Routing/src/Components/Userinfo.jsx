import React from "react";
import { useParams } from "react-router"

const Userinfo = () => {

 const { id } = useParams();
//  console.log(id)

const url=`https://jsonplaceholder.typicode.com/users/${id}`

async function fetchData(){
  const response=await fetch(url)
  const data = await response.json()
  // console.log(data.name)
}
fetchData()

  return (


    <div className="text-3xl text-center mt-30 font-bold">  
        userinfo:{id}
    
    </div>
  )}
  export default Userinfo;
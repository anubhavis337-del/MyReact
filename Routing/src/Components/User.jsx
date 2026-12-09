import React from "react";
import {Link} from "react-router";
const User= () => {
  const users = [
    { id: 1, name: "Rahul" },
    { id: 2, name: "Priya" },
    { id: 3, name: "Aman" },
    { id: 4, name: "Sneha" },
    { id: 5, name: "Rohit" },
    { id: 6, name: "Anjali" },
    { id: 7, name: "Karan" },
    { id: 8, name: "Neha" },
    { id: 9, name: "Arjun" },
    { id: 10, name: "Simran" },
  ];

  return (
  <div className="text-center mt-50 font-medium">
  <h1 className="text-5xl">users
{
  users.map((user) => (
<Link to={`/users/${user.id}`}>
<p className="text-3xl">{user.name}</p>
</Link>
  ))
}
    </h1> 
    </div>

)};

export default User;

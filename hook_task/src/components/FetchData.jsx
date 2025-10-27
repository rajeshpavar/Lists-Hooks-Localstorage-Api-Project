import React, { useEffect, useState } from 'react'
import 'bootstrap/dist/css/bootstrap.min.css';


function FetchData() {
    const[data,setData]=useState([]);

    useEffect(()=>{
        const fetchData=async()=>{
            try {
                const response=await fetch('https://jsonplaceholder.typicode.com/users');
                const result=await response.json();
                setData(result)
               
            } catch (error) {
                throw error
                
            }
        }

         fetchData();
    },
   
    []);
  return (
    <>
     <div className="container mt-5">
      <h2 className="text-center mb-4">User List</h2>
      <ul className="list-group">
        {data.map(user => (
          <li key={user.id} className="list-group-item d-flex justify-content-between align-items-center">
            <span>{user.name}</span>
            <span className="badge bg-info text-dark">{user.email}</span>
          </li>
        ))}
      </ul>
    </div>

    </>
  )
}

export default FetchData
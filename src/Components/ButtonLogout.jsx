import React from 'react'
import { useNavigate } from 'react-router-dom';

export default function ButtonLogout() {
    const navigate = useNavigate();
    function handleLogout(){
        localStorage.removeItem("token");
        window.location.href = "/login";
    }

  return (
        <div className="flex justify-center items-center h-12 w-full bg-gray-200 ">
      
    <button onClick={handleLogout} className="cursor-pointer text-xl text-black hover:text-red-600">


      Logout
    </button>
    </div>
  )
}

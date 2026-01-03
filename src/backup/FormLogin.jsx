import React from 'react'
import { useState } from 'react'
import { useNavigate } from 'react-router-dom';



export default function FromLogin() {


  return (
    <div className="min-h-screen flex items-center justify-center bg-[#e9eef3] px-4">
      <div
        className="
          w-full max-w-sm
          rounded-3xl
          bg-[#e9eef3]
          p-8
          shadow-[9px_9px_18px_#c9ced3,-9px_-9px_18px_#ffffff]
        "
      >
        {/* Logo */}
        <div className="flex flex-col items-center mb-6">
          <div
            className="
              w-20 h-20 rounded-full
              flex items-center justify-center
              shadow-[inset_4px_4px_8px_#c9ced3,inset_-4px_-4px_8px_#ffffff]
            "
          >
            <span className="text-xl font-bold text-teal-600">PB</span>
          </div>
          <h2 className="mt-4 text-lg font-semibold text-gray-800">
            Pulo Banda
          </h2>
          <p className="text-sm text-gray-500">Enterpress Resorce Planing</p>
        </div>

        {/* Form */}

       <Form />

        {/* Footer */}
        <p className="mt-5 text-center text-sm text-gray-500">
          Forgot password?
          <span className="text-teal-500 font-medium cursor-pointer">
            {" "}Sign Up
          </span>
        </p>
      </div>
    </div>


    
  )
}


const Form = function () {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState(null);
    const [loading, setLoading] = useState(false);
     const navigate = useNavigate();
    

 async function handleSubmit(e) {
   e.preventDefault();
   setError(null);
   
   if (!username || !password) {
     setError("Username dan password wajib diisi");
     return;
    }
    
    setLoading(true);
    try {
    const res = await fetch("https://fakestoreapi.com/auth/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        username,
        password
      })
    });
    
    const data = await res.json();
    
    if (!res.ok) {
      setError("Login gagal");
      return;
    }
    
    
    navigate("/", { replace: true });
    console.log("TOKEN:", data.token);
    localStorage.setItem("token", data.token);
    
    
  } catch (err) {
    setError("Terjadi kesalahan jaringan");
  } finally {
    setLoading(false);
  }

 
}

    return (
         <form onSubmit={handleSubmit} className="space-y-5">
          {/* Username */}
          <div
            className="
              flex items-center gap-3 px-4 py-3 rounded-xl
              bg-[#e9eef3]
              shadow-[inset_4px_4px_8px_#c9ced3,inset_-4px_-4px_8px_#ffffff]
            "
          >
            <span className="text-gray-500">👤</span>
            <input
              type="text"
              placeholder="Username"
              value={username}
              className="
                w-full bg-transparent outline-none
                text-gray-700 placeholder-gray-400
              "
                onChange={e => setUsername(e.target.value)}
            />
          </div>

          {/* Password */}
          <div
            className="
              flex items-center gap-3 px-4 py-3 rounded-xl
              bg-[#e9eef3]
              shadow-[inset_4px_4px_8px_#c9ced3,inset_-4px_-4px_8px_#ffffff]
            "
          >
            <span className="text-gray-500">🔒</span>
            <input
              type="password"
              placeholder="Password"
              value={password}
              className="
                w-full bg-transparent outline-none
                text-gray-700 placeholder-gray-400
              "
              onChange={e => setPassword(e.target.value)}
            />
          </div>
          {error && <p className="text-red-500 text-sm">{error}</p>}
        

          {/* Button */}
          <button
            type="submit"
            disabled={loading}
            className="
              w-full py-3 rounded-xl
              bg-teal-400 text-white font-semibold
              shadow-[6px_6px_12px_#b8bcc0,-6px_-6px_12px_#ffffff]
              active:shadow-[inset_4px_4px_8px_#2fa4ad,inset_-4px_-4px_8px_#6fd4df]
              transition
            "
         
          >

            {loading ? 'Logging in...' : 'Login'}
           
          </button>
          
        </form>
    );
    
}
       

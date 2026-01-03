import React from 'react'
import { useState } from 'react'


export default function FromLogin() {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState(null);
    const [loading, setLoading] = useState(false);
    
    async function handleSubmit(e){
    e.preventDefault();
    setError(null);
    if (!username || !password) {
        setError("Username dan password wajib diisi");
        return;
    }
    setLoading(true);
    try {
        const res = await fetch("https://fakestoreapi.com/auth/login",{
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
                username,
                password
            })});
        const data = await res.json();
        if (!res.ok){
            setError("Login gagal");
            return;
        }
        console.log("Token: ", data.token);
        localStorage.setItem("token", data.token);
    } catch (err){
        setError("Terjadi kesalahan jaringan");
    } finally {
        setLoading(false);
            }
    }

  return (
    <div>
      <form onSubmit={handleSubmit} action="">
        <label htmlFor="email">User Name:</label>
        <input type="text" value={username} onChange={(e) => setUsername(e.target.value)}  name="User Name" />
        <br />
        <label htmlFor="password">Password:</label>
        <input type="password" id="password" value={password} onChange={(e) => setPassword(e.target.value)} name="password" />
        <br />
        <button disabled={loading} type="submit">
            {loading ? "..." : "Login"}
        </button>
        
        {error && <p style={{ color: "red"}}>{error}</p>}
      </form>
    </div>
  )
}

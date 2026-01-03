import React from 'react'

export default function dasboard() {
    const token = localStorage.getItem("token");
  return (
    <div>
        <h1>Dasboard Page</h1>
        {token ? <p>Token: {token}</p> : <p>No token found</p>}
    </div>
  )
}

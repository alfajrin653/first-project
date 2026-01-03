
import Sidebar from "./Components/DashboardLayouts.jsx";
import { Routes, Router, BrowserRouter } from "react-router-dom";


export default function App() {
 
  return (
    <BrowserRouter>
      <Router
        Route path="/*" element={<Sidebar />} >
      </Router>
    </BrowserRouter>
  )
}
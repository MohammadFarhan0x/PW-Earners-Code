import React from "react";
import Navbar from "./components/Navbar";
import { Route, Routes } from "react-router";
import  { AuthDashboard } from "./components/Dashboard";
import  { AuthProfile } from "./components/Profile";

function App() {

  let user = {
    name: "Farhan",
    role : "developer"
  }
  return (
    <div>
      <Navbar />
      <Routes>
        <Route path="/" element={<p>Home</p>} />
        <Route path="/dashboard" element={<AuthDashboard />} />
        <Route path="/profile" element={<AuthProfile {...user} />} />
      </Routes>
    </div>
  );
}

export default App;

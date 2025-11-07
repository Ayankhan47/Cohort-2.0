import React from "react";
import { Routes, Route } from "react-router-dom";
import Home from "../pages/home";
import About from "../pages/about";
import Product from "../pages/Product";
import Contact from "../pages/contact.jsx";
import NotFound from "../Pages/NotFound.jsx";
import Login from "../Pages/login.jsx";
import Register from "../Pages/Register.jsx";
const MainRoutes = () => {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/about" element={<About />} />
      <Route path="/products" element={<Product />} />
      <Route path="/Contact" element={<Contact />} />
      <Route path="*" element={<NotFound />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />}></Route>
    </Routes>
  );
};

export default MainRoutes;

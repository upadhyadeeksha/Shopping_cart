
import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import './index.css'

import Homepage from './pages/Homepage/Homepage.jsx';
import Products from "./pages/Productspage/ProductsComponent/Products.jsx";

const root = document.getElementById("root");

ReactDOM.createRoot(root).render(
  <BrowserRouter>
    <Routes>
      <Route path="/" element={<Homepage/>} />
      <Route path="/product-page" element={<Products />} />


    </Routes>
  </BrowserRouter>,
);
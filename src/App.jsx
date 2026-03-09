import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import "./styles/global.scss";
import ScrollToTop from "./components/ScrollToTop";
import Home from "./pages/Home";
import About from "./pages/About";
import "bootstrap/dist/css/bootstrap.min.css";
import "./App.css";
import Property from "./pages/Property";
import ConsultPopup from "./components/ConsultPopup"; // ✅ FIXED
import Signal from "./pages/Signal";
import Login from "./pages/Login";
import Checkout from "./pages/Checkout";
import MyAccount from "./pages/MyAccount";
function App() {
  return (
    <Router>
      <ScrollToTop />

      <div className="App">
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/checkout" element={<Checkout />} />
          <Route path="/property-listing" element={<Property />} />
          <Route path="/signal-property" element={<Signal />} /> {/* ✅ FIXED: Added route for Signal Property page */}
          <Route path="/my-account" element={<MyAccount />} /> {/* ✅ NEW: My Account page route */}
        </Routes>
      </div>
      <ConsultPopup />
    </Router>
  );
}

export default App;

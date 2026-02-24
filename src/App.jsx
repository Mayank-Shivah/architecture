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
import Signal from "./pages/Signal"; // ✅ FIXED: Import Signal page
function App() {
  return (
    <Router>
       <ScrollToTop />
      <div className="App">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/property-listing" element={<Property />} />
          <Route path="/signal-property" element={<Signal/>} /> {/* ✅ FIXED: Added route for Signal Property page */}
        </Routes>
      </div>
      <ConsultPopup />
    </Router>
  );
}

export default App;

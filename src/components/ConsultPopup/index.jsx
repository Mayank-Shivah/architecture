import React, { useEffect, useState } from "react";
import "./popup.scss";

export default function ConsultPopup() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      // Show only once per session
      if (!sessionStorage.getItem("consultPopupShown")) {
        setShow(true);
        sessionStorage.setItem("consultPopupShown", "true");
      }
    }, 10000); // 10 seconds

    return () => clearTimeout(timer);
  }, []);

  const closePopup = () => {
    setShow(false);
  };

  if (!show) return null;

  return (
    <div className="popup-overlay first-popup">
      <div className="popup-box">
        <button className="close-btn" onClick={closePopup}>
          ✕
        </button>

        <h2>Get Free Consult with Expert Architect</h2>

        <form>
          <input type="text" placeholder="Your Name" required />
          <input type="tel" placeholder="Your Phone Number" required />

          <button type="submit" className="submit-btn">
            Book Appointment
          </button>
        </form>
      </div>
    </div>
  );
}

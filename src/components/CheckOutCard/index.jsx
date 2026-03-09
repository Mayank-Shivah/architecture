import React, { useState } from "react";
import "./checkout.scss";
import { FaAddressBook, FaLock, FaMobile } from "react-icons/fa";

const Checkout = () => {
    const [payment, setPayment] = useState("card");

    return (
        <div className="checkout">

            <section className="checkout-container">
                <div className="container">
                    <div className="row align-items-start justify-content-between">
                        <div className="col-lg-7 col-md-7 col-12">
                            {/* LEFT SIDE */}
                            <div className="checkout-left">

                                <div className="secure-title">
                                    <span className="icon"><FaLock /> </span>
                                    <div>
                                        <h3>Secure Checkout</h3>
                                        <p>Complete your order in seconds</p>
                                    </div>
                                </div>


                                {/* CONTACT DETAILS */}
                                <div className="card">
                                    <h4>Contact Details</h4>
                                    <p className="sub">Complete your order in seconds</p>

                                    <div className="grid-2">
                                        <div>
                                            <label>Full Name</label>
                                            <input placeholder="Johan" />
                                        </div>

                                        <div>
                                            <label>Phone Number</label>
                                            <input placeholder="+91 123 456 7890" />
                                        </div>
                                    </div>

                                    <label>Email Address</label>
                                    <input placeholder="johan@example.com" />
                                </div>


                                {/* PAYMENT METHOD */}
                                <div className="card">
                                    <h4>Payment Method</h4>
                                    <p className="sub">Choose your preferred option</p>

                                    <div className="payment-options">

                                        <div
                                            className={`pay-box ${payment === "upi" ? "active" : ""}`}
                                            onClick={() => setPayment("upi")}
                                        >

                                            <input type="radio" checked={payment === "upi"} readOnly />
                                            <div className="upi-sec">
                                                <span className="icon"><img src="/images/smartphone-call.png"  className="img-fluid"/>  </span>
                                                <div>
                                                    <strong>UPI Payment</strong>
                                                    <span>GPay, PhonePe, Paytm</span>
                                                </div>
                                            </div>
                                        </div>

                                        <div
                                            className={`pay-box ${payment === "card" ? "active" : ""}`}
                                            onClick={() => setPayment("card")}
                                        >
                                            <input type="radio" checked={payment === "card"} readOnly />
                                            <div className="upi-sec">
                                                <span className="icon"><img src="/images/credit-card.png" className="img-fluid"/></span>
                                                <div>
                                                    <strong>Credit / Debit Card</strong>
                                                    <span>Visa, Mastercard, Rupay</span>
                                                </div>

                                            </div>
                                        </div>

                                    </div>

                                    <div className="grid-2 mb-3">
                                        <input placeholder="Card number" />
                                        <input placeholder="+91 123 456 7890" />
                                    </div>

                                    <input placeholder="johan@example.com" />
                                </div>


                                {/* FEATURES */}
                                <div className="features mb-5">

                                    <div className="feature">
                                        <div className="icons"><img src="/images/payment-protection.png" className="img-fluid"/></div>
                                        <p>100% Secure</p>
                                    </div>

                                    <div className="feature">
                                        <div className="icons"><img src="/images/lightning.png" className="img-fluid"/></div>
                                        <p>Instant Delivery</p>
                                    </div>

                                    <div className="feature">
                                        <div className="icons"><img src="/images/customer-service.png"className="img-fluid"/></div>
                                        <p>24/7 Support</p>
                                    </div>

                                </div>

                            </div>

                        </div>
                        <div className="col-lg-5 col-md-5 col-12">
                            {/* RIGHT SIDE */}
                            <div className="checkout-right">

                                <div className="summary">

                                    <h4>Order Summary</h4>

                                    <div className="product">
                                        <img src="/images/product.jpg" alt="" />

                                        <div>
                                            <p className="title">
                                                Modern 5-Floor Commercial Building
                                            </p>

                                            <p className="price">
                                                ₹2,499 <span>₹3,499</span>
                                            </p>
                                        </div>
                                    </div>


                                    <div className="coupon">
                                        <input placeholder="Have a coupon?" />
                                        <button>Apply</button>
                                    </div>

                                    <p className="try">💡 Try: SAVE10</p>


                                    <div className="line"></div>

                                    <div className="row">
                                        <span>Subtotal</span>
                                        <span>₹2,499</span>
                                    </div>

                                    <div className="row">
                                        <span>Delivery</span>
                                        <span>FREE</span>
                                    </div>

                                    <div className="total">
                                        <span>Total</span>
                                        <div>
                                            <strong>₹2,499</strong>
                                            <p>You save ₹1,000</p>
                                        </div>
                                    </div>


                                    <button className="pay-btn">
                                        🔒 Pay ₹2,499
                                    </button>

                                    <div className="badges">
                                        <span>🛡️ SSL Secure</span>
                                        <span>⭐ 4.9/5 Rating</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Checkout;
import React, { useState } from "react";
import "./discover-home.scss";

export default function DiscoverHome() {
    const [formData, setFormData] = useState({
        width: "",
        length: "",
        style: ""
    });

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        console.log("Form Data:", formData);

        // Example validation
        if (!formData.width || !formData.length || !formData.style) {
            alert("Please fill in all fields");
            return;
        }

        // Redirect or filter logic here
    };

    return (
        <section className="discover-section">
            <div className="container">

                <div className="title-wrapper">
                    <div className="line"></div>
                    <h2 className="mb-1 mb-md-3">Discover Your Ideal Home</h2>
                    <div className="line"></div>
                </div>

                <form className="search-form" onSubmit={handleSubmit}>
                    <div className="row g-3 align-items-stretch justify-content-center">

                        <div className="col-lg-3 col-md-6">
                            <input 
                                type="number"
                                name="width"
                                value={formData.width}
                                placeholder="Width (ft)"
                                onChange={handleChange}
                                className="form-control custom-select"
                                min="0"
                            />
                        </div>

                        <div className="col-lg-3 col-md-6">
                            <input 
                                type="number"
                                name="length"
                                value={formData.length}
                                placeholder="Length (ft)"
                                onChange={handleChange}
                                className="form-control custom-select"
                                min="0"
                            />
                        </div>

                        {/* <div className="col-lg-3 col-md-6">
                            <select
                                name="style"
                                value={formData.style}
                                onChange={handleChange}
                                className="form-select custom-select"
                            >
                                <option value="">Select Style</option>
                                <option value="modern">Modern</option>
                                <option value="classic">Classic</option>
                                <option value="contemporary">Contemporary</option>
                                <option value="traditional">Traditional</option>
                            </select>
                        </div> */}

                        <div className="col-lg-3 col-md-12">
                            <button type="submit" className="explore-btn">
                                Explore Plans
                            </button>
                        </div>

                    </div>
                </form>

            </div>
        </section>
    );
}
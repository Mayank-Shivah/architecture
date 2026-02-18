import React from 'react';
import './blog-section.scss';
import { FaArrowLeft, FaArrowRight } from 'react-icons/fa';

export default function BlogSection() {
    const blogs = [
        {
            id: 1,
            image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=800&q=80',
            category: 'News',
            date: 'October 08-2025',
            title: 'The visual communication in a connected word.',
            excerpt: 'Insights, Ideas, And Inspiration For Modern Home Planning'
        },
        {
            id: 2,
            image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=800&q=80',
            category: 'News',
            date: 'October 08-2025',
            title: 'how innovative design transforms user.',
            excerpt: 'Expert Opinions, Design Trends, And Practical Tips'
        },
        {
            id: 3,
            image: 'https://images.unsplash.com/photo-1556761175-b413da4baf72?w=800&q=80',
            category: 'News',
            date: 'October 08-2025',
            title: 'behind the scenes our creative process.',
            excerpt: 'Creating Homes That Truly Stand Out'
        }
    ];

    return (
        <section className="blog-section">
            <div className="container">
                {/* Section Header */}
                <div className="row mb-0 md-lg-5  justify-content-between">
                    <div className="col-lg-8">
                        <div className="title-wrapper d-block mb-1 ">
                            <h2 >Our latest Blogs</h2>
                        </div>

                        <p className="section-description">
                            Insights, Ideas, And Inspiration For Modern Home Planning And Real Estate.
                            Stay Updated With Expert Opinions, Design Trends, And Practical Tips For
                            Creating Homes That Truly Stand Out.
                        </p>
                    </div>
                    <div className="col-lg-2 d-flex align-items-start justify-content-lg-end">
                        <button className="view-all-btn">View All</button>
                    </div>
                </div>

                {/* Blog Cards */}
                <div className="row g-4 mt-3">
                    {blogs.map((blog) => (
                        <div key={blog.id} className="col-lg-4 col-md-6">
                            <div className="blog-card">
                                <div className="blog-image">
                                    <img src={blog.image} alt={blog.title} />
                                    <div className="image-overlay"></div>
                                </div>
                                <div className="blog-content">
                                    <div className="blog-meta">
                                        <span className="blog-category">-{blog.category}</span>
                                        <span className="blog-date">{blog.date}</span>
                                    </div>
                                    <h3 className="blog-title">{blog.title}</h3>
                                    <button className="read-more-btn">Read More <FaArrowRight className="ms-2" /></button>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
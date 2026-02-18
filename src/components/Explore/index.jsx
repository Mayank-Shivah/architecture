import React, { useState, useEffect, useRef } from 'react';
import './explore.scss';

export default function Explore() {
    const [hasAnimated, setHasAnimated] = useState(false);
    const [counts, setCounts] = useState({ projects: 0, year: 0, cities: 0, clients: 0 });
    const sectionRef = useRef(null);

    const animateCount = (key, target, duration = 2000) => {
        const startTime = performance.now();
        const startValue = key === 'year' ? 1990 : 0;

        const update = (currentTime) => {
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3);
            const current = Math.floor(startValue + (target - startValue) * eased);

            setCounts((prev) => ({ ...prev, [key]: current }));

            if (progress < 1) {
                requestAnimationFrame(update);
            } else {
                setCounts((prev) => ({ ...prev, [key]: target }));
            }
        };

        requestAnimationFrame(update);
    };

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting && !hasAnimated) {
                    setHasAnimated(true);
                    setTimeout(() => animateCount('projects', 1250, 2000), 0);
                    setTimeout(() => animateCount('year', 2008, 2000), 150);
                    setTimeout(() => animateCount('cities', 3000, 2000), 300);
                    setTimeout(() => animateCount('clients', 8000, 2000), 450);
                }
            },
            { threshold: 0.3 }
        );

        if (sectionRef.current) observer.observe(sectionRef.current);
        return () => observer.disconnect();
    }, [hasAnimated]);

    return (
        <section className="stats-section" ref={sectionRef}>
            <div className="container">

                {/* Header Row */}
                <div className="stats-header">
                    <h2 className="stats-title">Explore More, &amp; Get Best Offers</h2>
                    <button className="enquire-btn">Enquire Now</button>
                </div>



                {/* Stats Row */}
                <div className="row g-0" style={{ justifyContent: 'space-between' }}>

                    {/* Projects Done */}
                    <div className="col-lg-2 col-md-4 col-4">
                        <div className="stat-item ">
                            <div className="stat-number">
                                {counts.projects.toLocaleString()}+
                            </div>
                            <div className="stat-label">Projects Done</div>
                        </div>
                    </div>
                    {/*  */}
                    <div className="col-lg-1 col-1  has-border"></div>

                    {/* Services Since */}
                    <div className="col-lg-2 col-md-4 col-4">
                        <div className="stat-item ">
                            <div className="stat-number">
                                {counts.year.toLocaleString()}+
                            </div>
                            <div className="stat-label">Services Since</div>
                        </div>
                    </div>
                    {/*  */}
                    <div className="col-lg-1 col-1 d-none d-lg-block  has-border"></div>
                    {/* Cities Covered */}
                    <div className="col-lg-2 col-md-4 col-4">
                        <div className="stat-item ">
                            <div className="stat-number">
                                {counts.cities.toLocaleString()}+
                            </div>
                            <div className="stat-label">Cities Covered</div>
                        </div>
                    </div>
                    {/*  */}
                    <div className="col-lg-1 col-1  has-border"></div>
                    {/* Happy Clients */}
                    <div className="col-lg-2 col-md-4 col-4">
                        <div className="stat-item">
                            <div className="stat-number">
                                {counts.clients.toLocaleString()}+
                            </div>
                            <div className="stat-label">Happy Clients</div>
                        </div>
                    </div>

                </div>
            </div>
        </section>
    );
}
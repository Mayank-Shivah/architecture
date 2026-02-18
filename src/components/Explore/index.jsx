import React, { useState, useEffect, useRef } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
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



                {/* Stats Slider */}
                <Swiper
                    modules={[Navigation, Pagination]}
                    pagination={{ clickable: true }}
                    spaceBetween={20}
                    breakpoints={{
                        0: { slidesPerView: 2 },
                        576: { slidesPerView: 2 },
                        768: { slidesPerView: 2 },
                        992: { slidesPerView: 3 },
                        1200: { slidesPerView: 4 }
                    }}
                    className="stats-swiper"
                >
                    {/* Projects Done */}
                    <SwiperSlide>
                        <div className="stat-item">
                            <div className="stat-number">
                                {counts.projects.toLocaleString()}+
                            </div>
                            <div className="stat-label">Projects Done</div>
                        </div>
                    </SwiperSlide>

                    {/* Services Since */}
                    <SwiperSlide>
                        <div className="stat-item">
                            <div className="stat-number">
                                {counts.year.toLocaleString()}+
                            </div>
                            <div className="stat-label">Services Since</div>
                        </div>
                    </SwiperSlide>

                    {/* Cities Covered */}
                    <SwiperSlide>
                        <div className="stat-item">
                            <div className="stat-number">
                                {counts.cities.toLocaleString()}+
                            </div>
                            <div className="stat-label">Cities Covered</div>
                        </div>
                    </SwiperSlide>

                    {/* Happy Clients */}
                    <SwiperSlide>
                        <div className="stat-item">
                            <div className="stat-number">
                                {counts.clients.toLocaleString()}+
                            </div>
                            <div className="stat-label">Happy Clients</div>
                        </div>
                    </SwiperSlide>
                </Swiper>
            </div>
        </section>
    );
}
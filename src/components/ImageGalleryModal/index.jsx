import React, { useState, useEffect } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination, Zoom } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import 'swiper/css/zoom';
import './Imagegallerymodal.scss';

export default function ImageGalleryModal() {
    const [selectedImage, setSelectedImage] = useState(0);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [modalSwiper, setModalSwiper] = useState(null);

    const images = [
        {
            id: 1,
            url: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1200&q=80',
            thumb: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=200&q=80',
            alt: 'House Exterior'
        },
        {
            id: 2,
            url: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1200&q=80',
            thumb: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=200&q=80',
            alt: 'Living Room'
        },
        {
            id: 3,
            url: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1200&q=80',
            thumb: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=200&q=80',
            alt: 'Kitchen'
        },
        {
            id: 4,
            url: 'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=1200&q=80',
            thumb: 'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=200&q=80',
            alt: 'Bedroom'
        },
        {
            id: 5,
            url: 'https://images.unsplash.com/photo-1600607687644-aac4c3eac7f4?w=1200&q=80',
            thumb: 'https://images.unsplash.com/photo-1600607687644-aac4c3eac7f4?w=200&q=80',
            alt: 'Bathroom'
        }
    ];

    const openModal = (index) => {
        setSelectedImage(index);
        setIsModalOpen(true);
        document.body.style.overflow = 'hidden';
    };

    const closeModal = () => {
        setIsModalOpen(false);
        document.body.style.overflow = '';
    };

    // Sync modal swiper with selected image
    useEffect(() => {
        if (modalSwiper && isModalOpen) {
            modalSwiper.slideTo(selectedImage);
        }
    }, [selectedImage, modalSwiper, isModalOpen]);

    // Handle ESC key to close modal
    useEffect(() => {
        const handleEsc = (event) => {
            if (event.keyCode === 27) closeModal();
        };
        window.addEventListener('keydown', handleEsc);
        return () => window.removeEventListener('keydown', handleEsc);
    }, []);

    return (
        <div className="image-gallery-modal">
            <div className="gallery-container">
                {/* Thumbnail Sidebar */}
                <div className="thumbnails-sidebar">
                    {images.map((image, index) => (
                        <div
                            key={image.id}
                            className={`thumbnail ${selectedImage === index ? 'active' : ''}`}
                            onClick={() => {
                                setSelectedImage(index);
                                openModal(index);
                            }}
                        >
                            <img src={image.thumb} alt={image.alt} />
                            {index === 0 && <span className="main-label">Main</span>}
                        </div>
                    ))}
                </div>

                {/* Main Image */}
                <div className="main-image-container">
                    <div 
                        className="main-image"
                        onClick={() => openModal(selectedImage)}
                    >
                        <img src={images[selectedImage].url} alt={images[selectedImage].alt} />
                        <button className="expand-btn">
                            <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                                <path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                            </svg>
                        </button>
                    </div>
                </div>
            </div>

            {/* Modal Popup */}
            {isModalOpen && (
                <div className="modal-overlay" onClick={closeModal}>
                    <div className="modal-content" onClick={(e) => e.stopPropagation()}>
                        <button className="modal-close" onClick={closeModal}>
                            <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                                <path d="M18 6L6 18M6 6l12 12" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"/>
                            </svg>
                        </button>

                        <Swiper
                            modules={[Navigation, Pagination, Zoom]}
                            navigation
                            pagination={{ 
                                clickable: true,
                                dynamicBullets: true 
                            }}
                            zoom={{
                                maxRatio: 3,
                                minRatio: 1
                            }}
                            loop={true}
                            initialSlide={selectedImage}
                            onSwiper={setModalSwiper}
                            onSlideChange={(swiper) => setSelectedImage(swiper.realIndex)}
                            className="modal-swiper"
                        >
                            {images.map((image, index) => (
                                <SwiperSlide key={image.id}>
                                    <div className="swiper-zoom-container">
                                        <img src={image.url} alt={image.alt} />
                                    </div>
                                    <div className="image-caption">
                                        {image.alt} - {index + 1} / {images.length}
                                    </div>
                                </SwiperSlide>
                            ))}
                        </Swiper>
                    </div>
                </div>
            )}
        </div>
    );
}
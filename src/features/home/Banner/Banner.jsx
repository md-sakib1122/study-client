import React, { useRef, useState, useEffect } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { EffectFade, Autoplay } from "swiper/modules";
import { motion, AnimatePresence } from "framer-motion";
import "swiper/css";
import "swiper/css/effect-fade";

import Bannertxt1 from "./Bannertxt1";
import Bannertxt2 from "./Bannertxt2";
import Bannertxt3 from "./Bannertxt3";
import hero1 from "../../../assets/bg1.jpg";
import hero2 from "../../../assets/bg2.jpg";
import hero5 from "../../../assets/bg5.jpg";

function Banner() {
    const images = [hero1, hero2, hero5];
    const texts = [<Bannertxt1 key={0} />, <Bannertxt2 key={1} />, <Bannertxt3 key={2} />];
    const swiperRef = useRef(null);
    const [activeIndex, setActiveIndex] = useState(0);
    const [displayedIndex, setDisplayedIndex] = useState(0);
    const [animating, setAnimating] = useState(false);

    const handlePrev = () => swiperRef.current?.slidePrev();
    const handleNext = () => swiperRef.current?.slideNext();

    useEffect(() => {
        setAnimating(true);
        const timeout = setTimeout(() => {
            setDisplayedIndex(activeIndex);
            setAnimating(false);
        }, 400);

        return () => clearTimeout(timeout);
    }, [activeIndex]);

    return (
        <div className="relative overflow-hidden">
            {/* Background Slides */}
            <Swiper
                modules={[EffectFade, Autoplay]}
                effect="fade"
                loop={true}
                autoplay={{ delay: 5000, disableOnInteraction: false }}
                onSwiper={(swiper) => (swiperRef.current = swiper)}
                onSlideChange={(swiper) => setActiveIndex(swiper.realIndex)}
                className="mySwiper"
            >
                {images.map((img, index) => (
                    <SwiperSlide key={index}>
                        {({ isActive }) => (
                            <AnimatePresence mode="wait">
                                <motion.div
                                    key={`slide-${isActive ? `active-${index}` : `inactive-${index}`}`}
                                    initial={{ scale: 1.3 }}
                                    animate={{ scale: 1 }}
                                    transition={{ duration: 2, ease: "easeOut" }}
                                    style={{
                                        backgroundImage: `url(${img})`,
                                        backgroundSize: "cover",
                                        backgroundPosition: "center",
                                        width: "100%",
                                    }}
                                    className="lg:h-[calc(100vh-20px)] h-[calc(100vh/2)]"
                                >
                                    <div className="w-full h-full bg-black/40" />
                                </motion.div>
                            </AnimatePresence>
                        )}
                    </SwiperSlide>
                ))}
            </Swiper>

            {/* Navigation Buttons */}
            <button
                onClick={handlePrev}
                className="absolute top-1/2 left-4 z-30 -translate-y-1/2 bg-white/5 hover:bg-white text-gray-300 rounded-full w-10 h-10 flex items-center justify-center shadow transition"
                aria-label="Previous Slide"
            >
                <svg width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M15 18l-6-6 6-6" />
                </svg>
            </button>
            <button
                onClick={handleNext}
                className="absolute top-1/2 right-4 z-30 -translate-y-1/2 bg-white/5 hover:bg-white text-gray-300 rounded-full w-10 h-10 flex items-center justify-center shadow transition"
                aria-label="Next Slide"
            >
                <svg width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M9 6l6 6-6 6" />
                </svg>
            </button>

            {/* Text Overlay Animation */}
            <div className="absolute inset-0 z-20 flex items-center justify-center pointer-events-none">
                <AnimatePresence mode="wait">
                    {texts[displayedIndex]}
                </AnimatePresence>
            </div>

            {/* Dots */}
            <div className="absolute bottom-5 left-1/2 transform -translate-x-1/2 flex gap-2 z-30">
                {images.map((_, index) => (
                    <button
                        key={index}
                        onClick={() => swiperRef.current?.slideToLoop(index)}
                        className={`w-4 h-4 rounded-full border-2 transition duration-300 ${activeIndex === index ? "bg-white border-white" : "bg-gray-600 border-transparent"}`}
                    />
                ))}
            </div>

            {/* Slide Number */}
            <div className="absolute top-5 right-5 z-30 bg-white/80 px-3 py-1 rounded text-blue-900 font-bold">
                Slide: {activeIndex + 1}
            </div>
        </div>
    );
}

export default Banner;

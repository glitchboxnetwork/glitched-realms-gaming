import React from 'react'
import ScrollIndicator from './scroll-indicator'

const ClassyHero = () => {
    return (
        <>
            <div className="relative bg-black h-screen w-full flex flex-col items-center justify-center overflow-hidden">
                {/* Video Background */}
                <video
                    autoPlay
                    loop
                    muted
                    playsInline
                    className="absolute inset-0 w-full h-full object-cover z-0"
                >
                    <source src="https://res.cloudinary.com/dhsirbsgx/video/upload/Comp_1_uacx9m.webm" type="video/webm" />
                </video>

                {/* Dark overlay to ensure scroll indicator visibility */}
                <div className="absolute inset-0 bg-black/30 z-10" />

                {/* Scroll Indicator */}
                <ScrollIndicator />
            </div>
        </>
    );
};

export default ClassyHero;

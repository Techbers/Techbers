import React, { useState, useEffect } from 'react';

const Pre_Header = () => {
    const [isVisible, setIsVisible] = useState(true);  // Controls visibility of the header
    const [shouldRender, setShouldRender] = useState(true);  // Controls if the header should be in the DOM

    // Function to toggle visibility state
    const closeBar = () => {
        setIsVisible(false);  // Directly set to false to hide the header
    };

    // Effect for delayed display of the component
   

    // Effect to manage component unrendering after being hidden
    useEffect(() => {
        if (!isVisible) {
            const hideTimer = setTimeout(() => {
                setShouldRender(false);  // Remove the component from the DOM
            }, 500);  // Delay to allow for transition animations
            return () => clearTimeout(hideTimer);
        }
    }, [isVisible]);

    if (!shouldRender) return null;

    return (
        <section className={`md5:mx-2.5 mx-2 pre-header ${!isVisible ? 'hidden' : ''}`}>
            <div className='bg-primarycolor py-2 text-center text-white' style={{ borderRadius: "10px 10px 0px 0px" }}>
                <div className='flex justify-center gap-28 px-4 items-center'>
                    <div>
                        <span className='flex gap-2 items-center justify-center text-[14px]'>
                            <i className="fa-solid fa-location-dot text-base"></i>
                            Mediacom plaza, 6th Floor, Office #16, Jawrawala Road, Faisalabad, Pakistan
                        </span>
                    </div>
                </div>
            </div>
            <div className='absolute top-2 right-8' onClick={closeBar}>
                <i className="fa-solid fa-xmark text-white hover:text-red-500 transition-all duration-500 ease-in-out text-xl relative cursor-pointer"></i>
            </div>
        </section>
    );
};

export default Pre_Header;

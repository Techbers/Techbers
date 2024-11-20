import React, { useState, useRef } from 'react';
import Slider from 'react-slick';
import { clientdatasucc } from '../Constants/Clientsdata';
import 'slick-carousel/slick/slick.css';
import 'slick-carousel/slick/slick-theme.css';

const Clients = () => {
  const [currentSet, setCurrentSet] = useState(0);
  const sliderRef = useRef(null);
  const slidesToShow = 4; // Default number of slides/cards to show at once
  const totalSlides = clientdatasucc.length;
  const totalSets = Math.ceil(totalSlides / slidesToShow); // Total number of sets

  // Settings for the slider
  const settings = {
    dots: false,
    infinite: true,
    speed: 500,
    slidesToShow: slidesToShow,
    slidesToScroll: slidesToShow,
    autoplay: true,
    autoplaySpeed: 3000,
    pauseOnHover: true,
    responsive: [
      {
        breakpoint: 1100, // For tablets
        settings: {
          slidesToShow: 3,
          slidesToScroll: 3,
        },
      },
      {
        breakpoint: 900, // For smaller tablets
        settings: {
          slidesToShow: 2,
          slidesToScroll: 2,
        },
      },
      {
        breakpoint: 550, // For mobile devices
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1,
        },
      },
    ],
    beforeChange: (current, next) => setCurrentSet(Math.floor(next / slidesToShow)),
  };

  const goToSet = (setIndex) => {
    const slideIndex = setIndex * slidesToShow;
    setCurrentSet(setIndex);
    sliderRef.current.slickGoTo(slideIndex);
  };

  return (
    <section className="py-10 mx-4 ss6:mx-10 md:mx-20" id='clients'>
      <div className="flex items-start justify-center">
        <h2 className="px-4 text-3xl font-semibold leading-normal text-center text-lines7 md:text-4xl md:px-20">
          Our Happy Clients
        </h2>
      </div>
      <div>
        <Slider ref={sliderRef} {...settings} className="mt-20 custom-slider">
          {clientdatasucc.map((client, index) => (
            <div key={client.id || index} className="mx-2"> {/* Apply key here */}
              <div className="bg-white rounded-xl">
                <div className="flex items-center gap-4 px-4 py-6 bg-[#a1a1b340] rounded-t-xl">
                  <img
                    src={client.img}
                    className="object-contain rounded-md h-28"
                    alt={client.title}
                  />
                  <div>
                    <h2 className="font-semibold">{client.title}</h2>
                    <p className="text-sm text-gray-500">{client.work}</p>
                  </div>
                </div>
                <div className="flex justify-center text-yellow-500">
                  <div className="px-1 py-1 bg-white rounded" style={{ boxShadow: '0px 4px 8px rgba(0, 0, 0, 0.06)' }}>
                    {[...Array(5)].map((_, index) => (
                      <i key={index} className="fa-solid fa-star"></i>
                    ))}
                  </div>
                </div>
                <div className="px-3 pt-10 pb-5">
                  <p className="text-xs leading-5 text-center text-gray-700">
                    {client.desc}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </Slider>

      </div>

      <div className="justify-center hidden mt-16 space-x-2 md12:flex">
        {[...Array(totalSets)].map((_, index) => (
          <div
            key={index}
            onClick={() => goToSet(index)}
            className={`cursor-pointer h-1 w-10 rounded-xl ${currentSet === index ? 'bg-primarycolor' : 'bg-gray-300'} transition-colors duration-200`}
          />
        ))}
      </div>
    </section>
  );
};

export default Clients;

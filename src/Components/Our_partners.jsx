import React from "react";
import { partners } from "../Constants/Partners";

const OurPartners = () => {
  return (
    <section className="flex justify-center items-center mt-10 px-4">
      <div className="w-full max-w-screen-xl">
        <div className="flex items-start justify-center mx3:mb-8 mb-12">
          <h2 className="text-3xl font-semibold leading-normal text-center text-lines2 md:text-4xl">
            Our Partners
          </h2>
        </div>
        <div className="flex justify-center items-center gap-12 flex-wrap">
          {partners.map((det, index) => (
            <div key={index} className="">
              <img
                src={det.logo}
                alt=""
                className={`${det.h} prologo3`}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default OurPartners;

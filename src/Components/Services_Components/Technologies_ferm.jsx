import React from "react";

const Technologies_ferm = () => {
  return (
    <section className="mx-2 mxl:mx-4 mt-[-700px] md5:mx-4">
      <div></div>
      <div className="flex items-start justify-center ">
        <h2 className="md3:text-3xl md5:text-2xl text-xl font-bold text-center w-[800px] md3:leading-[50px] leading-[40px]">
          Trusted by{" "}
          <span className="text-[#033154] text-lines5">
            600+ satisfied clients
          </span>
          , including leading Fortune companies
        </h2>
      </div>
      <div className="grid items-center justify-center grid-cols-2 px-3 my-10 md5:gap-36 gap-x-36 gap-y-20 md5:flex md5:flex-wrap md5:px-0">
        <img
          src="top_company_3.png"
          className="transition-all duration-300 ease-in-out cursor-pointer md15:h-28 mx1:hover:scale-110"
          alt=""
        />
        <img
          src="upwork.png"
          className="transition-all duration-300 ease-in-out cursor-pointer md15:h-32 mx1:hover:scale-110"
          alt=""
        />
        <img
          src="clutch-removebg-preview.png"
          className="transition-all duration-300 ease-in-out cursor-pointer md15:h-32 mx1:hover:scale-110"
          alt=""
        />
        <img
          src="appFutura-removebg-preview.png"
          className="transition-all duration-300 ease-in-out cursor-pointer md15:h-32 mx1:hover:scale-110 "
          alt=""
        />
        <img
          src="firms-removebg-preview.png"
          className="transition-all duration-300 ease-in-out cursor-pointer md15:h-32 mx1:hover:scale-110"
          alt=""
        />
      </div>
    </section>
  );
};

export default Technologies_ferm;

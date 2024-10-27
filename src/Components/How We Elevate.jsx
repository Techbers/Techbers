import React from "react";

const How_We_Elevate = () => {
  return (
    <section className="">
      <div className="hidden md16:flex">
       
        <div className="md22:w-3/4 flex  bg-[#f8f6f8] w-full p-4  items-center md22:justify-start justify-center mxxl:pl-20 pl-10">
          <h2 className="text-xl font-bold md5:text-2xl mxl:text-3xl mxxl:text-4xl">
            How We <span className="text-lines5">Elevate</span> Your Business ?
          </h2>
        </div>

        {/* Right section (blue) */}
        
        <div className="w-[28%]  bg-secondarycolor  py-20 h-full">
          <div className="">
            <div className="flex flex-col flex-wrap relative right-[40%] justify-center">
              <div
                className="bg-[#f8f6f8] w-[530px] h-48 rounded-xl shadow-2xl px-6 py-6 hover:scale-110  transition-transform hover:transform hover:z-10 hover:duration-500 hover:ease-in-out cursor-pointer group"
                style={{ "box-shadow": "0 8px 24px rgba(0, 0, 0, 0.2)" }}
              >
                <div className="pt-5 transition-all duration-500 ease-in-out">
                  <h2 className="font-bold text-gray-700 text-md">
                    1. Innovative Technology Integration
                  </h2>
                  <p className="pt-4 text-gray-500">
                    We empower your business with cutting-edge technologies,
                    optimizing processes and delivering solutions that boost
                    efficiency and future-proof your operations.
                  </p>
                </div>
              </div>

              <div
                className="bg-[#f8f6f8] w-[580px] h-48 rounded-xl relative right-44 hover:right-64 px-6 py-10 hover:scale-110 transition-all transform hover:z-10 hover:duration-500 hover:ease-in-out cursor-pointer z-[1000px]"
                style={{ boxShadow: "0 8px 24px rgba(0, 0, 0, 0.2)" }}
              >
                <h2 className="font-bold text-gray-700 text-md">
                  2. Data-Driven Business Transformation
                </h2>
                <p className="pt-4 text-gray-500">
                  We harness data analytics and automation to deliver actionable
                  insights, empowering smarter decision-making and sustainable
                  growth.
                </p>
              </div>

              <div
                className="bg-[#f8f6f8] w-[530px] h-48 rounded-xl shadow-2xl px-6 py-6 hover:scale-110  transition-transform hover:transform hover:z-10 hover:duration-500 hover:ease-in-out cursor-pointer group"
                style={{ "box-shadow": "0 8px 24px rgba(0, 0, 0, 0.2)" }}
              >
                <div className="pt-5 transition-all duration-500 ease-in-out">
                  <h2 className="font-bold text-gray-700 text-md">
                    3. Future-Proof Digital Ecosystems
                  </h2>
                  <p className="pt-4 text-gray-500">
                    We create future-proof digital ecosystems that are scalable,
                    secure, and high-performance, adapting effortlessly to your
                    evolving business needs.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
        
      </div>

      <div className="flex flex-col mx-2 md16:hidden gap-y-10 md1:mx-10 ">
        <div className="">
          <h2 className="text-xl font-bold text-center md16:text-4xl md5:text-3xl">
            How We <span className="text-lines5">Elevate</span> Your Business ?{" "}
          </h2>
        </div>
        <div className="flex flex-col items-center gap-5 mxl:flex-row">
          <div className="bg-[#f8f6f8] rounded-xl shadow-2xl px-4 mxl:py-4 py-8 h-90 hover:scale-[1.03] transition-all transform hover:z-10 duration-500 ease-in-out">
            <h2 className="text-sm font-bold text-gray-700">
              1. Innovative Technology Integration
            </h2>
            <p className="pt-4 text-sm text-gray-500">
              We empower your business with cutting-edge technologies,
              optimizing processes and delivering solutions that boost
              efficiency and future-proof your operations.
            </p>
          </div>
          <div className="bg-[#f8f6f8] rounded-xl shadow-2xl px-4 mxl:py-4 py-8 h-90 hover:scale-[1.03] transition-all transform hover:z-10 duration-500 ease-in-out">
            <h2 className="text-sm font-bold text-gray-700">
              2. Data-Driven Business Transformation
            </h2>
            <p className="pt-4 text-sm text-gray-500">
              We harness data analytics and automation to deliver actionable
              insights, empowering smarter decision-making and sustainable
              growth.
            </p>
          </div>
          <div className="bg-[#f8f6f8] rounded-xl shadow-2xl px-4 mxl:py-4 py-8 h-90 hover:scale-[1.03] transition-all transform hover:z-10 duration-500 ease-in-out">
            <h2 className="text-sm font-bold text-gray-700">
              3. Future-Proof Digital Ecosystems
            </h2>
            <p className="pt-4 text-sm text-gray-500">
              We create future-proof digital ecosystems that are scalable,
              secure, and high-performance, adapting effortlessly to your
              evolving business needs.
            </p>
          </div>
        </div>
      </div>
      
    </section>
  );
};

export default How_We_Elevate;

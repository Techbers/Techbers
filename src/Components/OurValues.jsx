import React from 'react';
import CountUp from "react-countup";
import { useInView } from 'react-intersection-observer';

const OurValues = () => {
  const { ref, inView } = useInView({
    triggerOnce: true,  // Ensures the animation only runs once
    threshold: 0.5      // Trigger when 50% of the element is in view
  });
  return (
    <section ref={ref} className="md4:mx-4 mx-[0.530rem] mt-20 md3:-mt-[350px]">
      <div className="">
        <div className="flex items-start justify-center">
          {/* <h2 className="px-4 text-3xl font-semibold leading-normal text-center text-lines2 md9:text-4xl md4:px-20">
          Our Core Beliefs
          </h2> */}
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-blue-500 to-purple-600">
            Case <span className="text-black">Studies</span>
          </h2>
        </div>


        <div className="flex justify-center md9:ml-10">
          <div className="grid grid-cols-2 pt-10 md8:grid-cols-5 md1:grid-cols-4 md4:grid-cols-3 md13:gap-x-40 md5:gap-x-40 md15:gap-x-48 gap-x-24 gap-y-10">

            <div className="flex flex-col px-2 ">
              <span className="">
                <img src="./group-male-icon.png" className="h-10 mb-1 md14:h-12" alt="" />
              </span>

              <span className="md14:text-[30px] md5:text-3xl text-xl flex gap-2 items-center font-semibold ">
                {inView && <CountUp end={4120} duration={6} />}
                <span className="text-[orange] text-2xl">+</span>
              </span>

              <span className="mt-2 md5:text-sm text-[12px] text-gray-500 ">
                Satisfied Clients
              </span>
            </div>

            <div className="flex flex-col mt-3 ">
              <span className="">
                <img src="./paper-plane-icon.png" className="h-6 mb-3 md14:h-7" alt="" />
              </span>
              <span className="md14:text-[30px] md5:text-3xl text-xl flex gap-2 items-center font-semibold ">
                {inView && <CountUp end={1000} duration={6} />}
                <span className="text-[orange] text-2xl">+</span>
              </span>
              <span className="mt-2 md5:text-sm text-[12px] text-gray-500">
                Completed Projects
              </span>
            </div>

            <div className="flex flex-col ">
              <span className="">
                <img src="./party-hat-icon.png" className="h-8 mb-3 md14:h-10" alt="" />
              </span>
              <span className="md14:text-[30px] md5:text-3xl text-xl flex gap-2 items-center font-semibold ">
                {inView && <CountUp end={28} duration={6} />}
                <span className="text-[orange] text-2xl">+</span>
              </span>
              <span className="mt-2 md5:text-sm text-[12px] text-gray-500">
                Year Of Experience
              </span>
            </div>

            <div className="flex flex-col ">
              <span className="">
                <img src="./earth-environment-care-icon.png" className="h-8 mb-3 md14:h-10" alt="" />
              </span>
              <span className="md14:text-[30px] md5:text-3xl text-xl flex gap-2 items-center font-semibold ">
                {inView && <CountUp end={187} duration={6} />}
                <span className="text-[orange] text-2xl">+</span>
              </span>
              <span className="mt-2 md5:text-sm text-[12px] text-gray-500">
                Professional Team
              </span>
            </div>

            <div className="flex flex-col ">
              <span className="">
                <img src="./home-icon.png" className="h-8 mb-4 md14:h-9" alt="" />
              </span>
              <span className="md14:text-[30px] md5:text-3xl text-xl flex gap-2 items-center font-semibold">
                {inView && <CountUp end={20} duration={6} />}
                <span className="text-[orange] text-2xl">+</span>
              </span>
              <span className="mt-2 md5:text-sm text-[12px] text-gray-500">
                Right Firms
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
export default OurValues;
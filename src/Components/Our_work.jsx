import React, { } from "react";
import { Link } from "react-router-dom";

const Our_work = () => {
  return (
    <section className="px-2 mt-20 md14:px-6 md21:px-16 md8:px-20">
      <div className="flex flex-col items-center justify-center md14:items-start md14:justify-start">
        <h2 className="text-3xl font-semibold leading-normal text-center text-lines6 md9:text-4xl ">
          Case Studies
        </h2>
        <p className="md14:pt-10 pt-5 md14:w-[400px] md14:text-start text-center text-sm text-gray-600">Explore our case studies to see how we've transformed challenges into impactful solutions.</p>
      </div>
      <div className="mt-5 md14:mt-12">
        <div className="grid items-start justify-center grid-cols-1 gap-4 md14:grid-cols-2">

          <div className="relative overflow-hidden inline-block rounded-xl mx2:h-[470px] cursor-pointer group">
            <Link to="/cases">
              <img
                src="Nike web.jpeg"
                className="w-full h-full transition-transform duration-700 transform group-hover:scale-105"
                alt="Nike"
              />
            </Link>

            <Link to="/cases">

              <div className="absolute inset-0 transition-opacity duration-700 bg-[#163653] opacity-40 group-hover:opacity-55 rounded-xl"></div>
            </Link>



            <div className="absolute mx2:inset-12 mx3:inset-7 inset-5 mx2:top-[85%] md14:top-[80%] top-[87%]  block group-hover:hidden">
              <h2 className="font-bold text-white mx2:text-2xl">NIKE</h2>
            </div>

            <Link to="/cases">
              <div className="absolute mx2:inset-12 mx3:inset-7 inset-5 mx2:top-[85%] mx3:top-[80%] md14:top-[74%] top-[80%] group-hover:block hidden opacity-1 transition-all duration-700 ease-in-out group-hover:animate-move-Up1">
                <div className="inline-block text-xs text-white mx3:text-sm mx2:text-lg group-hover:bg-white group-hover:text-black group-hover:px-2 group-hover:py-2 group-hover:rounded-sm group-hover:font-normal ">
                  <h2 className="">Read More </h2>
                </div>
              </div>
            </Link>


            {/* services Name */}
            <Link to="/cases">
              <div className="absolute hidden mx2:inset-12 mx3:inset-7 inset-5 group-hover:inline-block group-hover:animate-move-down2 mx2:top-[82%] mx3:top-[75%] md14:top-[67%] top-[75%]">
                <div className="flex items-center gap-4 transition-all duration-700 ease-in-out">
                  <h2 className="text-xs text-white mx3:text-sm mx2:text-lg">Website Development</h2>
                  <div className="text-sm text-orange-600 mx2:text-xl animate-move-left3">
                    <i class="fa-solid fa-arrow-right"></i>
                  </div>
                </div>

              </div>
            </Link>

          </div>

          <div className="relative overflow-hidden inline-block rounded-xl mx2:h-[470px] cursor-pointer group">
            <img
              src="Diagnosis and monitoring health system Dashboard.jpeg"
              className="w-full h-full transition-transform duration-700 transform group-hover:scale-105"
              alt="Nike"
            />
            <Link to="/cases">

              <div className="absolute inset-0 transition-opacity duration-700 bg-[#163653] opacity-40 group-hover:opacity-55 rounded-xl"></div>
            </Link>




            <div className="absolute mx2:inset-12 mx3:inset-7 inset-5 mx2:top-[85%] md14:top-[80%] top-[86%] block group-hover:hidden">
              <h2 className="font-bold text-white mx2:text-2xl">QuickBook</h2>
            </div>

            <Link to="/cases">
              <div className="absolute mx2:inset-12 mx3:inset-7 inset-5 mx2:top-[85%] mx3:top-[80%] md14:top-[74%] top-[80%] group-hover:block hidden opacity-1 transition-all duration-700 ease-in-out group-hover:animate-move-Up1">
                <div className="inline-block text-xs text-white mx3:text-sm mx2:text-lg group-hover:bg-white group-hover:text-black group-hover:px-2 group-hover:py-2 group-hover:rounded-sm group-hover:font-normal ">
                  <h2 className="">Read More </h2>
                </div>
              </div>
            </Link>

            {/* services Name */}
            <Link to="/cases">
              <div className="absolute hidden mx2:inset-12 mx3:inset-7 inset-5 group-hover:inline-block group-hover:animate-move-down2 mx2:top-[82%] mx3:top-[75%] md14:top-[67%] top-[75%]">
                <div className="flex items-center gap-4 transition-all duration-700 ease-in-out">
                  <h2 className="text-xs text-white mx3:text-sm mx2:text-lg">Website Development</h2>
                  <div className="text-sm text-orange-600 mx2:text-xl animate-move-left3">
                    <i class="fa-solid fa-arrow-right"></i>
                  </div>
                </div>

              </div>
            </Link>

          </div>

          <div className="relative inline-block overflow-hidden cursor-pointer mx2:h-[470px] rounded-xl group">
            <img
              src="Travel App - Dark UI.jpeg"
              className="w-full h-full transition-transform duration-700 transform group-hover:scale-105"
              alt="Nike"
            />
            <Link to="/cases">

              <div className="absolute inset-0 transition-opacity duration-700 bg-[#163653] opacity-40 group-hover:opacity-55 rounded-xl"></div>
            </Link>




            <div className="absolute mx2:inset-12 mx3:inset-7 inset-5 mx2:top-[85%] md14:top-[80%] top-[86%] block group-hover:hidden">
              <h2 className="font-bold text-white mx2:text-2xl">WanderNest</h2>
            </div>

            <Link to="/cases">
              <div className="absolute mx2:inset-12 mx3:inset-7 inset-5 mx2:top-[85%] mx3:top-[80%] md14:top-[74%] top-[80%] group-hover:block hidden opacity-1 transition-all duration-700 ease-in-out group-hover:animate-move-Up1">
                <div className="inline-block text-xs text-white mx3:text-sm mx2:text-lg group-hover:bg-white group-hover:text-black group-hover:px-2 group-hover:py-2 group-hover:rounded-sm group-hover:font-normal ">
                  <h2 className="">Read More </h2>
                </div>
              </div>
            </Link>

            {/* services Name */}
            <Link to="/cases">
              <div className="absolute hidden mx2:inset-12 mx3:inset-7 inset-5 group-hover:inline-block group-hover:animate-move-down2 mx2:top-[82%] mx3:top-[75%] md14:top-[67%] top-[75%]">
                <div className="flex items-center gap-4 transition-all duration-700 ease-in-out">
                  <h2 className="text-xs text-white mx3:text-sm mx2:text-lg">Mobile App Development</h2>
                  <div className="text-sm text-orange-600 mx2:text-xl animate-move-left3">
                    <i class="fa-solid fa-arrow-right"></i>
                  </div>
                </div>

              </div>
            </Link>

          </div>

          <div className="relative mx2:inline-block hidden overflow-hidden h-[955px] cursor-pointer rounded-xl group">
            <img
              src="E-commerce for cannabis products.jpeg"
              className="w-full h-full transition-transform duration-700 transform group-hover:scale-105"
              alt="Nike"
            />
            <Link to="/cases">

              <div className="absolute inset-0 transition-opacity duration-700 bg-[#163653] opacity-40 group-hover:opacity-55 rounded-xl"></div>
            </Link>





            <div className="absolute mx2:inset-12 mx3:inset-7 inset-5 mx2:top-[93%] top-[80%] block group-hover:hidden">
              <h2 className="font-bold text-white mx2:text-2xl">Connabis Lab</h2>
            </div>

            <Link to="/cases">
              <div className="absolute mx2:inset-12 mx3:inset-7 inset-5 mx2:top-[92%] mx3:top-[80%] md14:top-[74%] top-[80%] group-hover:block hidden opacity-1 transition-all duration-700 ease-in-out group-hover:animate-move-Up1">
                <div className="inline-block text-xs text-white mx3:text-sm mx2:text-lg group-hover:bg-white group-hover:text-black group-hover:px-2 group-hover:py-2 group-hover:rounded-sm group-hover:font-normal ">
                  <h2 className="">Read More </h2>
                </div>
              </div>
            </Link>

            {/* services Name */}
            <Link to="/cases">
              <div className="absolute hidden mx2:inset-12 mx3:inset-7 inset-5 group-hover:inline-block group-hover:animate-move-down2 mx2:top-[91%] mx3:top-[75%] top-[67%]">
                <div className="flex items-center gap-4 transition-all duration-700 ease-in-out">
                  <h2 className="text-xs text-white mx3:text-sm mx2:text-lg">Website Development</h2>
                  <div className="text-sm text-orange-600 mx2:text-xl animate-move-left3">
                    <i class="fa-solid fa-arrow-right"></i>
                  </div>
                </div>

              </div>
            </Link>

          </div>

          <div className="relative inline-block overflow-hidden cursor-pointer mx2:h-[470px] rounded-xl group mx2:top-[-103%]">
            <img
              src="Sleep tracker_ Little prince.jpeg"
              className="w-full h-full transition-transform duration-700 transform group-hover:scale-105"
              alt="Nike"
            />
            <Link to="/cases">

              <div className="absolute inset-0 transition-opacity duration-700 bg-[#163653] opacity-40 group-hover:opacity-55 rounded-xl"></div>
            </Link>




            <div className="absolute mx2:inset-12 mx3:inset-7 inset-5 mx2:top-[85%] md14:top-[80%] top-[86%] block group-hover:hidden">
              <h2 className="font-bold text-white mx2:text-2xl">SereniSleep</h2>
            </div>


            <Link to="/cases">
              <div className="absolute mx2:inset-12 mx3:inset-7 inset-5 mx2:top-[85%] mx3:top-[80%] md14:top-[74%] top-[80%] group-hover:block hidden opacity-1 transition-all duration-700 ease-in-out group-hover:animate-move-Up1">
                <div className="inline-block text-xs text-white mx3:text-sm mx2:text-lg group-hover:bg-white group-hover:text-black group-hover:px-2 group-hover:py-2 group-hover:rounded-sm group-hover:font-normal ">
                  <h2 className="">Read More </h2>
                </div>
              </div>
            </Link>

            {/* services Name */}
            <Link to="/cases">
              <div className="absolute hidden mx2:inset-12 mx3:inset-7 inset-5 group-hover:inline-block group-hover:animate-move-down2 mx2:top-[82%] mx3:top-[75%] md14:top-[67%] top-[75%]">
                <div className="flex items-center gap-4 transition-all duration-700 ease-in-out">
                  <h2 className="text-xs text-white mx3:text-sm mx2:text-lg">Mobile App Development</h2>
                  <div className="text-sm text-orange-600 mx2:text-xl animate-move-left3">
                    <i class="fa-solid fa-arrow-right"></i>
                  </div>
                </div>

              </div>
            </Link>


          </div>

          <div className="relative mx2:hidden inline-block overflow-hidden cursor-pointer mx2:h-[470px] rounded-xl group">
            <img
              src="UI Design.jpeg"
              className="w-full h-full transition-transform duration-700 transform group-hover:scale-105"
              alt="Nike"
            />
            <div className="absolute inset-0 transition-opacity duration-700 bg-[#163653] opacity-40 group-hover:opacity-55 rounded-xl"></div>



            <div className="absolute mx2:inset-12 mx3:inset-7 inset-5 mx2:top-[85%] md14:top-[80%] top-[86%] block group-hover:hidden">
              <h2 className="font-bold text-white mx2:text-2xl">SpinShop</h2>
            </div>

            <Link to="/cases">
              <div className="absolute mx2:inset-12 mx3:inset-7 inset-5 mx2:top-[85%] mx3:top-[80%] md14:top-[74%] top-[80%] group-hover:block hidden opacity-1 transition-all duration-700 ease-in-out group-hover:animate-move-Up1">
                <div className="inline-block text-xs text-white mx3:text-sm mx2:text-lg group-hover:bg-white group-hover:text-black group-hover:px-2 group-hover:py-2 group-hover:rounded-sm group-hover:font-normal ">
                  <h2 className="">Read More </h2>
                </div>
              </div>
            </Link>

            {/* services Name */}

            <Link to="/cases">
              <div className="absolute hidden mx2:inset-12 mx3:inset-7 inset-5 group-hover:inline-block group-hover:animate-move-down2 mx2:top-[82%] mx3:top-[75%] md14:top-[67%] top-[75%]">
                <div className="flex items-center gap-4 transition-all duration-700 ease-in-out">
                  <h2 className="text-xs text-white mx3:text-sm mx2:text-lg">Website Development</h2>
                  <div className="text-sm text-orange-600 mx2:text-xl animate-move-left3">
                    <i class="fa-solid fa-arrow-right"></i>
                  </div>
                </div>
              </div>
            </Link>
          </div>

          {/* <div className="relative mx2:hidden inline-block overflow-hidden cursor-pointer mx2:h-[470px] rounded-xl group">
            <img
              src="Bike Ecommerce App UI.jpeg"
              className="w-full h-full transition-transform duration-700 transform group-hover:scale-105"
              alt="Nike"
            />
            <div className="absolute inset-0 transition-opacity duration-700 bg-[#163653] opacity-40 group-hover:opacity-55 rounded-xl"></div>

            <div className="absolute inset-12 top-[85%] block group-hover:hidden">
              <h2 className="text-2xl font-bold text-white">SpinShop</h2>
            </div>

            <div className="absolute inset-12 top-[85%] group-hover:block hidden opacity-1 transition-opacity duration-700 ease-in-out">
              <div className="inline-block text-lg text-white group-hover:bg-white group-hover:text-black group-hover:px-2 group-hover:py-2 group-hover:rounded-sm group-hover:font-normal ">
                <h2 className="">Read More </h2>
              </div>
            </div>

            {/* services Name 

            <div className="absolute hidden inset-12 group-hover:inline-block group-hover:animate-move-down2 top-[82%] ">
              <div className="flex items-center gap-4 transition-all duration-700 ease-in-out">
                <h2 className="text-lg text-white">Mobile App Development</h2>
                <div className="text-xl text-orange-600 animate-move-left3">
                  <i class="fa-solid fa-arrow-right"></i>
                </div>
              </div>

            </div>

          </div>  */}
        </div>
      </div>
    </section>
  );
};

export default Our_work;

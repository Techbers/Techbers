import { Link } from "react-router-dom";
const Footer = () => {
  return (
    <section className="mt-20">
      <footer className="pb-10 md5:pt-20 md5:before:pb-14 pt-14 bg-secondarycolor">
        <div className="w-full max-w-full px-4 mx-auto">
          <div className="grid gap-12 xl:grid-cols-6 xl:gap-24">
            <div className="col-span-2 -mt-2">
              <Link to="/" className="flex items-center gap-2">
                <img
                  src="./TB.png"
                  className="h-10 transition-all ease-in-out prologo md1:h-[45px] md5:h-15"
                  alt=""
                />
                <h3 className="font-bold text-[18px] cursor-pointer text-white">
                  Techbers
                </h3>
              </Link>
              <p className="w-full my-3 md5:text-[17px] text-[14px] text-white dark:text-gray-400">
                Techbers Pioneering the future of software development. Dive
                into our innovative solutions to transform your ideas into
                reality with precision and speed.
              </p>
            </div>

            {/* Industries  */}

            <div>
              <h3 className="mb-6 md20:text-base min-[353px]:text-[13px] text-[12px]  font-semibold text-gray-400 uppercase dark:text-white flex items-center gap-2">
                <i className="fa-regular fa-circle-dot"></i>
                Industries
              </h3>
              <ul className="">
                <li className="mb-4 ">
                  <Link
                    to="/health"
                    className="font-medium md17:text-[15px] text-sm text-white dark:text-gray-400 dark:hover:text-white text-mains2"
                  >
                    Helth care
                  </Link>
                </li>
                <li className="mb-4">
                  <Link
                    to="/sports"
                    className="font-medium md17:text-[15px] text-sm text-white dark:text-gray-400 dark:hover:text-white text-mains2"
                  >
                    Sports
                  </Link>
                </li>
                <li className="mb-4">
                  <Link
                    to="/agriculture"
                    className="font-medium md17:text-[15px] text-sm text-white dark:text-gray-400 dark:hover:text-white text-mains2"
                  >
                    Agriculture
                  </Link>
                </li>
                <li className="mb-4">
                  <Link
                    to="/travel"
                    className="font-medium md17:text-[15px] text-sm text-white dark:text-gray-400 dark:hover:text-white text-mains2"
                  >
                    Travel
                  </Link>
                </li>

                <li className="mb-4">
                  <Link
                    to="/business"
                    className="font-medium md17:text-[15px] text-sm text-white dark:text-gray-400 dark:hover:text-white text-mains2"
                  >
                    Business
                  </Link>
                </li>
                <li className="mb-4">
                  <Link
                    to="/education"
                    className="font-medium md17:text-[15px] text-sm text-white dark:text-gray-400 dark:hover:text-white text-mains2"
                  >
                    Education
                  </Link>
                </li>
              </ul>
            </div>

            {/* Our Services  */}

            <div>
              <h3 className="mb-6 md20:text-base min-[353px]:text-[13px] text-[12px] font-semibold text-gray-400 uppercase dark:text-white flex items-center gap-2">
                <i className="fa-regular fa-circle-dot"></i>
                Services
              </h3>
              <ul>
                <li className="mb-4">
                  <Link
                    to="/web-application-development-service"
                    className="text-sm font-medium text-white md17:base dark:text-gray-400 dark:hover:text-white text-mains2"
                  >
                    Website Development
                  </Link>
                </li>
                <li className="mb-4">
                  <Link
                    to="/mobile-responsive-development-service"
                    className="font-medium md17:text-[15px] text-sm text-white dark:text-gray-400 dark:hover:text-white text-mains2"
                  >
                    Mobile Development
                  </Link>
                </li>
                <li className="mb-4">
                  <Link
                    to=""
                    className="font-medium md17:text-[15px] text-sm text-white dark:text-gray-400 dark:hover:text-white text-mains2"
                  >
                    Digital Marketing{" "}
                  </Link>
                </li>
                <li className="mb-4">
                  <Link
                    to="/branding-logo-design-services"
                    className="font-medium md17:text-[15px] text-sm text-white dark:text-gray-400 dark:hover:text-white text-mains2"
                  >
                    Logo Design
                  </Link>
                </li>
                <li className="mb-4">
                  <Link
                    to="/api-development-service"
                    className="font-medium md17:text-[15px] text-sm text-white dark:text-gray-400 dark:hover:text-white text-mains2"
                  >
                    API Development
                  </Link>
                </li>
                <li className="mb-4">
                  <Link
                    to=""
                    className="font-medium md17:text-[15px] text-sm text-white dark:text-gray-400 dark:hover:text-white text-mains2"
                  >
                    Hire as a Team
                  </Link>
                </li>
              </ul>
            </div>

            {/* Our Company  */}
            <div>
              <h3 className="mb-6 md20:text-base min-[353px]:text-[13px] text-[12px]  font-semibold text-gray-400 uppercase dark:text-white flex items-center gap-2">
                <i className="fa-regular fa-circle-dot"></i>
                Our Company
              </h3>
              <ul>
                <li className="mb-4">
                  <Link
                    to="/about-techber"
                    className="font-medium md17:text-[15px] text-sm text-white dark:text-gray-400 dark:hover:text-white text-mains2"
                  >
                    About Us
                  </Link>
                </li>
                <li className="mb-4">
                  <Link
                    to="https://flowbite.com/blocks/"
                    className="font-medium md17:text-[15px] text-sm text-white dark:text-gray-400 dark:hover:text-white text-mains2"
                  >
                    How We Work
                  </Link>
                </li>
                <li className="mb-4">
                  <Link
                    to="https://flowbite.com/figma/"
                    className="font-medium md17:text-[15px] text-sm text-white dark:text-gray-400 dark:hover:text-white text-mains2"
                  >
                    Testmonials
                  </Link>
                </li>

                <li className="mb-4">
                  <Link
                    to="https://flowbite.com/pro/"
                    className="font-medium md17:text-[15px] text-sm text-white dark:text-gray-400 dark:hover:text-white text-mains2"
                  >
                    Plans
                  </Link>
                </li>
              </ul>
            </div>

            {/* Contact us  */}

            <div>
              <h3 className="mb-6 md20:text-base min-[353px]:text-[13px] text-[12px]  font-semibold text-gray-400 uppercase dark:text-white flex items-center gap-2">
                <i className="fa-regular fa-circle-dot"></i>
                Contact Us
              </h3>
              <ul>
                <a href="https://www.google.com/maps/place/Techbers/@31.4133411,73.1115932,17z/data=!3m1!4b1!4m6!3m5!1s0x392269fad2e7e767:0x8804d34c9cb4f87b!8m2!3d31.4133365!4d73.1141681!16s%2Fg%2F11vx5s91m8?entry=ttu&g_ep=EgoyMDI0MTAwMi4xIKXMDSoASAFQAw%3D%3D">
                  <li className="flex items-center gap-2 mb-4">
                    <i className="text-white fa-solid fa-house"></i>
                    <p className="text-gray-400 md17:text-[15px] text-sm">
                      Mediacom plaza , Jarwa wala Road
                    </p>
                  </li>
                </a>
                <a
                  href="https://wa.me/923330434553" // WhatsApp API link
                  target="_blank" // Opens in a new tab
                  rel="noopener noreferrer" // Security for opening new tabs
                  className="flex items-center"
                >
                  <li className="flex items-center gap-2 mb-4">
                    <i className="text-white fa-solid fa-phone-volume"></i>
                    <p className="text-gray-400 md17:text-[15px] text-sm">
                      +923330434553
                    </p>
                  </li>
                </a>
              </ul>
            </div>
          </div>
          <hr className="my-8 border-color1 lg:my-12" />
          <div className="flex flex-col items-center justify-between gap-5 md12:flex-row">
            <span className="block text-sm font-thin leading-loose text-center text-white md12:text-start dark:text-gray-400">
              © 2022-<span id="currentYear">2024</span>{" "}
              <Link to="/" className="text-mains2">
                TechBers
              </Link>{" "}
              is a registered Software Company. All Rights Reserved.
            </span>

            <div className="flex gap-4">
              <a href="https://x.com/Techbers" target="_main">
                <div className="inline-block px-3 py-2 text-xl text-white transition-all duration-200 ease-in-out rounded-full cursor-pointer bg-primarycolor hover:text-blue-600 hover:scale-110 md5:hover:animate-move-up">
                  <i className="fa-brands fa-twitter"></i>
                </div>
              </a>

              <a
                href="https://www.facebook.com/profile.php?id=61556658746737&sk=reels_tab"
                target="_main"
              >
                <div className="inline-block px-3 py-2 text-xl text-white transition-all duration-200 ease-in-out rounded-full cursor-pointer bg-primarycolor hover:text-blue-600 hover:scale-110 md5:hover:animate-move-up">
                  <i className="fa-brands fa-facebook"></i>
                </div>
              </a>

              <a href="https://www.instagram.com/techbers170/" target="_main">
                <div className="inline-block px-3 py-2 text-xl text-white transition-all duration-200 ease-in-out rounded-full cursor-pointer bg-primarycolor hover:text-pink-500 hover:scale-110 md5:hover:animate-move-up">
                  <i className="fa-brands fa-instagram"></i>
                </div>
              </a>

              <a
                href="https://www.linkedin.com/company/102510512/admin/feed/posts/"
                target="_main"
              >
                <div className="inline-block px-3 py-2 text-xl text-white transition-all duration-200 ease-in-out rounded-full cursor-pointer bg-primarycolor hover:text-blue-600 hover:scale-110 md5:hover:animate-move-up">
                  <i className="fa-brands fa-linkedin"></i>
                </div>
              </a>

              <a href="https://pin.it/1NLRPypZg">
                <div className="inline-block px-3 py-2 text-xl text-white transition-all duration-200 ease-in-out rounded-full cursor-pointer bg-primarycolor hover:text-pink-500 hover:scale-110 md5:hover:animate-move-up">
                  <i class="fa-brands fa-dribbble"></i>
                </div>
              </a>
            </div>
          </div>
        </div>
      </footer>
    </section>
  );
};

export default Footer;

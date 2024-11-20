import { Link } from "react-router-dom";
import { useState, useEffect } from 'react';
import emailjs from 'emailjs-com';
const Footer = () => {
  const [data, setData] = useState({
    email: "",
  });
  const [formSubmitted, setFormSubmitted] = useState(false); // Track if form has been submitted

  const Handlechaging = (e) => {
    setData({
      ...data,
      email: e.target.value
    });
  };


  const [loading, setLoading] = useState(false);

  const HandleSubmit = (event) => {
    event.preventDefault();
    if (data.email) {
      setLoading(true); // Set loading to true before sending the email
      emailjs.send("service_qgme187", "template_rvou4rc", {
        from_email: data.email,
        to_name: "TechBers",
        to_email: "techbers170@gmail.com",
      }, "9_GtpFVdH7N156TS1")
        .then(() => {
          setData({ email: "" });
          setLoading(false); // Set loading to false after sending the email
          alert("Your subscription was successful!");
        })
        .catch((error) => {
          console.error("Error sending email:", error);
          setLoading(false); // Set loading to false in case of error
          alert("There was an issue with the subscription. Please try again.");
        });
    } else {
      alert("Please enter a valid email address.");
    }
  };




  return (
    <section className="mt-20">
      <footer className="md5:pt-16 md5:before:pb-14 pt-14 bg-secondarycolor">
        <div className="w-full max-w-full px-4 mx-auto mx3:px-10">

          <div className="grid grid-cols-1 md8:grid-cols-3">

            <div className="border-gray-600 xl:border-r-2">

              {/* Headings */}
              <div>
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


              {/* Contact us  */}

              <div className="pt-10">
                <h3 className="mb-6 md20:text-base min-[353px]:text-[13px] text-[12px]  font-semibold text-gray-400 uppercase dark:text-white">
                  <span className="text-mains2_pro ">Contact Us</span>
                </h3>
                <ul>

                  <li className="flex items-start gap-2 mb-4 w-80 ">
                    <a href="https://www.google.com/maps/place/Techbers/@31.4133411,73.1115932,17z/data=!3m1!4b1!4m6!3m5!1s0x392269fad2e7e767:0x8804d34c9cb4f87b!8m2!3d31.4133365!4d73.1141681!16s%2Fg%2F11vx5s91m8?entry=ttu&g_ep=EgoyMDI0MTAwMi4xIKXMDSoASAFQAw%3D%3D">
                      <i className="text-white fa-solid fa-house"></i>
                      <p className="text-gray-400 md17:text-[15px] text-sm">
                        Mediacom plaza , Jarwa wala Road , Faiswalbad , Pakistan
                      </p>
                    </a>

                  </li>

                  <li className="flex items-center mb-4">
                    <a
                      href="https://wa.me/923068641297" // WhatsApp API link
                      target="_blank" // Opens in a new tab
                      rel="noopener noreferrer" // Security for opening new tabs
                      className="flex items-center"
                    >
                      <i className="mr-3 text-white fa-solid fa-phone-volume"></i>
                      <p className="text-gray-400 md17:text-[15px] text-sm  hover:text-white transition-all duration-300 ease-in-out">
                        +92 (306) 8641297
                      </p>
                    </a>
                  </li>

                  <li className="flex items-center gap-2 mb-4">
                    <a
                      href="https://wa.me/923007953092" // WhatsApp API link
                      target="_blank" // Opens in a new tab
                      rel="noopener noreferrer" // Security for opening new tabs
                      className="flex items-center"
                    >
                      <i className="mr-3 text-white fa-solid fa-phone-volume"></i>
                      <p className="text-gray-400 md17:text-[15px] text-sm hover:text-white transition-all duration-300 ease-in-out">
                        +92 (300) 7953092
                      </p>
                    </a>

                  </li>
                </ul>
              </div>


              {/* Input Field */}

              <div className="pt-10">

                <h3 className="mb-6 md20:text-base min-[353px]:text-[13px] text-[12px]  font-semibold text-gray-400 uppercase dark:text-white flex items-center gap-2">
                  <span className="text-mains2_pro ">Newsletter</span>
                </h3>
                <div>
                  <form action="" onSubmit={HandleSubmit}>
                    <input
                      type="email"
                      id="input_field"
                      className="outline-none md5:h-12 h-10 items-start px-3 md5:w-[300px] w-[200px] rounded-l-md text-gray-500"
                      placeholder="Email"
                      onChange={Handlechaging}
                      value={data.email}
                    />
                    <button
                      type="submit"
                      className={`px-2 text-white ${loading ? "relative top-2.5 md5:py-[12px] py-10" : "md5:py-[12.5px] py-[10.5px]"} bg-[#0f2a42] hover:bg-primarycolor transition-all duration-300 ease-in-out hover:animate-move-up-down rounded-r-md`}
                    >
                      {loading ? <div role="status" id='loading'>
                        <svg aria-hidden="true" className="w-6 h-7 text-gray-400 animate-spin  fill-[#163653]" viewBox="0 0 100 101" fill="none" xmlns="http://www.w3.org/2000/svg">
                          <path d="M100 50.5908C100 78.2051 77.6142 100.591 50 100.591C22.3858 100.591 0 78.2051 0 50.5908C0 22.9766 22.3858 0.59082 50 0.59082C77.6142 0.59082 100 22.9766 100 50.5908ZM9.08144 50.5908C9.08144 73.1895 27.4013 91.5094 50 91.5094C72.5987 91.5094 90.9186 73.1895 90.9186 50.5908C90.9186 27.9921 72.5987 9.67226 50 9.67226C27.4013 9.67226 9.08144 27.9921 9.08144 50.5908Z" fill="currentColor" />
                          <path d="M93.9676 39.0409C96.393 38.4038 97.8624 35.9116 97.0079 33.5539C95.2932 28.8227 92.871 24.3692 89.8167 20.348C85.8452 15.1192 80.8826 10.7238 75.2124 7.41289C69.5422 4.10194 63.2754 1.94025 56.7698 1.05124C51.7666 0.367541 46.6976 0.446843 41.7345 1.27873C39.2613 1.69328 37.813 4.19778 38.4501 6.62326C39.0873 9.04874 41.5694 10.4717 44.0505 10.1071C47.8511 9.54855 51.7191 9.52689 55.5402 10.0491C60.8642 10.7766 65.9928 12.5457 70.6331 15.2552C75.2735 17.9648 79.3347 21.5619 82.5849 25.841C84.9175 28.9121 86.7997 32.2913 88.1811 35.8758C89.083 38.2158 91.5421 39.6781 93.9676 39.0409Z" fill="currentFill" />
                        </svg>
                        <span className="sr-only">Loading...</span>
                      </div> : "Subscribe"}
                    </button>
                  </form>


                </div>

              </div>

            </div>
            
            {/* services */}

            <div className="grid md8:grid-cols-3 grid-cols-2 gap-10 md8:ml-10 md8:min-w-[1000px] w-full md8:mt-0 mt-10">

              {/* Our Services  */}

              <div>
                <h3 className="mb-6 md20:text-base min-[353px]:text-[13px] text-[12px] font-semibold text-gray-400 uppercase dark:text-white flex items-center gap-2">
                  <i className="fa-regular fa-circle-dot"></i>
                  <span className="text-mains2_pro ">Services</span>
                </h3>
                <ul>
                  <li className="mb-4">
                    <Link
                      to="/web-development-service"
                      className="text-sm font-medium text-white md17:base dark:text-gray-400 dark:hover:text-white text-mains2"
                    >
                      Website Development
                    </Link>
                  </li>
                  <li className="mb-4">
                    <Link
                      to="/mobile-app-development-service"
                      className="font-medium md17:text-[15px] text-sm text-white dark:text-gray-400 dark:hover:text-white text-mains2"
                    >
                      Mobile App Development
                    </Link>
                  </li>
                  <li className="mb-4">
                    <Link
                      to="/dev-ops-service"
                      className="font-medium md17:text-[15px] text-sm text-white dark:text-gray-400 dark:hover:text-white text-mains2"
                    >
                      DevOps Service
                    </Link>
                  </li>
                  <li className="mb-4">
                    <Link
                      to="/ai-service"
                      className="font-medium md17:text-[15px] text-sm text-white dark:text-gray-400 dark:hover:text-white text-mains2"
                    >
                      AI Services
                    </Link>
                  </li>
                  <li className="mb-4">
                    <Link
                      to="/saas-product-service"
                      className="font-medium md17:text-[15px] text-sm text-white dark:text-gray-400 dark:hover:text-white text-mains2"
                    >
                      SaaS Products
                    </Link>
                  </li>
                  <li className="mb-4">
                    <Link
                      to="/blockchain-service"
                      className="font-medium md17:text-[15px] text-sm text-white dark:text-gray-400 dark:hover:text-white text-mains2"
                    >
                      Blockchain Solutions
                    </Link>
                  </li>


                </ul>
              </div>


              {/* Who we are   */}
              <div>
                <h3 className="mb-6 md20:text-base min-[353px]:text-[13px] text-[12px]  font-semibold text-gray-400 uppercase dark:text-white flex items-center gap-2">
                  <i className="fa-regular fa-circle-dot"></i>
                  <span className="text-mains2_pro ">Who We're</span>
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
                    <a
                      href="#process" // Changed from #Process to #process
                      className="font-medium md17:text-[15px] text-sm text-white dark:text-gray-400 dark:hover:text-white text-mains2"
                    >
                      How We Work
                    </a>
                  </li>
                  <li className="mb-4">
                    <a
                      href="#clients"
                      className="font-medium md17:text-[15px] text-sm text-white dark:text-gray-400 dark:hover:text-white text-mains2"
                    >
                      Client & Partners
                    </a>
                  </li>

                  <li className="mb-4">
                    <a
                      href="#Contactus"
                      className="font-medium md17:text-[15px] text-sm text-white dark:text-gray-400 dark:hover:text-white text-mains2"
                    >
                      Contact Us
                    </a>
                  </li>
                  <li className="mb-4">
                    <Link
                      to=""
                      className="font-medium md17:text-[15px] text-sm text-white dark:text-gray-400 dark:hover:text-white text-mains2"
                    >
                      Events
                    </Link>
                  </li>
                </ul>
              </div>


              {/* Insights  */}

              <div>
                <h3 className="mb-6 md20:text-base min-[353px]:text-[13px] text-[12px]  font-semibold text-gray-400 uppercase dark:text-white flex items-center gap-2">
                  <i className="fa-regular fa-circle-dot"></i>
                  <span className="text-mains2_pro ">Insights</span>
                </h3>
                <ul className="">
                  <li className="mb-4 ">
                    <Link
                      to="/cases"
                      className="font-medium md17:text-[15px] text-sm text-white dark:text-gray-400 dark:hover:text-white text-mains2"
                    >
                      Cases
                    </Link>
                  </li>
                  <li className="mb-4">
                    <Link
                      to="/sports"
                      className="font-medium md17:text-[15px] text-sm text-white dark:text-gray-400 dark:hover:text-white text-mains2"
                    >
                      Awards & Achivements
                    </Link>
                  </li>
                  <li className="mb-4">
                    <Link
                      to="/agriculture"
                      className="font-medium md17:text-[15px] text-sm text-white dark:text-gray-400 dark:hover:text-white text-mains2"
                    >
                      Testimonials
                    </Link>
                  </li>
                  <li className="mb-4">
                    <Link
                      to="/blogs"
                      className="font-medium md17:text-[15px] text-sm text-white dark:text-gray-400 dark:hover:text-white text-mains2"
                    >
                      Blog
                    </Link>
                  </li>

                </ul>
              </div>

              {/* social Media Logos */}

              <div className="hidden mx3:block">

                <h3 className="mb-6 md20:text-base min-[353px]:text-[13px] text-[12px]  font-semibold text-gray-400 uppercase dark:text-white flex items-center gap-2">
                  <span className="text-mains2_pro ">Follow Us</span>
                </h3>

                <div className="flex justify-start gap-4 ">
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
          </div>

        </div>
        {/* Social Media Links */}

        <div className="block mx3:hidden">

          <h3 className="mb-6 md20:text-base min-[353px]:text-[13px] text-[12px]  font-semibold text-gray-400 uppercase dark:text-white flex items-center gap-2 mx3:justify-start  justify-center">
            <span className="text-mains2_pro ">Follow Us</span>
          </h3>

          <div className="flex justify-center gap-4 mx3:justify-start ">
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


        <div className="py-2 mt-10 bg-primarycolor">
          <div className="flex items-center justify-center px-2">
            <span className="block text-sm font-thin leading-loose text-center text-white md12:text-start dark:text-gray-400">
              © 2022-<span id="currentYear">2024</span>{" "}
              <Link to="/" className="text-mains2_pro">
                TechBers
              </Link>{" "}
              is a registered Software Company. All Rights Reserved.
            </span>


          </div>
        </div>
      </footer>
    </section>
  );
};

export default Footer;

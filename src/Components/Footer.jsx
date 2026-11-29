import { Link } from "react-router-dom";
import { useState } from 'react';
import emailjs from 'emailjs-com';

const Footer = () => {
  const [data, setData] = useState({
    email: "",
  });
  const [loading, setLoading] = useState(false);

  const Handlechaging = (e) => {
    setData({
      ...data,
      [e.target.name]: e.target.value
    });
  };

  const HandleSubmit = (event) => {
    event.preventDefault();
    if (!data.email) {
      alert("Please enter a valid email address.");
      return;
    }

    setLoading(true);
    emailjs.send(
      "service_qgme187", 
      "template_rvou4rc", 
      {
        from_email: data.email,
        to_name: "TechBers",
        to_email: "techbers170@gmail.com",
      }, 
      "9_GtpFVdH7N156TS1"
    )
      .then(() => {
        setData({ email: "" });
        alert("Your subscription was successful!");
      })
      .catch((error) => {
        console.error("Error sending email:", error);
        alert("There was an issue with the subscription. Please try again.");
      })
      .finally(() => {
        setLoading(false);
      });
  };

  return (
    <section className="mt-20 relative">
      <footer className="pt-14 bg-gradient-to-br from-blue-900 to-indigo-900 md5:pt-16 md5:before:pb-14">
        <div className="w-full max-w-full mx-auto md4:px-4 px-[0.830rem]">
          <div className="grid grid-cols-1 md8:grid-cols-3">
            {/* First Column */}
            <div className="border-gray-600 xl:border-r-2">
              {/* Headings */}
              <div>
                <Link to="/" className="flex items-center gap-2">
                  <img
                    src="./TB.png"
                    className="h-10 transition-all ease-in-out prologo md1:h-[45px] md5:h-15"
                    alt="TechBers Logo"
                  />
                  <h3 className="text-[18px] font-bold text-white cursor-pointer">
                    Techbers
                  </h3>
                </Link>
                <p className="w-full my-3 text-[14px] text-white md5:text-[17px] dark:text-gray-400">
                  Techbers Pioneering the future of software development. Dive
                  into our innovative solutions to transform your ideas into
                  reality with precision and speed.
                </p>
              </div>

              {/* Contact us */}
              <div className="pt-10">
                <h3 className="mb-6 text-[12px] font-semibold text-gray-400 uppercase min-[353px]:text-[13px] md20:text-base dark:text-white">
                  <span className="text-mains2_pro">Contact Us</span>
                </h3>
                <ul>
                  <li className="flex flex-row items-start gap-2 mb-4 w-80">
                    <a 
                      href="https://www.google.com/maps/place/Techbers/@31.4133411,73.1115932,17z/data=!3m1!4b1!4m6!3m5!1s0x392269fad2e7e767:0x8804d34c9cb4f87b!8m2!3d31.4133365!4d73.1141681!16s%2Fg%2F11vx5s91m8?entry=ttu&g_ep=EgoyMDI0MTAwMi4xIKXMDSoASAFQAw%3D%3D" 
                      className="flex flex-row items-center gap-2 md8:items-start"
                    >
                      <i className="text-white fa-solid fa-house"></i>
                      <p className="text-sm text-gray-400 hover:text-white transition-all duration-300 ease-in-out md17:text-[15px]">
                        Mediacom plaza, Jarwa wala Road, Faisalabad, Pakistan
                      </p>
                    </a>
                  </li>

                  <li className="flex items-center mb-4">
                    <a
                      href="https://wa.me/923068641297"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center"
                    >
                      <i className="mr-3 text-white fa-solid fa-phone-volume"></i>
                      <p className="text-sm text-gray-400 hover:text-white transition-all duration-300 ease-in-out md17:text-[15px]">
                        +92 (306) 8641297
                      </p>
                    </a>
                  </li>

                  <li className="flex items-center gap-2 mb-4">
                    <a
                      href="https://wa.me/923007953092"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center"
                    >
                      <i className="mr-3 text-white fa-solid fa-phone-volume"></i>
                      <p className="text-sm text-gray-400 hover:text-white transition-all duration-300 ease-in-out md17:text-[15px]">
                        +92 (300) 7953092
                      </p>
                    </a>
                  </li>
                </ul>
              </div>

              {/* Newsletter */}
              <div className="pt-10">
                <h3 className="mb-6 text-[12px] font-semibold text-gray-400 uppercase min-[353px]:text-[13px] md20:text-base dark:text-white">
                  <span className="text-mains2_pro">Newsletter</span>
                </h3>
                <form onSubmit={HandleSubmit}>
                  <div className="flex">
                    <input
                      type="email"
                      name="email"
                      id="input_field"
                      className="h-10 px-3 text-gray-600 outline-none md5:w-[300px] w-[284px] rounded-l-md md5:h-12 focus:text-gray-700"
                      placeholder="Email"
                      onChange={Handlechaging}
                      value={data.email}
                      required
                    />
                    <button
                      type="submit"
                      disabled={loading}
                      className={`px-2 text-white bg-gradient-to-r from-blue-500 to-purple-600 hover:bg-primarycolor to-secondarycolor transition-all duration-300 ease-in-out rounded-r-md ${
                        loading ? "py-2.5" : "py-[10.5px] md5:py-[12.5px]"
                      }`}
                    >
                      {loading ? (
                        <div role="status" id="loading">
                          <svg 
                            aria-hidden="true" 
                            className="w-6 h-7 text-gray-400 animate-spin fill-[#163653]" 
                            viewBox="0 0 100 101" 
                            fill="none" 
                            xmlns="http://www.w3.org/2000/svg"
                          >
                            <path d="M100 50.5908C100 78.2051 77.6142 100.591 50 100.591C22.3858 100.591 0 78.2051 0 50.5908C0 22.9766 22.3858 0.59082 50 0.59082C77.6142 0.59082 100 22.9766 100 50.5908ZM9.08144 50.5908C9.08144 73.1895 27.4013 91.5094 50 91.5094C72.5987 91.5094 90.9186 73.1895 90.9186 50.5908C90.9186 27.9921 72.5987 9.67226 50 9.67226C27.4013 9.67226 9.08144 27.9921 9.08144 50.5908Z" fill="currentColor" />
                            <path d="M93.9676 39.0409C96.393 38.4038 97.8624 35.9116 97.0079 33.5539C95.2932 28.8227 92.871 24.3692 89.8167 20.348C85.8452 15.1192 80.8826 10.7238 75.2124 7.41289C69.5422 4.10194 63.2754 1.94025 56.7698 1.05124C51.7666 0.367541 46.6976 0.446843 41.7345 1.27873C39.2613 1.69328 37.813 4.19778 38.4501 6.62326C39.0873 9.04874 41.5694 10.4717 44.0505 10.1071C47.8511 9.54855 51.7191 9.52689 55.5402 10.0491C60.8642 10.7766 65.9928 12.5457 70.6331 15.2552C75.2735 17.9648 79.3347 21.5619 82.5849 25.841C84.9175 28.9121 86.7997 32.2913 88.1811 35.8758C89.083 38.2158 91.5421 39.6781 93.9676 39.0409Z" fill="currentFill" />
                          </svg>
                          <span className="sr-only">Loading...</span>
                        </div>
                      ) : "Subscribe"}
                    </button>
                  </div>
                </form>
              </div>
            </div>

            {/* Services and Links Columns */}
            <div className="grid w-full grid-cols-2 gap-10 mt-10 md8:grid-cols-3 md8:ml-10 md8:min-w-[1000px] md8:mt-0">
              {/* Services */}
              <div className="">
                <h3 className="mb-6 text-[12px] font-semibold text-gray-400 uppercase min-[353px]:text-[13px] md20:text-base dark:text-white flex flex-row gap-x-3 items-center">
                  <i className="fa-regular fa-circle-dot"></i>
                  <span className="text-mains2_pro">Services</span>
                </h3>
                <ul>
                  {[
                    { path: "/web-development-service", text: "Website Development" },
                    { path: "/mobile-app-development-service", text: "Mobile App Development" },
                    { path: "/dev-ops-service", text: "DevOps Service" },
                    { path: "/ai-service", text: "AI Services" },
                    { path: "/saas-product-service", text: "SaaS Products" },
                    { path: "/blockchain-service", text: "Blockchain Solutions" }
                  ].map((item, index) => (
                    <li key={index} className="mb-4">
                      <Link
                        to={item.path}
                        className="text-sm font-medium text-white md17:text-[15px] dark:text-gray-400 dark:hover:text-white text-mains2"
                      >
                        {item.text}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Who We Are */}
              <div>
                <h3 className="mb-6 text-[12px] font-semibold flex flex-row gap-x-3 items-center text-gray-400 uppercase min-[353px]:text-[13px] md20:text-base dark:text-white">
                  <i className="fa-regular fa-circle-dot"></i>
                  <span className="text-mains2_pro">Who We're</span>
                </h3>
                <ul>
                  {[
                    { path: "/about-techber", text: "About Us" },
                    { path: "#process", text: "How We Work" },
                    { path: "#clients", text: "Client & Partners" },
                    { path: "#Contactus", text: "Contact Us" }
                  ].map((item, index) => (
                    <li key={index} className="mb-4">
                      {item.path.startsWith("#") ? (
                        <a
                          href={item.path}
                          className="text-sm font-medium text-white md17:text-[15px] dark:text-gray-400 dark:hover:text-white text-mains2"
                        >
                          {item.text}
                        </a>
                      ) : (
                        <Link
                          to={item.path}
                          className="text-sm font-medium text-white md17:text-[15px] dark:text-gray-400 dark:hover:text-white text-mains2"
                        >
                          {item.text}
                        </Link>
                      )}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Insights */}
              <div>
                <h3 className="mb-6 text-[12px] font-semibold flex flex-row gap-x-3 items-center text-gray-400 uppercase min-[353px]:text-[13px] md20:text-base dark:text-white">
                  <i className="fa-regular fa-circle-dot"></i>
                  <span className="text-mains2_pro">Insights</span>
                </h3>
                <ul>
                  {[
                    { path: "/cases", text: "Cases" },
                    { path: "/sports", text: "Awards & Achievements" },
                    { path: "/agriculture", text: "Testimonials" },
                    { path: "/blogs", text: "Blog" }
                  ].map((item, index) => (
                    <li key={index} className="mb-4">
                      <Link
                        to={item.path}
                        className="text-sm font-medium text-white md17:text-[15px] dark:text-gray-400 dark:hover:text-white text-mains2"
                      >
                        {item.text}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Social Media (Desktop) */}
              <div className="hidden mx3:block">
                <h3 className="mb-6 text-[12px] font-semibold text-gray-400 uppercase min-[353px]:text-[13px] md20:text-base dark:text-white">
                  <span className="text-mains2_pro">Follow Us</span>
                </h3>
                <div className="flex gap-4">
                  {[
                    { url: "https://x.com/Techbers", icon: "fa-twitter", color: "hover:text-blue-600" },
                    { url: "https://www.facebook.com/profile.php?id=61556658746737&sk=reels_tab", icon: "fa-facebook", color: "hover:text-blue-600" },
                    { url: "https://www.instagram.com/techbers170/", icon: "fa-instagram", color: "hover:text-pink-500" },
                    { url: "https://www.linkedin.com/company/102510512/admin/feed/posts/", icon: "fa-linkedin", color: "hover:text-blue-600" },
                    { url: "https://pin.it/1NLRPypZg", icon: "fa-dribbble", color: "hover:text-pink-500" }
                  ].map((social, index) => (
                    <a key={index} href={social.url} target="_blank" rel="noopener noreferrer">
                      <div className={`inline-block px-3 py-2 text-xl text-white transition-all duration-200 ease-in-out rounded-full cursor-pointer bg-[#2466a0] ${social.color} hover:scale-110 mxl:hover:animate-move-up`}>
                        <i className={`fa-brands ${social.icon}`}></i>
                      </div>
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Social Media (Mobile) */}
          <div className="block mx3:hidden">
            <h3 className="mb-6 text-[12px] font-semibold text-gray-400 uppercase min-[353px]:text-[13px] md20:text-base dark:text-white text-center mx3:text-left">
              <span className="text-mains2_pro">Follow Us</span>
            </h3>
            <div className="flex justify-center gap-4 mx3:justify-start">
              {[
                { url: "https://x.com/Techbers", icon: "fa-twitter", color: "hover:text-blue-600" },
                { url: "https://www.facebook.com/profile.php?id=61556658746737&sk=reels_tab", icon: "fa-facebook", color: "hover:text-blue-600" },
                { url: "https://www.instagram.com/techbers170/", icon: "fa-instagram", color: "hover:text-pink-500" },
                { url: "https://www.linkedin.com/company/102510512/admin/feed/posts/", icon: "fa-linkedin", color: "hover:text-blue-600" },
                { url: "https://pin.it/1NLRPypZg", icon: "fa-dribbble", color: "hover:text-pink-500" }
              ].map((social, index) => (
                <a key={index} href={social.url} target="_blank" rel="noopener noreferrer">
                  <div className={`inline-block px-3 py-2 text-xl text-white transition-all duration-200 ease-in-out rounded-full cursor-pointer bg-[#2466a0] ${social.color} hover:scale-110 mxl:hover:animate-move-up`}>
                    <i className={`fa-brands ${social.icon}`}></i>
                  </div>
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom section */}
        <div className="py-2 mt-10 bg-[#0083fd81]">
          <div className="flex items-center justify-center px-2">
            <span className="block text-sm font-thin leading-loose text-center text-white opacity-90 md12:text-start dark:text-gray-400">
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
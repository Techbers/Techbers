import { useState } from "react";
import emailjs from "emailjs-com";

const Get_in_touch = () => {
  const [data, setData] = useState({
    name: "",
    email: "",
    message: "",
    organization: "",
    service: "",
  });

  const Handlechaging = (event) => {
    const { name, value } = event.target; // Get the name and value from the select element
    setData({ ...data, [name]: value }); // Update the state with the selected value
  };

  const [formSubmitted, setFormSubmitted] = useState(false); // Track if form has been submitted

  const HandleSubmit = (event) => {
    event.preventDefault();

    // Check if name, email, message, organization, and service are not empty
    if (
      data.name &&
      data.email &&
      data.message &&
      data.organization &&
      data.service
    ) {
      setFormSubmitted(true);
      setShowSuccessAlert(true);
      emailjs
        .send(
          "service_qgme187",
          "template_rvou4rc",
          {
            from_name: data.name,
            from_email: data.email,
            to_name: "TechBers",
            to_email: "techbers170@gmail.com",
            message: data.message,
            organization: data.organization,
            service: data.service,
          },
          "9_GtpFVdH7N156TS1"
        )

        .then(() => {
          setShowSuccessAlert(false); // Hide loading spinner

          setData({
            name: "",
            email: "",
            message: "",
            organization: "",
            service: "",
          });

          document.getElementById("form-field-privacy_policy").checked = false;
        })
        .catch((error) => {
          setShowAlert(true);
          console.error("Error sending email:", error);
          setShowSuccessAlert(false); // Hide loading spinner
        });
    } else {
      setShowAlert(true); // Show error alert if fields are empty
    }
  };

  const [showSuccessAlert, setShowSuccessAlert] = useState(false);
  const [showAlert, setShowAlert] = useState(false);

  const [showAlert2, setShowAlert2] = useState(false);

  const clickclose2 = () => {
    setShowAlert2(false);
  };

  const clickclose = () => {
    setShowAlert(false);
  };

  return (
    <section className="mx-4 my-10">
      <div className="items-start justify-between gap-20 my-20 md10:flex">
        <div className="min-w-[50%] mt-10">
          <h2 className="text-4xl font-semibold leading-[1.3]">
            Fill out the contact form
          </h2>
          {/* Alerts Error */}
          <div className="">
            {showAlert && !formSubmitted && (
              <div className="relative flex items-center justify-center mx-4 md14:mx-0">
                <div className="bg-white max-w-[100%]  z-[1000]  absolute top-[300px] rounded-xl shadow-2xl  px-10 py-10">
                  <h3 className="text-xl font-semibold text-center">
                    Something is wrong with your Contact!
                  </h3>
                  <p className="pt-6 pb-4 font-semibold text-center">
                    Please Re-check your Contact Info And Try Again
                  </p>
                  <span className="flex items-center justify-center pt-5 pb-3 text-7xl">
                    😥
                  </span>
                  <span
                    className="absolute cursor-pointer -top-2 -right-1"
                    onClick={clickclose}
                  >
                    <i className="text-2xl transition-all duration-300 ease-in-out fa-solid fa-circle-xmark hover:text-red-500"></i>
                  </span>
                </div>
              </div>
            )}
          </div>

          {/* Alerts congratulations */}
          <div className="">
            {showAlert2 && !formSubmitted && (
              <div className="relative flex items-center justify-center mx-4 md14:mx-0">
                <div className="bg-white max-w-[100%]  z-[1000]  absolute top-[300px]  rounded-xl shadow-2xl  px-10 py-10">
                  <h3 className="text-xl font-semibold text-center">
                    Thank you sincerely for your message!
                  </h3>
                  <p className="pt-6 pb-4 font-semibold leading-relaxed text-center">
                    We appreciate your message and will respond shortly. <br />{" "}
                    Thank you for reaching out to us.
                  </p>
                  <span className="flex items-center justify-center pt-5 pb-3 text-7xl">
                    😀
                  </span>
                  <span
                    className="absolute cursor-pointer -top-2 -right-1"
                    onClick={clickclose2}
                  >
                    <i className="text-2xl transition-all duration-300 ease-in-out fa-solid fa-circle-xmark hover:text-red-500"></i>
                  </span>
                </div>
              </div>
            )}
          </div>
          {/* Form */}

          <div className="px-10 mt-8 bg-secondarycolor py-14 rounded-xl ">
            <form
              action=""
              className="flex flex-col gap-10 mt-10"
              onSubmit={HandleSubmit}
            >
              <label htmlFor="Name">
                <input
                  type="text"
                  className="border-b-[1px] w-full bg-transparent text-[#f3f3fe] text-sm border-[#f7f7fe] outline-none pb-2 px-1"
                  id="Name"
                  name="name"
                  value={data.name}
                  onChange={Handlechaging}
                  placeholder="Name"
                />
              </label>

              <label htmlFor="Email">
                <input
                  type="email"
                  className="border-b-[1px] bg-transparent text-[#f3f3fe] border-[#f7f7fe]  outline-none pb-2 px-1 w-full my-10"
                  id="Email"
                  name="email"
                  placeholder="Email"
                  value={data.email}
                  onChange={Handlechaging}
                />
              </label>

              <label htmlFor="message">
                <textarea
                  name="message"
                  id=""
                  rows="1"
                  className="border-b-[1px] text-[#f3f3fe] bg-transparent border-[#f7f7fe] w-full outline-none"
                  placeholder="About Your project"
                  value={data.message}
                  onChange={Handlechaging}
                ></textarea>
              </label>

              <label htmlFor="organization">
                <input
                  type="text"
                  className="border-b-[1px] bg-transparent text-[#f3f3fe] border-[#f7f7fe]  outline-none pb-2 px-1 w-full my-10"
                  id="organization"
                  name="organization"
                  placeholder="Your Organization"
                  value={data.organization}
                  onChange={Handlechaging}
                />
              </label>

              <label htmlFor="">
                <select
                  name="service"
                  className="bg-transparent text-[#f3f3fe] w-full cursor-pointer border-[#f7f7fe] border-b pb-3"
                  value={data.service}
                  onChange={Handlechaging}
                  required // Add the required attribute to make the field mandatory
                >
                  <option value="" disabled>
                    Select the Service you Need
                  </option>
                  <option
                    value="Front-end-development"
                    className="text-[#03030e]"
                  >
                    Front-end-development
                  </option>
                  <option
                    value="Back-end-development"
                    className="text-[#03030e]"
                  >
                    Back-end-development
                  </option>
                  <option
                    value="Full-end-development"
                    className="text-[#03030e]"
                  >
                    Full-end-development
                  </option>
                  <option value="Graphic Designing" className="text-[#03030e]">
                    Graphic Designing
                  </option>
                  <option value="Logo Making" className="text-[#03030e]">
                    Logo Making
                  </option>
                  <option value="UI/UX designing" className="text-[#03030e]">
                    UI/UX designing
                  </option>
                </select>
              </label>

              <div className="flex items-center justify-start">
                <button
                  className="flex items-center gap-4 px-3 py-2 text-white rounded button bg-servicecolor"
                  type="submit"
                >
                  Submit
                  {showSuccessAlert && (
                    <div role="status" id="loading">
                      <svg
                        aria-hidden="true"
                        className="w-6 h-7 text-gray-400 animate-spin  fill-[#163653]"
                        viewBox="0 0 100 101"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <path
                          d="M100 50.5908C100 78.2051 77.6142 100.591 50 100.591C22.3858 100.591 0 78.2051 0 50.5908C0 22.9766 22.3858 0.59082 50 0.59082C77.6142 0.59082 100 22.9766 100 50.5908ZM9.08144 50.5908C9.08144 73.1895 27.4013 91.5094 50 91.5094C72.5987 91.5094 90.9186 73.1895 90.9186 50.5908C90.9186 27.9921 72.5987 9.67226 50 9.67226C27.4013 9.67226 9.08144 27.9921 9.08144 50.5908Z"
                          fill="currentColor"
                        />
                        <path
                          d="M93.9676 39.0409C96.393 38.4038 97.8624 35.9116 97.0079 33.5539C95.2932 28.8227 92.871 24.3692 89.8167 20.348C85.8452 15.1192 80.8826 10.7238 75.2124 7.41289C69.5422 4.10194 63.2754 1.94025 56.7698 1.05124C51.7666 0.367541 46.6976 0.446843 41.7345 1.27873C39.2613 1.69328 37.813 4.19778 38.4501 6.62326C39.0873 9.04874 41.5694 10.4717 44.0505 10.1071C47.8511 9.54855 51.7191 9.52689 55.5402 10.0491C60.8642 10.7766 65.9928 12.5457 70.6331 15.2552C75.2735 17.9648 79.3347 21.5619 82.5849 25.841C84.9175 28.9121 86.7997 32.2913 88.1811 35.8758C89.083 38.2158 91.5421 39.6781 93.9676 39.0409Z"
                          fill="currentFill"
                        />
                      </svg>
                      <span className="sr-only">Loading...</span>
                    </div>
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>

        <div className="mt-14">
          <h2 className="text-4xl font-semibold">What Our vision ?</h2>

          <ul className="flex flex-col mt-5 gap-y-10">
            <li className="flex items-center gap-4">
              <i className="fa-regular fa-circle-dot text-color2"></i>
              <p>
                Exceptional customer satisfaction: Our company consistently
                receives glowing feedback from clients, showcasing our
                dedication to their needs and satisfaction.
              </p>
            </li>
            <li className="flex items-center gap-4">
              <i className="fa-regular fa-circle-dot text-color2"></i>
              <p>
                Continuous expansion: With each passing year, our company growth
                trajectory surpasses expectations, a testament to our innovative
                strategies and customer-centric approach.
              </p>
            </li>
            <li className="flex items-center gap-4">
              <i className="fa-regular fa-circle-dot text-color2"></i>
              <p>
                Personalized attention: We prioritize individualized care,
                ensuring every client receives tailored solutions and support to
                meet their unique requirements.
              </p>
            </li>
            <li className="flex items-center gap-4">
              <i className="fa-regular fa-circle-dot text-color2"></i>
              <p>
                Proven track record: Our company stellar performance and success
                stories speak volumes about our reliability and commitment to
                delivering top-notch service.
              </p>
            </li>
            <li className="flex items-center gap-4">
              <i className="fa-regular fa-circle-dot text-color2"></i>
              <p>
                Strong client relationships: We cultivate lasting partnerships
                built on trust, transparency, and a genuine commitment to our
                clients' success, fostering loyalty and repeat business.
              </p>
            </li>

            <li className="flex items-center gap-4">
              <i className="fa-regular fa-circle-dot text-color2"></i>
              <p>
                We boast a team of highly skilled professionals who are
                passionate about delivering excellence, driving our company's
                growth and ensuring unparalleled service delivery.
              </p>
            </li>
            <li className="flex items-center gap-4">
              <i className="fa-regular fa-circle-dot text-color2"></i>
              <p>
                {" "}
                Beyond business success, our company is deeply committed to
                giving back to the community through various initiatives,
                fostering goodwill and making a positive impact beyond the
                bottom line.
              </p>
            </li>
          </ul>
        </div>
      </div>
      <div className="items-start justify-between gap-40 md10:flex ">
        <div className="max-w-[700px]">
          <h2 className="text-4xl font-semibold ">
            Let's create some good together!
          </h2>
          <p className="pt-3">
            Whether you're diving into a new, groundbreaking venture or seeking
            support with an ongoing project, we've got your back.
          </p>
          <p className="pt-8">
            Techbers stands as the premier destination for those seeking
            top-tier solutions in custom website development, graphic design,
            and a myriad of other technological offerings. With a steadfast
            dedication to pushing the boundaries of innovation, we pride
            ourselves on delivering nothing short of the extraordinary.{" "}
          </p>
          <p className="pt-8">
            In the realm of graphic design, our team of creative virtuosos
            transforms concepts into captivating visual masterpieces. Whether
            you're in need of striking branding elements, captivating marketing
            collateral, or immersive multimedia experiences, our designers are
            poised to bring your vision to life with unparalleled flair and
            finesse.
          </p>
          <p className="pt-8">
            Our custom website development services are meticulously crafted to
            exceed expectations, offering bespoke solutions that perfectly align
            with your business objectives. From intuitive user interfaces to
            seamless backend functionality, we ensure that every aspect of your
            digital presence is optimized for success.
          </p>
          <p className="pt-8">
            Custom Website Development: At Techbers, we understand that your
            online presence is more than just a website—it's your digital
            storefront, your virtual handshake with the world. That's why our
            team of expert developers works tirelessly to create bespoke
            websites that not only captivate audiences but also drive results.
            From responsive design to seamless functionality, we ensure that
            every aspect of your website is optimized for success.
          </p>
        </div>
        <div className="">
          <img
            src="Best Website Designing and Development Companies in Qatar.jpg"
            className="w-full md10:h-[100vh] md10:mt-0 mt-10 h-[40vh]   rounded-2xl"
            alt=""
          />
        </div>
      </div>
    </section>
  );
};

export default Get_in_touch;

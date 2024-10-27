import { clientdatasucc } from "../Constants/Clientsdata";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { motion } from "framer-motion";

const Clients = () => {
  const settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 3000,
    // prevArrow: <SampleArrow direction="prev" />,
    // nextArrow: <SampleArrow direction="next" />,
  };

  return (
    <section className={`bg-servicecolortec py-14 md5:px-4 px-2`}>
      <div className="pb-10 text-center md10:pb-16 md15:px-10 md3:text-start">
      <div className="flex items-start justify-center">
          <h2 className="px-4 text-3xl font-semibold leading-normal text-center text-lines3 md9:text-4xl md4:px-20">
            Our proficiency in technology
          </h2>
        </div>
      </div>
      <Slider {...settings} className="custom-slider">
        {clientdatasucc.map((client) => (
          <div key={client.id} className="">
            <div className="flex flex-col items-start justify-center gap-16 px-6 py-6 text-white bg-secondarycolor cursor-grab md3:px-10 md3:py-10 rounded-xl md10:flex-row md10:max-w-fit md10:mx-auto">

              <div className="hidden md10:block">
                <img
                  src={client.img}
                  className="rounded-lg min-w-[500px] max-h-[520px]"
                  alt=""
                />
              </div>



              <div className="md10:max-w-[750px] min-h-[520px] flex flex-col justify-between">

                <div className="flex items-center justify-between gap-10 md15:hidden">
                  <div className="px-2 py-1 text-xs text-center rounded bg-servicecolor md15:text-base md17:text-sm">
                    <h2>{client.title}</h2>
                  </div>
                  {/* <div>
                    <i className={client.logo}></i>
                  </div> */}
                  <div className="flex items-center justify-center gap-2 px-3 py-1 text-xs rounded bg-servicecolor md15:text-base">
                    <img src={client.countrylogo} className="h-3" alt="" />
                    <p className="text-xs md15:text-base md17:text-sm">{client.country}</p>
                  </div>
                </div>

                {/* first response  */}

                <div className="items-center justify-between hidden md15:flex">
                  <div className="flex items-center gap-4">
                    <h2 className="bg-servicecolor px-3 py-1 md15:text-base text-  w-[130px] text-center rounded">
                      {client.title}
                    </h2>
                    {/* <i className={client.logo}></i> */}
                  </div>
                  <div className="hidden md15:block">
                    <button
                      type="button"
                      className="flex items-center gap-2 px-3 py-2 text-sm rounded-lg md15:text-base bg-servicecolor"
                    >

                      <img src={client.countrylogo} className="h-3" alt="" />
                      {client.country}
                    </button>
                  </div>
                </div>


                <div className="block mt-6 md10:hidden md17:mt-0">
                  <img
                    src={client.img}
                    className="rounded-lg w-[170px] h-[150px]"
                    alt=""
                  />
                </div>


                <div className="block mt-6 md10:hidden md17:mt-0">
                  <p className="md3:text-[16px] text-sm">{client.desc.slice(0, 350)} . . .</p>
                </div>

                <div className="hidden mt-8 md10:block">
                  <p className="md3:text-[16px] text-sm leading-relaxed">{client.desc.slice(0, 900)} . . .</p>
                </div>

                <div className="justify-between mt-10 md3:mt-20 md15:flex md4:gap-10 md4:justify-start">
                  <button
                    type="button"
                    className="flex items-center justify-between w-full gap-3 px-4 py-3 mb-4 text-sm button bg-servicecolor md15:w-max md15:justify-start md11:text-base"
                  >
                    Explore more
                    <i className="fa-solid fa-arrow-right"></i>
                  </button>
                  <button
                    type="button"
                    className="flex items-center justify-between w-full gap-3 px-4 py-3 mb-4 text-sm button bg-servicecolor md15:w-max md15:justify-start md11:text-base"
                  >
                    View Case Study
                    <i className="fa-solid fa-arrow-right"></i>
                  </button>
                </div>

              </div>
            </div>
          </div>
        ))}
      </Slider>
    </section>
  );
};

export default Clients;

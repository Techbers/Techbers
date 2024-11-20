// Services.js
import { coreservice } from "../Constants";
import { Link } from "react-router-dom";

const Services = () => {
  return (
    <section className="px-4 my-10 md2:px-20 mxl:px-10 md16:px-44 md5:my-16 bg-techcolor py-14">
      <div>
        <div className="flex items-start justify-center">
          <h2 className="px-4 text-2xl font-semibold leading-normal text-center text-lines3 md9:text-lines md9:text-4xl md5:text-3xl md4:px-20">
            We serve diverse primary industries
          </h2>
        </div>
        <p className="mt-3 text-sm leading-6 text-center md9:mt-10 md9:text-md">
          Techbers drives innovation and accelerates business growth by
          delivering Intelligent Solutions that digitally transform your
          operations. Harnessing cutting-edge technologies, we offer an array of
          services designed to elevate your business, ensuring your products and
          processes stay at the forefront of the digital landscape.
        </p>
        <div className="grid grid-cols-1 gap-3 mt-10 md10:grid-cols-3 md4:grid-cols-2">
          {coreservice.map((serve) => (
            <Link to={serve.link} key={serve.link}>
              <div
                className="services-card bg-servicecolor z-100 group transition-all duration-300 ease-in-out h-[210px] px-4 py-8 text-black rounded-lg 
                hover:bg-gradient-to-br hover:from-[#163653] hover:to-[#84848C40]
                group-hover:animate-move-up-down2"
              >
                {" "}
                {/* Animation on hover */}
                <div className="flex items-center gap-5 mb-6">
                  <img
                    src={serve.icon}
                    className="h-12 icon-image mxl:h-14 md4:h-12 group-hover:animate-bounceWave"
                    alt={`${serve.title} icon`} // Improved accessibility
                  />
                  <h3 className="font-semibold transition-all ease-in-out md4:text-lg text-md duration-400 text-color2 group-hover:text-white">
                    {serve.title}
                  </h3>
                </div>
                <p className="md4:text-[17px] md5:text-md text-sm text-center py-2 group-hover:text-white transition-all duration-400 ease-in-out">
                  {serve.descrip}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;

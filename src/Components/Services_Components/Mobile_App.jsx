import React from 'react';
import { coreservice2 } from '../../Constants';
import Technologies_ferm from './Technologies_ferm';
import { Link } from 'react-router-dom';

const Mobile_App = () => {
  return (
    <>
      <Prideframs />
      <section className='mx-3 mxl:mx-4 my-40'>
        <div className="flex items-start justify-center">
          <h2 className="px-4 text-2xl font-semibold leading-normal text-center text-lines3 md9:text-4xl md5:text-3xl md4:px-20">
            Comprehensive Mobile Development
          </h2>
        </div>

        <p className="mt-3 leading-6 md1:px-52 md3:px-44 md4:px-16 md5:px-10 px-1 text-center text-md md9:mt-10">
          Accelerate app development and enhance security with Techbers! Leverage DevOps, microservices, and containerization for faster releases, seamless scalability, and a future-ready mobile experience.
        </p>

        <div className="grid items-start grid-cols-1 gap-3 mt-10 md10:grid-cols-3 md4:grid-cols-2 justify-items-center">
          {coreservice2.map((serve, index) => (
            <div
              key={index}
              className={`services-card bg-servicecolor z-100 group transition-all duration-300 ease-in-out h-full px-4 py-4 text-black rounded-lg 
                hover:bg-gradient-to-br mxl:hover:from-[#163653] mxl:hover:to-[#84848C40] group
                group-hover:animate-move-up-down2
                ${index === coreservice2.length - 1 && coreservice2.length % 3 === 1 ? 'md10:justify-self-center' : ''}`}
            >
              {/* Animation on hover */}
              <div className="flex items-center gap-5 mb-2">
                <h3 className="font-semibold transition-all ease-in-out md4:text-lg group-hover:animate-move-up-down2 text-md duration-400 text-color2 group-hover:text-white mx1:group-hover:text-white">
                  {serve.title}
                </h3>
              </div>
              <p className="md4:text-[15px] md5:text-md text-sm mx3:py-2 text-gray-600 group-hover:animate-move-up-down mx1:group-hover:text-white group-hover:text-white  transition-all duration-400 leading-6 ease-in-out">
                {serve.descrip}
              </p>
            </div>
          ))}
        </div>


        <Our_Mobile_work />

        <Why_Choose_Mobile />

      </section>
    </>

  );
};


const Prideframs = () => {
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
}


const Our_Mobile_work = () => {
  return (
    <section className='pt-16'>
      <div className="flex items-start justify-center">
        <h2 className="px-4 text-2xl font-semibold leading-normal text-center text-lines3 md9:text-4xl md5:text-3xl md4:px-20">
          Insights from Our Specialists
        </h2>
      </div>

      <div className="py-4 border border-color3 md2:my-24 my-14 rounded-xl">
        <div className="grid items-start gap-16 mx-2 md5:mx-4 md2:grid-cols-2">
          <Link to="/cases" >
            <div className="bg-purple-300 py-4 rounded-xl max-w-full hover:transition-transform hover:scale-[1.02] duration-500 md2:mt-0 -mt-10">
              <img
                src="./Sleep tracker_ Little prince.jpeg"
                className=" px-4 w-full md15:h-full h-[220px] "
                // style={{borderRadius:"3px"}}
                alt=""
              />
            </div>
          </Link>
          <div className="">
            <div className="">
              <Link to="" >
                <h2 className="inline-block px-4 py-1 text-sm font-bold text-white uppercase bg-purple-400 rounded">
                  NightPulse
                </h2>
              </Link>
              <div>
                <h1 className="py-8 text-3xl">
                  <span className="border-b-[2px] border-purple-400  hover:text-white hover:px-2 pb-1 hover:bg-purple-400 hover:border-transparent">
                    <Link to="" >
                      NightPulse
                    </Link>
                  </span>
                </h1>
              </div>
              <p className="">
                NightPulse is our project dedicated to enhancing sleep quality through advanced tracking and personalized insights. The app provides users with detailed analysis of their sleep patterns, helping them identify key factors that affect their rest. By offering real-time data on sleep cycles and disturbances, NightPulse empowers users to make informed decisions to improve their sleep health.
              </p>
              <p className="hidden pt-6 mx3:block">
                Equipped with smart features like sleep cycle analysis, personalized sleep tips, and guided relaxation techniques, NightPulse optimizes every aspect of your nightly routine. The app also includes a smart alarm that wakes you up during the lightest phase of sleep, ensuring you start your day feeling refreshed and energized.
              </p>
              <p className="hidden pt-6 mx3:block">
                With NightPulse, users can track their progress over time, set goals, and gain valuable insights into their sleep habits. Whether you're looking to reduce stress, enhance your sleep hygiene, or simply get better rest, NightPulse is the perfect companion for anyone seeking a more restful and rejuvenating night's sleep.
              </p>

            </div>
          </div>


        </div>
      </div>

      <div className="py-4 border border-color3 md2:my-24 my-14 rounded-xl">
        <div className="grid items-start gap-16 mx-2 md5:mx-4 md2:grid-cols-2">
          <div className="">
            <div className="">
              <Link to="">
                <h2 className="inline-block px-4 py-1 text-sm font-bold text-white uppercase rounded bg-zinc-700">
                  GearHub
                </h2>
              </Link>
              <div>
                <h1 className="py-8 text-3xl">
                  <span className="border-b-[2px] border-zinc-700 hover:bg-zinc-700 hover:text-white hover:px-2 transition-all duration-300 ease-in-out">
                    <Link to="">
                      GearHub
                    </Link>
                  </span>
                </h1>
              </div>
              <p className="">
                GearHub is our project designed to revolutionize the way cycling enthusiasts shop for bikes and accessories. The platform offers a wide range of high-quality bikes, gear, and apparel, catering to cyclists of all levels. Whether you’re a seasoned rider or just getting started, GearHub makes it easy to find everything you need to enhance your riding experience.
              </p>
              <p className="hidden pt-6 mx3:block">"
                With an intuitive interface and advanced filtering options, GearHub ensures you can quickly browse and compare products to find the perfect fit for your cycling needs. From mountain bikes to road bikes, helmets to performance gear, our collection is carefully curated to offer only the best brands and products on the market.
              </p>
              <p className="hidden pt-6 mx3:block">"
                GearHub also offers expert advice, customer reviews, and personalized recommendations to help you make informed purchasing decisions. With fast delivery, secure payment options, and exceptional customer support, GearHub is your one-stop shop for all things cycling. Whether you're looking for the latest bike trends or need replacement parts, GearHub has you covered.
              </p>
            </div>
          </div>
          <Link to="/cases" >
            <div className="bg-gray-200 py-4 rounded-xl max-w-full hover:transition-transform hover:scale-[1.02] duration-500">
              <img
                decoding="async"
                width="1820"
                height="1092"
                src="./Bike Ecommerce App UI.jpeg"
                className="elementor-animation-grow w-full md15:h-full h-[220px] attachment-full size-full wp-image-8094 entered lazyloaded px-4  "
                alt=""
              />
            </div>
          </Link>
        </div>
      </div>

      <div className="py-4 my-6 border border-color3 md2:my-14 rounded-xl">
        <div className="grid items-center gap-16 mx-2 md5:mx-4 md2:grid-cols-2">
          <Link to="/cases" >

            <div className="bg-gray-300 py-4 rounded-xl max-w-full hover:transition-transform hover:scale-[1.02] duration-500">
              <img
                width="1820"
                height="1092"
                src="./Health Assistant App.jpeg"
                className="elementor-animation-grow w-full md15:h-full h-[220px] attachment-full  px-4 size-full wp-image-12396 entered lazyloaded"
              />
            </div>
          </Link>

          <div className="">
            <div className="">
              <h2 className="inline-block px-4 py-1 text-sm font-bold text-white uppercase bg-gray-500 rounded">
                <Link to="" target="_main">
                  HealthMate
                </Link>
              </h2>
              <div>
                <h1 className="py-8 text-3xl">
                  <span className="border-b-[2px] border-gray-500 hover:bg-gray-500 hover:text-white hover:px-2 transition-all duration-300 ease-in-out">
                    <Link to="" >
                      HealthMate
                    </Link>
                  </span>
                </h1>
              </div>
              <p className="">
                HealthMate is our project designed to provide users with personalized health assistance, ensuring that they are supported in their journey towards better health. The app combines intuitive tracking tools with expert advice, allowing individuals to monitor their physical activity, nutrition, and overall well-being.
              </p>
              <p className="hidden pt-6 mx3:block">
                "With real-time data analysis and customized recommendations, HealthMate empowers users to make informed decisions, stay motivated, and achieve their health goals with ease. Whether you’re looking to improve your fitness, manage stress, or build healthier habits, HealthMate is here to guide you every step of the way.
              </p>
              <p className="pt-6">
                HealthMate also integrates seamlessly with wearable devices, providing a holistic view of your health. From sleep patterns to heart rate monitoring, the app collects essential data, giving you an in-depth understanding of your progress. With personalized notifications and reminders, HealthMate ensures that you're always on track, motivating you to stay consistent and committed to your wellness journey.
              </p>


            </div>
          </div>
        </div>
      </div>

      <div className="flex items-center justify-center">
        <Link to="/cases">
          <button
            type="button"
            className="flex items-center gap-4 px-2 py-2 text-white transition-all duration-300 ease-in-out rounded bg-primarycolor button hover:bg-secondarycolor hover:animate-move-up-down"
          >
            See More
          </button>
        </Link>
      </div>
    </section>
  )
}


const Why_Choose_Mobile = () => {

  const steps = [
    {
      title: "Comprehensive Discovery & Planning",
      description: "We take the time to understand your goals, research your audience, and analyze the market to ensure your app delivers value and meets user needs.",
    },
    {
      title: "User-Centered Design & Prototyping",
      description: "Our design team creates intuitive, engaging interfaces with prototypes that align with your vision and enhance the user experience.",
    },
    {
      title: "Cutting-Edge Development",
      description: "We use the latest technologies to develop high-performance, scalable apps for both Android and iOS, optimized for various devices.",
    },
    {
      title: "Rigorous Testing & Quality Assurance",
      description: "We ensure your app functions flawlessly across devices with thorough testing and bug fixes for a seamless user experience.",
    },
    {
      title: "Seamless Launch & Ongoing Support",
      description: "We handle the app launch and provide continuous support, updates, and feature enhancements to keep your app competitive.",
    },
  ];



  return (
    <div className="-mb-20 my-14 mxl:mt-24">

      <div className="flex items-start justify-center">
        <h2 className="px-4 text-xl font-semibold mxl:w-[1000px]  text-center md9:text-4xl mxl:text-3xl md4:px-20 mxl:leading-0 leading-8">
          Why Choose Techbers for
          Mobile Application Development

        </h2>
      </div>

      <div className='flex flex-col items-start justify-between gap-10 mt-4 mx3:mt-10 mxl:mt-20 md10:flex-row'>
        <div className="flex flex-col items-start justify-center md14:items-start md14:justify-start">
          <p className="md14:w-[600px] md14:text-start text-center text-md text-gray-600 md10:block hidden">
            At Techbers, we understand that the mobile application development process requires a perfect blend of innovation, expertise, and adaptability. Our approach is modern and agile, ensuring that we quickly respond to changing market demands and user needs. From initial concept to deployment, our experienced team—including skilled developers, intuitive analysts, creative designers, and meticulous QA specialists—works collaboratively to deliver top-tier mobile apps with precision.
          </p>

          <p className='md14:pt-10 pt-5 md14:w-[600px] md14:text-start text-center text-md text-gray-600 md10:block hidden'>
            We’re dedicated to supporting you at every stage of your mobile app’s development journey. Our team remains committed to providing continuous updates and improvements, ensuring your app stays relevant and performs at its best.
          </p>

          <p className='md14:pt-10 pt-5 md14:w-[600px] md14:text-start text-center text-md text-gray-600 md10:block hidden'>
            With a blend of highly skilled Engineers, thoughtful Analysts, imaginative Designers, and attentive QA specialists, Techbers is ready to serve you at every step of your mobile app development. Not only do we guarantee top-notch development, but we also offer constant support and updates for your app’s lifetime.
          </p>

          <p className="md14:pt-10 pt-5 md14:w-[600px] md14:text-start text-center text-md text-gray-600 md10:hidden block">
            At Techbers, we understand that the mobile application development process requires a perfect blend of innovation, expertise, and adaptability. Our approach is modern and agile, ensuring that we quickly respond to changing market demands and user needs. From initial concept to deployment, our experienced team—including skilled developers, intuitive analysts, creative designers, and meticulous QA specialists—works collaboratively to deliver top-tier mobile apps with precision.
          </p>

          <p className="md14:pt-10 pt-5 md14:w-[600px] md14:text-start text-center text-md text-gray-600 md10:block hidden">
            Our commitment extends beyond just development. We believe in building long-term relationships with our clients, offering personalized guidance and continuous optimization to ensure your app thrives in the competitive mobile market.
          </p>

        </div>

        <div className="flex flex-col gap-y-4">
          {steps.map((step, index) => (
            <div key={index} className="flex items-start w-full max-w-xl">
              {/* Timeline Indicator */}
              <div className="flex flex-col items-center">
                {/* Circle for each step */}
                <div className="flex items-center justify-center w-10 h-10 font-semibold text-white rounded-full bg-primarycolor">
                  {index + 1}
                </div>
                {/* Vertical Line */}
                {index < steps.length - 1 && (
                  <div className="w-1 h-20 bg-gray-400 mt-2"></div>
                )}
              </div>

              {/* Step Content */}
              <div className="ml-6 text-left">
                <h3 className="font-semibold md10:text-xl text-md">{step.title}</h3>
                <p className="md10:text-[15px] text-sm text-gray-600">{step.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
}

export default Mobile_App;

import React from 'react';
import { coreservice2, coreservice3 } from '../../Constants';
import Technologies_ferm from './Technologies_ferm';
import { Link } from 'react-router-dom';

const Web_develop = () => {
  return (
    <>
      <Prideframs />

      <section className='pb-20 mx-3 my-10 md5:mx-4 mxl:my-20'>

        <div className="flex items-start justify-center">
          <h2 className="px-4 text-2xl font-semibold leading-normal text-center text-lines3 md9:text-4xl md5:text-3xl md4:px-20">
            Comprehensive Website Development
          </h2>
        </div>

        <p className="mt-3 leading-6 text-center text-md md9:mt-10">
          Accelerate your app development journey and elevate security standards with Techbers’ mobile app development expertise. We bring modern technologies like DevOps, microservices, and containerization into your development pipeline, empowering you to achieve faster releases, seamless scalability, and a secure, future-ready mobile experience.
        </p>

        <div className="grid items-start grid-cols-1 gap-3 mt-10 md10:grid-cols-3 md4:grid-cols-2 justify-items-center">
          {coreservice3.map((serve, index) => (
            <div
              key={index}
              className={`services-card bg-servicecolor z-100 group transition-all duration-300 ease-in-out  h-full px-4 py-4 text-black rounded-lg 
            hover:bg-gradient-to-br mxl:hover:from-[#163653] mxl:hover:to-[#84848C40]
            ${index === coreservice3.length - 1 && coreservice3.length % 3 === 1 ? 'md10:justify-self-center' : ''}`}
            >
              {/* Animation on hover */}
              <div className="flex items-center gap-5 mb-2">
                <h3 className="font-semibold transition-all ease-in-out md4:text-lg text-md duration-400 text-color2 mxl:group-hover:text-white">
                  {serve.title}
                </h3>
              </div>
              <p className="md4:text-[15px] md5:text-md text-sm mx3:py-2 text-gray-600 mxl:group-hover:text-white transition-all duration-400 leading-6 ease-in-out">
                {serve.descrip}
              </p>
            </div>
          ))}
        </div>


        <Our_Web_work />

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


const Our_Web_work = () => {
  return (
    <section className='pt-16'>
      <div className="flex items-start justify-center">
        <h2 className="px-4 text-2xl font-semibold leading-normal text-center text-lines3 md9:text-4xl md5:text-3xl md4:px-20">
          Insights from Our Specialists
        </h2>
      </div>


      <div className="py-4 border border-color3 md2:my-24 my-14 rounded-xl">
        <div className="grid items-start gap-16 mx-2 md5:mx-4 md2:grid-cols-2">

          <div className="">
            <div className="">
              <Link to="" >
                <h2 className="inline-block px-4 py-1 text-sm font-bold text-white uppercase bg-gray-300 rounded">
                  DocTalk
                </h2>
              </Link>
              <div>
                <h1 className="py-8 text-3xl">
                  <span className="border-b-[2px] border-gray-300 hover:bg-gray-300 hover:text-white hover:px-2 transition-all duration-300 ease-in-out">
                    <Link to="" >
                      DocTalk
                    </Link>
                  </span>
                </h1>
              </div>
              <p className="">
                DocTalk is our comprehensive telemedicine app designed to connect patients with trusted healthcare professionals from the comfort of their own home. Whether you're seeking a routine consultation or have specific medical concerns, DocTalk offers a user-friendly platform where you can instantly connect with doctors for virtual consultations. With real-time video, chat, and voice options, getting expert medical advice has never been more accessible.
              </p>
              <p className="hidden pt-6 mx3:block">"
                In addition to consultations, DocTalk offers a range of features to support your health journey. You can manage your medical history, book appointments, and receive prescriptions directly from the app. The secure platform ensures that all your health data is stored safely, allowing you to track progress, access medical records, and keep a close connection with your healthcare providers.
              </p>
              <p className="hidden pt-6 mx3:block">"
                DocTalk aims to revolutionize healthcare access by removing barriers such as long wait times and travel, offering a seamless and efficient experience for patients. Whether you need a quick check-up, specialist advice, or follow-up care, DocTalk is here to ensure you receive the medical attention you need—anytime, anywhere.
              </p>

            </div>
          </div>
          <Link to="" >
            <div className="bg-gray-300 py-4 rounded-xl max-w-full hover:transition-transform hover:scale-[1.02] duration-500">
              <img
                decoding="async"
                width="1820"
                height="1092"
                src="public\Diagnosis and monitoring health system Dashboard.jpeg"
                className=" px-4 w-full md15:h-full h-[220px]  "
              />
            </div>
          </Link>
        </div>
      </div>

      <div className="py-4 border border-color3 md2:my-24 my-14 rounded-xl">
        <div className="grid items-start gap-16 mx-2 md5:mx-4 md2:grid-cols-2">
          <Link to="" >
            <div className="bg-gray-300 py-4 rounded-xl max-w-full hover:transition-transform hover:scale-[1.02] duration-500">
              <img
                decoding="async"
                width="1820"
                height="1092"
                src="./Nike web.jpeg"
                className="elementor-animation-grow w-full md15:h-full h-[220px] attachment-full size-full wp-image-8094 entered lazyloaded px-4  "
                alt=""

              />
            </div>
          </Link>

          <div className="">
            <div className="">
              <Link to="" >
                <h2 className="inline-block px-4 py-1 text-sm font-bold text-white uppercase bg-gray-500 rounded ">
                  Nike
                </h2>
              </Link>
              <div>
                <h1 className="py-8 text-3xl">
                  <span className="border-b-[2px] border-gray-500 hover:bg-gray-500 hover:text-white hover:px-2 transition-all duration-300 ease-in-out">
                    <Link to="" >
                      Nike Store
                    </Link>
                  </span>
                </h1>
              </div>
              <p className="">
                Welcome to our Nike Store, your ultimate destination for premium sportswear, footwear, and accessories. Whether you're an athlete or a fitness enthusiast, we offer the latest Nike collections to elevate your game. From performance-driven sneakers to stylish activewear, our store provides everything you need to stay ahead of the game. With a user-friendly shopping experience, you can easily explore our wide range of Nike products, each designed to boost your performance and style.
              </p>
              <p className="hidden pt-6 mx3:block">
                In addition to our extensive product lineup, the Nike Store offers exclusive features. You can explore personalized recommendations, access special promotions, and even track your orders in real time. Whether you’re looking to upgrade your workout gear or find the perfect pair of sneakers, our store ensures a smooth, hassle-free shopping experience tailored to your needs.
              </p>
              <p className="hidden pt-6 mx3:block">
                Stay updated with the latest Nike releases, seasonal collections, and upcoming events. The Nike Store is your go-to platform for all things Nike, bringing you the most innovative products and insider news. Connect with us to discover new trends, get expert advice, and experience the future of sportswear, all from the comfort of your home.
              </p>

            </div>
          </div>
        </div>
      </div>

      <div className="py-4 border border-color3 md2:my-24 my-14 rounded-xl">
        <div className="grid items-start gap-16 mx-2 md5:mx-4 md2:grid-cols-2">

          <div className="">
            <div className="">
              <Link to="" >
                <h2 className="inline-block px-4 py-1 text-sm font-bold text-white bg-pink-200 rounded">
                  TRENDCRAFT
                </h2>
              </Link>
              <div>
                <h1 className="py-8 text-3xl">
                  <span className="border-b-[2px] border-pink-200 hover:bg-pink-200 hover:text-white hover:px-2 transition-all duration-300 ease-in-out">
                    <Link to="" >
                      TrendCraft
                    </Link>
                  </span>
                </h1>
              </div>
              <p className="">
                TrendCraft is our innovative fashion design app created to help users stay ahead of the latest trends and unleash their creative potential. Whether you’re a budding designer or a seasoned fashionista, TrendCraft offers a range of tools to design, customize, and experiment with new clothing styles. The app features an extensive library of fabrics, colors allowing you to craft unique designs to your personal style.
              </p>
              <p className="hidden pt-6 mx3:block">"
                With TrendCraft, users can seamlessly create digital mood boards, sketch outfits, and even visualize how designs would look on virtual models. The app also provides access to expert fashion tips, design challenges, and collaboration features, enabling you to refine your skills and get feedback from a global community of creators.
              </p>
              <p className="hidden pt-6 mx3:block">"
                The app also keeps users updated with the latest fashion news, runway trends, and seasonal collections, helping you stay inspired and connected to the world of fashion. With TrendCraft, you can turn your fashion ideas into reality, stay ahead of trends, and showcase your creativity to the world.

              </p>

            </div>
          </div>
          <Link to="" >
            <div className="bg-pink-200 py-4 rounded-xl max-w-full hover:transition-transform hover:scale-[1.02] duration-500 md2:mt-0 -mt-10">
              <img
                width=""
                height=""
                src="./morilee-1536x922.webp"
                className=" px-4 w-full md15:h-full h-[320px]"
                alt=""
              />
            </div>
          </Link>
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
      description: "We begin by understanding your business needs, audience, and goals to create a detailed plan for your website. This phase includes competitor research and market analysis to ensure your website stands out.",
    },
    {
      title: "Custom Website Design",
      description: "Our design team focuses on creating a visually appealing and user-friendly website. We ensure that the design aligns with your brand identity, optimizing for both aesthetics and functionality.",
    },
    {
      title: "Responsive Web Development",
      description: "We develop websites using the latest technologies, ensuring they are fully responsive and optimized for performance across all devices and browsers, providing a smooth experience for all users.",
    },
    {
      title: "Content Integration & SEO Optimization",
      description: "We integrate high-quality content and optimize your website for search engines (SEO), helping improve your site's visibility and ensuring it ranks well on search engine results pages (SERPs).",
    },
    {
      title: "Quality Assurance & Testing",
      description: "We thoroughly test your website for bugs, broken links, and performance issues to ensure everything functions flawlessly and provides a seamless experience for users.",
    },

  ];



  return (
    <div className="-mb-20 my-14 mxl:mt-24">

      <div className="flex items-start justify-center">
        <h2 className="px-4 text-xl font-semibold mxl:w-[800px]  text-center md9:text-4xl mxl:text-3xl md4:px-20 mxl:leading-0 leading-8">
          Why Choose Techbers for
          Website Development

        </h2>
      </div>

      <div className='flex flex-col items-start justify-between gap-10 mt-4 mx3:mt-10 mxl:mt-20 md10:flex-row'>

        <div className="flex flex-col items-start justify-center md14:items-start md14:justify-start">
          <p className="md14:w-[600px] md14:text-start text-center text-md text-gray-600 md10:block hidden">
            At Techbers, we understand that website development is a delicate balance of creativity, functionality, and user experience. Our modern, agile approach ensures that we quickly adapt to your business needs and market trends. From the initial design to final deployment, our experienced team—comprising expert developers, creative designers, and thoughtful analysts—works seamlessly together to create exceptional websites.
          </p>

          <p className='md14:pt-10 pt-5 md14:w-[600px] md14:text-start text-center text-md text-gray-600 md10:block hidden'>
            We’re committed to providing continuous support throughout your website’s lifecycle. Our team ensures that your website is always up to date, performing optimally, and aligned with the latest industry trends.
          </p>

          <p className='md14:pt-10 pt-5 md14:w-[600px] md14:text-start text-center text-md text-gray-600 md10:block hidden'>
            Techbers combines technical expertise with creative design, making sure your website not only functions flawlessly but also offers a seamless user experience. From responsive design to search engine optimization (SEO), we handle all aspects of web development to help your brand stand out.
          </p>

          <p className="md14:pt-10 pt-5 md14:w-[600px] md14:text-start text-center text-md text-gray-600 md10:hidden block">
            At Techbers, we understand that website development is a delicate balance of creativity, functionality, and user experience. Our modern, agile approach ensures that we quickly adapt to your business needs and market trends. From the initial design to final deployment, our experienced team—comprising expert developers, creative designers, and thoughtful analysts—works seamlessly together to create exceptional websites.
          </p>

          <p className="md14:pt-10 pt-5 md14:w-[600px] md14:text-start text-center text-md text-gray-600 md10:block hidden">
            Our dedication extends beyond just development. We focus on building long-term relationships with our clients, offering personalized support and continuous improvements to ensure your website remains competitive and effective in a fast-evolving digital world.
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
                  <div className="w-1 h-20 bg-gray-300"></div>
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


export default Web_develop
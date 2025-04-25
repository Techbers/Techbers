import React from 'react'
import Technologies_ferm from './Technologies_ferm'
import { data_methood } from "../../Constants/Data_AI_Base";


const AI_Based = () => {
  return (
    <section className='mx-3 mxl:mx-4 mt-[-700px]'>

      <div className='flex md1:items-start md3:flex-row flex-col-reverse items-center md21:gap-x-20 gap-x-10 justify-between'>
        <div className="md3:max-w-[60%] max-w-full md3:pt-0 pt-4">
          <h2 className="text-[1.2rem] font-semibold md8:text-[2rem] mx2:text-[1.5rem] style_text_line2">
            Revolutionizing Sectors with AI  by Unleashing New Opportunities
          </h2>
          <p className='pt-3 text-sm leading-6 md5:leading-6 md18:leading-7 md8:text-[16px]'>At Techbers, we are at the forefront of transforming industries through the powerful capabilities of AI. Our mission is to unlock endless possibilities for your business, ushering in a new era of innovation and operational excellence. With our AI-powered solutions, we don’t just keep up with change—we drive it. We recognize that each industry has its own unique challenges, which is why we customize our AI solutions to meet your specific needs and objectives. Join us on this journey of innovation, where opportunities are limitless, and your business can flourish in ways you’ve never imagined. Together, we’ll redefine the future.</p>
        </div>

        <div className='relative'>
          <img src="./Revolutionizing.jpg" className='mxl:min-w-[22.5rem] md8:max-w-[36rem] md3:max-w-[26rem] max-w-full rounded-xl' alt="" />
        </div>

      </div>



      <AI_Solutions />

      <Technologies_ferm />

      <AI_Methood />
    </section>
  )
}



const AI_Solutions = () => {
  return (
    <section className='mt-20'>

      <div className="flex items-start flex-col mb-12  justify-center">
        <h2 className="px-4 text-2xl font-semibold leading-normal text-center md9:text-4xl md5:text-3xl md4:px-20">
          Revolutionizing industries through AI, opening up endless possibilities.
        </h2>
        <p className='px-2 pt-6 text-sm leading-6 text-center md5:leading-7 md5:px-4 mxl:leading-8 mxl:px-20 md5:text-[16px]'>Techbers <span className='text-[#033154] text-lines5'>harness the power of AI</span> to drive innovation and efficiency across industries. Our AI solutions are tailored to unlock new opportunities, streamline operations, and enhance decision-making. With cutting-edge technologies, we empower businesses to stay ahead in a rapidly evolving digital landscape</p>
      </div>


      {/* First Box */}
      <div className='bg-white shadow-xl rounded-xl md8:max-w-[60%] md12:hover:max-w-[65%] transition-all duration-700 ease-in-out cursor-pointer md12:hover:scale-[1.01]'>
        <div className='flex flex-col justify-between mxl:flex-row gap-x-4'>
          <div className='relative'>
            <img src="./ChatBoat.jpg" className='object-fit mxl:min-w-[22.5rem] w-full min-h-[295px] rounded-xl' alt="Chatbot Illustration" />
          </div>
          <div className='relative mxl:max-w-[63%]  mxl:px-0 px-4 mxl:py-0 py-6 flex items-start justify-center flex-col'>
            <h2 className='font-semibold mx3:text-xl text-md'>Chatbots</h2>
            <p className='md8:text-[16px] text-sm pt-6 mxl:pr-4 pr-0 leading-6 '>At Techbers, we specialize in designing intelligent and efficient chatbot solutions that boost customer satisfaction and streamline operations. Powered by advanced natural language processing and machine learning, our chatbots deliver personalized, human-like interactions, enhancing customer engagement and overall experience.</p>
          </div>
        </div>
      </div>

      {/* Second Box with ml-auto for right alignment */}
      <div className='bg-white shadow-xl rounded-xl md8:max-w-[60%] md12:hover:max-w-[65%] transition-all duration-700 ease-in-out mt-10 ml-auto cursor-pointer md12:hover:scale-[1.01]'>
        <div className='flex flex-col justify-between mxl:flex-row gap-x-4'>
          <div className='relative'>
            <img src="./AI_Basejpg.jpg" className='object-fit mxl:min-w-[22.5rem] w-full min-h-[295px] rounded-xl' alt="Chatbot Illustration" />
          </div>
          <div className='relative mxl:max-w-[63%] mxl:px-0 px-4 mxl:py-0 py-6 flex items-start justify-center flex-col'>
            <h2 className='font-semibold mx3:text-xl text-md'>Recommender System</h2>
            <p className='md8:text-[16px] text-sm pt-6 mxl:pr-4 pr-0 leading-6'>At Techbers we specializes in building advanced recommender systems that elevate decision-making and enrich user experiences. Our AI-driven systems harness the power of data to deliver personalized and valuable suggestions tailored to each user. Step into the world of intelligent recommendations with Techbers.</p>
          </div>
        </div>
      </div>

      {/* First Box */}
      <div className='bg-white shadow-xl rounded-xl md8:max-w-[60%] md12:hover:max-w-[65%] transition-all duration-700 ease-in-out mt-10 cursor-pointer md12:hover:scale-[1.01]'>
        <div className='flex flex-col justify-between mxl:flex-row gap-x-4'>
          <div className='relative'>
            <img src="./NLP.jpg" className='object-fit mxl:min-w-[22.5rem] w-full min-h-[295px] rounded-xl' alt="Chatbot Illustration" />
          </div>
          <div className='relative mxl:max-w-[63%] mxl:px-0 px-4 mxl:py-0 py-6 flex items-start justify-center flex-col'>
            <h2 className='font-semibold mx3:text-xl text-md'>Natural Language Processing (NLP) Systems</h2>
            <p className='md8:text-[16px] text-sm pt-6 mxl:pr-4 pr-0 leading-6'>At Techbers we specializes in building advanced recommender systems that elevate decision-making and enrich user experiences. Our AI-driven systems harness the power of data to deliver personalized and valuable suggestions tailored to each user. Step into the world of intelligent recommendations with Techbers.</p>
          </div>
        </div>
      </div>


      {/* Second Box with ml-auto for right alignment */}
      <div className='bg-white shadow-xl rounded-xl md8:max-w-[60%] md12:hover:max-w-[65%] transition-all duration-700 ease-in-out mt-10 ml-auto cursor-pointer md12:hover:scale-[1.01]'>
        <div className='flex flex-col justify-between mxl:flex-row gap-x-4'>
          <div className='relative'>
            <img src="./Image_Generator.jpg" className='object-fit mxl:min-w-[22.5rem] w-full min-h-[295px] rounded-xl' alt="Chatbot Illustration" />
          </div>
          <div className='relative mxl:max-w-[63%] mxl:px-0 px-4 mxl:py-0 py-6 flex items-start justify-center flex-col'>
            <h2 className='font-semibold mx3:text-xl text-md'> AI-Powered Image Generator</h2>
            <p className='md8:text-[16px] text-sm pt-6 mxl:pr-4 pr-0 leading-6'>At Techbers, we specialize in developing cutting-edge AI-based image generation systems that bring creativity to life. Our advanced algorithms transform ideas into high-quality visuals, leveraging the power of artificial intelligence to create unique and compelling images tailored to your needs. Discover the possibilities of AI-driven creativity with Techbers.</p>
          </div>
        </div>
      </div>

      {/* First Box */}
      <div className='bg-white shadow-xl rounded-xl md8:max-w-[60%] md12:hover:max-w-[65%] transition-all duration-700 ease-in-out mt-10 cursor-pointer md12:hover:scale-[1.01]'>
        <div className='flex flex-col justify-between mxl:flex-row gap-x-4'>
          <div className='relative'>
            <img src="./Automation.jpg" className='object-fit mxl:min-w-[22.5rem] w-full min-h-[295px] rounded-xl' alt="Chatbot Illustration" />
          </div>
          <div className='relative mxl:max-w-[63%] mxl:px-0 px-4 mxl:py-0 py-6 flex items-start justify-center flex-col'>
            <h2 className='font-semibold mx3:text-xl text-md'> AI-Based Autonomous Vehicles</h2>
            <p className='md8:text-[16px] text-sm pt-6 mxl:pr-4 pr-0 leading-6'>
              At Techbers, we specialize in developing cutting-edge AI-based autonomous vehicle solutions that prioritize safety, efficiency, and innovation. Our technology combines advanced machine learning and real-time data processing to enable vehicles to navigate complex environments autonomously, enhancing transportation and logistics experiences. Join us as we drive the future of autonomous mobility.
            </p>

          </div>
        </div>
      </div>


    </section>
  )
}

const AI_Methood = () => {
  return (
    <section className='mt-24'>
      <h2 className="px-4 text-[1.2rem] font-semibold text-center md9:text-[2rem] md5:text-[1.5rem] md4:px-20 style_text_line">
        The <span className='text-[#033154] text-lines5'>Science Behind</span> Techbers' Cutting-Edge <br className='hidden mxl:block' /> Methodology for AI Solutions
      </h2>
      <p className='px-2 pt-6 text-sm leading-6 text-center md5:leading-7 md5:px-4 mxl:leading-8 mxl:px-20 md5:text-[16px]'>At Techbers, we follow a strategic and robust approach to deliver powerful AI-based solutions. Our methodology is designed to ensure that each project is tailored, scalable, and sustainable while meeting client expectations. Here are the key steps that form the foundation of our AI-based solutions</p>
      <div className='grid grid-cols-1 gap-3 mt-10 md10:grid-cols-3 md4:grid-cols-2'>
        {data_methood.map((data) => {
          return (
            <div className='px-4 py-5 bg-servicecolor rounded-xl'>
              <h3 className='text-lg font-bold text-color1'>{data.title}</h3>
              <ul className='px-4 pt-6'>
                <li className='text-gray-700 list-disc text-md'>{data.desc}</li>
                <li className='pt-5 text-gray-700 list-disc text-md'>{data.desc2}</li>
              </ul>
            </div>
          )
        })}
      </div>
    </section>
  )
}



export default AI_Based;

import { otech } from "../Constants/Our_technono";

const Our_Tech = () => {
  return (
    <section className="py-20 mt-20 bg-techcolor">
      <div>
        <h2 className="px-2 text-2xl font-semibold text-center md4:text-4xl md9:px-0">
          Our proficiency in technology
        </h2>
        <p className="px-8 py-4 font-medium text-center text-gray-600 md10:px-48 md2:px-40 md4:px-20">We offer tailored mobile and web application solutions, leveraging the latest technologies and platforms to meet your specific needs.</p>
        <div className="grid grid-cols-2 mt-10 md10:grid-cols-8 md1:grid-cols-7 md9:grid-cols-5 md5:grid-cols-4 md7:grid-cols-3 gap-x-8 gap-y-20 md9:px-10 md5:px-6">
          {otech.map((srrc) => (
            <div className="flex flex-col items-center" key={srrc.title}>
              <img src={srrc.img} className="md14:h-[50px]  md14:w-[50px] w-[50px] h-[45px]" alt="" />
              <h2 className="md14:text-[15px] text-[13px] font-semibold mt-8">{srrc.title}</h2>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Our_Tech;
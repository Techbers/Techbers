<section>
{/* <Technologies color="black" marl="2" col="black" /> */}
<div
  className="text-mains text-white ml-4 flex items-center gap-2 cursor-pointer text-[16px]"
  id="servicebutton2"
  onClick={handleOutsideClick2}
>
  <h2>Technologies</h2>
  <i className="fa-solid fa-angle-up" id="serviceicon2"></i>
</div>

{openDropdown === "technologies" && (
  <div
    className={`md1:absolute  right-0  top-28 md1:mx-10 max-w-fit px-8  gap-y-8 gap-x-8 py-10  rounded-xl 
     bg-[#19345e] 
     lg:overflow-y-hidden overflow-y-scroll
     min-h-full
     `}
    role="menu"
    aria-orientation="vertical"
    aria-labelledby="menu-button"
    tabIndex="-1"
  >
    <div className="grid-cols-2 md1:grid md2:grid-cols-3 gap-y-8 gap-x-14">
      {/* Website data */}
      <div className="">
        <ul className="">
          <div className="flex   gap-3 mt-3 flex-col font-[500]">
            {tech1.map((webd) => (
              <li
                key={webd.id}
                className="text-white flex items-center gap-4 hover:text-[#395a7b] transition-all duration-300 ease-in-out text-[15px]"
              >
                <i className="fa-solid fa-circle-dot text-[10px] "></i>
                <h2 className="inline cursor-pointer">{webd.title}</h2>
              </li>
            ))}
          </div>
        </ul>
      </div>

      {/* Website data */}
      <div className="mt-8 md1:mt-0">
        <ul className="">
          <div className="flex   gap-3 mt-3 flex-col font-[500]">
            {tech2.map((webd) => (
              <li
                key={webd.id}
                className="text-white flex items-center gap-4 hover:text-[#395a7b] transition-all duration-300 ease-in-out text-[15px]"
              >
                <i className="fa-solid fa-circle-dot text-[10px] "></i>
                <Link to={webd.link} className="">
                  {webd.title}
                </Link>
              </li>
            ))}
          </div>
        </ul>
      </div>

      {/* Website data */}
      <div className="mt-8 md1:mt-0">
        <ul className="">
          <div className="flex   gap-3 mt-3 flex-col font-[500]">
            {tech4.map((webd) => (
              <li
                key={webd.id}
                className="text-white flex items-center gap-4 hover:text-[#395a7b] transition-all duration-300 ease-in-out text-[15px]"
              >
                <i className="fa-solid fa-circle-dot text-[10px] "></i>
                <Link to={webd.link} className="">
                  {webd.title}
                </Link>
              </li>
            ))}
          </div>
        </ul>
      </div>

      {/* Website data */}
      <div className="mt-8 md1:mt-0">
        <ul className="">
          <div className="flex   gap-3 mt-3 flex-col font-[500]">
            {tech5.map((webd) => (
              <li
                key={webd.id}
                className="text-white flex items-center gap-4 hover:text-[#395a7b] transition-all duration-300 ease-in-out text-[15px]"
              >
                <i className="fa-solid fa-circle-dot text-[10px] "></i>
                <Link to={webd.link} className="">
                  {webd.title}
                </Link>
              </li>
            ))}
          </div>
        </ul>
      </div>

      {/* Website data */}
      <div className="mt-8 md1:mt-0">
        <ul className="">
          <div className="flex   gap-3 mt-3 flex-col font-[500]">
            {tech3.map((webd) => (
              <li
                key={webd.id}
                className="text-white flex items-center gap-4 hover:text-[#395a7b] transition-all duration-300 ease-in-out text-[15px]"
              >
                <i className="fa-solid fa-circle-dot text-[10px] "></i>
                <Link to={webd.link} className="">
                  {webd.title}
                </Link>
              </li>
            ))}
          </div>
        </ul>
      </div>
    </div>

    <div className="items-center justify-between hidden gap-24 mt-10 md1:flex">
      <span>
        <h2 className="lg:text-xl">
          Keep in Touch with Our Expert Team Today
        </h2>
      </span>
      <div className="flex gap-4">
        <span>
          <h2 className="flex items-center gap-2 mb-3 ">
            <i className="fa-solid fa-circle-dot text-[10px] "></i>
            Have a Question ?
          </h2>
          <a
            href="mailto:Techbersbusiness@gmai.com"
            className="text-base text-blue-200"
          >
            Techbersbusiness@gmai.com
          </a>
        </span>
        <span>
          <h2 className="flex items-center gap-2 mb-3 ">
            <i className="fa-solid fa-circle-dot text-[10px] "></i>
            Have a Great Idea ?
          </h2>
          <a
            href="mailto:Techbersholds@gmai.com"
            className="text-base text-blue-200"
          >
            Techbersholds@gmai.com
          </a>
        </span>
      </div>
    </div>
  </div>
)}
</section>
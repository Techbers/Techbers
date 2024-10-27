
const Skelton = () => {
    return (
        <section className='my-4 mx-4 overflow-y-hidden animate-pulse' >
            <div className="bg-skeltoncolor absolute inset-0  rounded-2xl mx-4 my-4"></div>
            <nav className='flex justify-between items-center fixed top-0 left-0 right-0  m-2 '>
                <div className="mt-7 ml-7 ">
                    <div className="bg-skeltoncolor w-[60px] h-[60px] rounded-full inline-block skeleton-shine" ></div>
                </div>

                <div>
                    <ul className="md1:flex gap-8 items-center hidden" >

                        <li className=" w-[100px] h-[25px] rounded-lg  bg-skeltoncolor mt-8  skeleton-shine">
                        </li>
                        <li className=" w-[100px] h-[25px] rounded-lg  bg-skeltoncolor mt-8 skeleton-shine">
                        </li>
                        <li className=" w-[100px] h-[25px] rounded-lg  bg-skeltoncolor mt-8 skeleton-shine">
                        </li>
                        <li className=" w-[100px] h-[25px] rounded-lg  bg-skeltoncolor mt-8 skeleton-shine">
                        </li>




                        <div className='mr-8 mt-8 skeleton-shine'>
                            <button
                                type="button"
                                className="w-[120px] h-[35px]  bg-skeltoncolor  rounded-lg  transition-all duration-300 ease-in-out"
                            >
                            </button>
                        </div>

                    </ul>
                </div>
                <div className=" md1:hidden block mt-7 mr-7 ">
                    <div className="bg-skeltoncolor w-[50px] h-[40px] rounded inline-block skeleton-shine" ></div>
                </div>
            </nav>
            <Hero2 />
        </section >
    )
}

const Hero2 = () => {
    return (
        <section className='relative pt-[195px]   mx-6 '>
            <div className="flex flex-col justify-center min-w-full items-center content">
                <div className="min-w-full h-10  bg-skeltoncolor  rounded-lg  skeleton-shine"></div>
                <div className="min-w-full h-10  bg-skeltoncolor  rounded-lg my-8 skeleton-shine"></div>
                <div className="min-w-full h-10  bg-skeltoncolor  rounded-lg skeleton-shine"></div>
                <div className="min-w-full h-10  bg-skeltoncolor  rounded-lg mt-8 skeleton-shine" ></div>

                <div className=" my-16  relative flex justify-center items-center ">
                    <div
                        type="button"
                        className="w-[160px] h-[55px]  bg-skeltoncolor  rounded-lg  transition-all duration-300 ease-in-out skeleton-shine "
                    >
                    </div>
                </div>

            </div>

        </section>
    )
}



export default Skelton
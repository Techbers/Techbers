import { Link } from "react-router-dom";
const Our_works = () => {
    return (
        <section className="mt-14">
            <div>
                <div className="flex items-center justify-center">
                    <h2 className="text-3xl font-semibold leading-normal text-center text-lines6 md9:text-4xl ">
                        Case Studies
                    </h2>
                </div>
                {/* #1nd */}

                <div className="border border-color3 py-4 md5:mx-4 mx-2 md2:my-24 my-6 rounded-xl">
                    <div className="md5:mx-4 mx-2 grid md2:grid-cols-2 gap-16 items-center">
                        <Link to="" >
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
                                <h2 className="text-sm uppercase font-bold text-white bg-gray-500 inline-block px-4 py-1 rounded">
                                    <Link to="" target="_main">
                                        HealthMate
                                    </Link>
                                </h2>
                                <div>
                                    <h1 className="text-3xl py-8">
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
                                <p className="pt-6 mx3:block hidden">" With real-time data analysis and customized recommendations, HealthMate empowers users to make informed decisions, stay motivated, and achieve their health goals with ease. Whether you’re looking to improve your fitness, manage stress, or build healthier habits, HealthMate is here to guide you every step of the way.</p>
                                <div className="my-8 ">
                                    <button
                                        type="button"
                                        className="button bg-gray-500 text-white px-4 py-4 rounded flex items-center gap-4 hover:bg-secondarycolor transition-all duration-300 ease-in-out"
                                    >
                                        Explore more
                                        <span>
                                            <i className="fa-solid fa-arrow-right mt-1"></i>
                                        </span>
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="border border-color3 py-4 md5:mx-4 mx-2 md2:my-24  my-14 rounded-xl">
                    <div className="md5:mx-4 mx-2 grid md2:grid-cols-2 gap-16 items-start">
                        <div className="">
                            <div className="">
                                <Link to="" >
                                    <h2 className="text-sm uppercase font-bold text-white bg-purple-400 inline-block px-4 py-1 rounded">
                                        NightPulse
                                    </h2>
                                </Link>
                                <div>
                                    <h1 className="text-3xl py-8">
                                        <span className="border-b-[2px] border-purple-400 hover:bg-purple-400 hover:text-white hover:px-2 transition-all duration-300 ease-in-out">
                                            <Link to="" >
                                                NightPulse
                                            </Link>
                                        </span>
                                    </h1>
                                </div>
                                <p className="">
                                    NightPulse is our project dedicated to enhancing sleep quality through advanced tracking and personalized insights. The app provides users with detailed analysis of their sleep patterns, helping them identify key factors that affect their rest. By offering real-time data on sleep cycles and disturbances, NightPulse empowers users to make informed decisions to improve their sleep health.
                                </p>
                                <p className="pt-6 mx3:block hidden">" 
                                    Equipped with smart features like sleep cycle analysis, personalized sleep tips, and guided relaxation techniques, NightPulse optimizes every aspect of your nightly routine. The app also includes a smart alarm that wakes you up during the lightest phase of sleep, ensuring you start your day feeling refreshed and energized.
                                </p>
                                <p className="pt-6 mx3:block hidden">" 
                                    With NightPulse, users can track their progress over time, set goals, and gain valuable insights into their sleep habits. Whether you're looking to reduce stress, enhance your sleep hygiene, or simply get better rest, NightPulse is the perfect companion for anyone seeking a more restful and rejuvenating night's sleep.
                                </p>

                            </div>
                        </div>

                        <Link to="" >
                            <div className="bg-purple-300 py-4 rounded-xl max-w-full hover:transition-transform hover:scale-[1.02] duration-500 md2:mt-0 -mt-10">
                                <img
                                    src="./Sleep tracker_ Little prince.jpeg"
                                    className=" px-4 w-full md15:h-full h-[220px] "
                                    // style={{borderRadius:"3px"}}
                                    alt=""
                                />
                            </div>
                        </Link>
                    </div>
                </div>

                <div className="border border-color3 py-4 md5:mx-4 mx-2 md2:my-24  my-14 rounded-xl">
                    <div className="md5:mx-4 mx-2 grid md2:grid-cols-2 gap-16 items-start">
                        <div className="">
                            <div className="">
                                <Link to="">
                                    <h2 className="text-sm uppercase font-bold text-white bg-zinc-700 inline-block px-4 py-1 rounded">
                                        GearHub
                                    </h2>
                                </Link>
                                <div>
                                    <h1 className="text-3xl py-8">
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
                                <p className="pt-6 mx3:block hidden">" 
                                    With an intuitive interface and advanced filtering options, GearHub ensures you can quickly browse and compare products to find the perfect fit for your cycling needs. From mountain bikes to road bikes, helmets to performance gear, our collection is carefully curated to offer only the best brands and products on the market.
                                </p>
                                <p className="pt-6 mx3:block hidden">" 
                                    GearHub also offers expert advice, customer reviews, and personalized recommendations to help you make informed purchasing decisions. With fast delivery, secure payment options, and exceptional customer support, GearHub is your one-stop shop for all things cycling. Whether you're looking for the latest bike trends or need replacement parts, GearHub has you covered.
                                </p>
                            </div>
                        </div>
                        <Link to="" >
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



                {/* #2nd */}


                <div className="border border-color3 py-4 md5:mx-4 mx-2 md2:my-24  my-14 rounded-xl">
                    <div className="md5:mx-4 mx-2 grid md2:grid-cols-2 gap-16 items-start">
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
                                    <h2 className="text-sm font-bold text-white bg-gray-500 inline-block px-4 py-1 rounded">
                                        DISNEP
                                    </h2>
                                </Link>
                                <div>
                                    <h1 className="text-3xl py-8">
                                        <span className="border-b-[2px] border-gray-500 hover:bg-gray-500 hover:text-white hover:px-2 transition-all duration-300 ease-in-out">
                                            <Link to="" >
                                                Disnep Character
                                            </Link>
                                        </span>
                                    </h1>
                                </div>
                                <p className="">
                                    Disnep Character is our innovative app designed for Disney fans to explore, discover, and interact with their favorite Disney characters. Whether you’re a fan of classic Disney icons like Mickey Mouse or newer favorites like Elsa from Frozen, this app brings the magic of Disney right to your fingertips. With a user-friendly interface, the app allows you to learn everything about each character, from their backstory to their most iconic moments.
                                </p>
                                <p className="pt-6 mx3:block hidden">" 
                                    In addition to character profiles, Disnep Character offers fun interactive features. You can engage in quizzes, view animated character clips, and even create personalized experiences with your favorite Disney characters. Whether you’re looking to share your Disney fandom with friends or simply explore the world of Disney like never before, this app provides a magical experience for users of all ages.
                                </p>
                                <p className="pt-6 mx3:block hidden">" 
                                    With updates on the latest Disney movie releases, character events, and exclusive content, Disnep Character is your go-to app for all things Disney. Stay connected to the ever-growing world of Disney and let your imagination run wild, whether you're planning a Disney-themed event, learning more about characters, or enjoying fun activities with your favorite Disney stars.
                                </p>

                            </div>
                        </div>
                    </div>
                </div>

                <div className="border border-color3 py-4 md5:mx-4 mx-2 md2:my-24  my-14 rounded-xl">
                    <div className="md5:mx-4 mx-2 grid md2:grid-cols-2 gap-16 items-start">

                        <div className="">
                            <div className="">
                                <Link to="" >
                                    <h2 className="text-sm font-bold text-white bg-pink-200 inline-block px-4 py-1 rounded">
                                        TRENDCRAFT
                                    </h2>
                                </Link>
                                <div>
                                    <h1 className="text-3xl py-8">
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
                                <p className="pt-6 mx3:block hidden">" 
                                    With TrendCraft, users can seamlessly create digital mood boards, sketch outfits, and even visualize how designs would look on virtual models. The app also provides access to expert fashion tips, design challenges, and collaboration features, enabling you to refine your skills and get feedback from a global community of creators.
                                </p>
                                <p className="pt-6 mx3:block hidden">" 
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

                <div className="border border-color3 py-4 md5:mx-4 mx-2 md2:my-24  my-14 rounded-xl">
                    <div className="md5:mx-4 mx-2 grid md2:grid-cols-2 gap-16 items-start">

                        <div className="">
                            <div className="">
                                <Link to="" >
                                    <h2 className="text-sm uppercase font-bold text-white bg-gray-300 inline-block px-4 py-1 rounded">
                                        DocTalk
                                    </h2>
                                </Link>
                                <div>
                                    <h1 className="text-3xl py-8">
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
                                <p className="pt-6 mx3:block hidden">" 
                                    In addition to consultations, DocTalk offers a range of features to support your health journey. You can manage your medical history, book appointments, and receive prescriptions directly from the app. The secure platform ensures that all your health data is stored safely, allowing you to track progress, access medical records, and keep a close connection with your healthcare providers.
                                </p>
                                <p className="pt-6 mx3:block hidden">" 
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

                {/* #3nd */}



                <div className="border border-color3 py-4 md5:mx-4 mx-2 my-4 rounded-xl">
                    <div className="md5:mx-4 mx-2 grid md2:grid-cols-2 gap-16 items-start">
                        <Link to="" >
                            <div className="bg-gray-400 py-4 rounded-xl max-w-full hover:transition-transform hover:scale-[1.03] duration-500">
                                <img src="./Tdee-Calculator.png"

                                    width="1820"
                                    height="1092"
                                    className="elementor-animation-grow w-full md15:h-full h-[220px]  attachment-full size-full wp-image-8094 entered lazyloaded px-4  "
                                    alt="" />
                            </div>
                        </Link>

                        <div className="">
                            <div className="">
                                <Link to="">
                                    <h2 className="text-sm font-bold text-white bg-gray-400 inline-block px-4 py-1 rounded">
                                        TDEE
                                    </h2>
                                </Link>
                                <div>
                                    <h1 className="text-3xl py-8">
                                        <span className="border-b-[2px] border-gray-400 hover:bg-gray-400 hover:text-white hover:px-2 transition-all duration-300 ease-in-out">
                                            <Link to="">
                                                TDEE Calculator
                                            </Link>
                                        </span>
                                    </h1>
                                </div>
                                <p className="">
                                    TDEE Calculator is our powerful app designed to help users track their Total Daily Energy Expenditure (TDEE) to better manage their fitness and nutrition goals.
                                </p>
                                <p className="pt-6 mx3:block hidden">" 
                                    The app uses advanced algorithms to provide highly accurate TDEE estimates and offers tailored advice on how to adjust your diet and exercise routine. Users can easily input their data, and the app will give detailed suggestions on the optimal calorie intake, making it simple to stay on track with your fitness plan.
                                </p>
                                <p className="pt-6 mx3:block hidden">" 
                                    With an easy-to-use interface and seamless integration into your health routine, TDEE Calculator is an essential tool for anyone looking to optimize their calorie intake and achieve a balanced lifestyle. By offering a clear understanding of your daily caloric needs, the app empowers you to make informed decisions and stay motivated on your fitness journey.
                                </p>

                            </div>
                        </div>
                    </div>
                </div>

                <div className="border border-color3 py-4 md5:mx-4 mx-2 my-8 rounded-xl">
                    <div className="md5:mx-4 mx-2 grid md2:grid-cols-2 gap-16 items-start">
                        <div className="">
                            <div className="">
                                <h2 className="text-sm font-bold text-white bg-neutral-700 inline-block px-4 py-1 rounded">
                                    <Link to="" >
                                        HOMYZ
                                    </Link>
                                </h2>
                                <div>
                                    <h1 className="text-3xl py-8">
                                        <span className="border-b-[2px] border-neutral-700 hover:bg-neutral-700 hover:text-white hover:px-2 transition-all duration-300 ease-in-out">
                                            <Link to="" >
                                                Homyz
                                            </Link>
                                        </span>
                                    </h1>
                                </div>
                                <p className="">
                                    HOMYZ is our innovative real estate platform designed to simplify the process of buying, selling, and renting properties. Whether you’re looking for your dream home, a new rental space, or investment opportunities, HOMYZ offers a comprehensive search experience with an extensive database of listings.
                                </p>
                                <p className="pt-6 mx3:block hidden">" 
                                    At HOMYZ, we understand the importance of making informed decisions when it comes to real estate. That's why we provide detailed property descriptions, high-quality images, and virtual tours to give you an in-depth look at your potential new home.
                                </p>
                                <p className="pt-6 mx3:block hidden">" 
                                    The platform also offers expert advice, a seamless buying and selling process, and trusted real estate agents who are ready to guide you through every step. With HOMYZ, finding the perfect property has never been easier, making it your go-to destination for all things real estate.
                                </p>

                            </div>
                        </div>
                        <Link to="" >
                            <div className="bg-neutral-700 py-4 rounded-xl max-w-full  hover:transition-transform hover:scale-[1.02] duration-500">
                                <img src="./Homyz-pic.png" width="1820"
                                    height="1092" alt=""
                                    className="elementor-animation-grow w-full md15:h-full h-[220px] attachment-full  px-4 size-full wp-image-12396 entered lazyloaded"
                                />
                            </div>
                        </Link>

                    </div>
                </div>

                <div className="border border-color3 py-4 md5:mx-4 mx-2 my-12 rounded-xl">
                    <div className="md5:mx-4 mx-2 grid md2:grid-cols-2 gap-16 items-start">
                        <div className="">
                            <div className="">
                                <Link to="" >
                                    <h2 className="text-sm font-bold text-white bg-gray-400 inline-block px-4 py-1 rounded">
                                        PASRPHRASING
                                    </h2>
                                </Link>
                                <div>
                                    <h1 className="text-3xl py-8">
                                        <span className="border-b-[2px] border-gray-400 hover:bg-gray-400 hover:text-white hover:px-2 transition-all duration-300 ease-in-out">
                                            <Link to="" >
                                                Paraphrasing Tool
                                            </Link>
                                        </span>
                                    </h1>
                                </div>
                                <p className="">
                                    Paraphrasing is our advanced tool designed to help users rephrase text efficiently while retaining its original meaning. Whether you're a student working on an essay, a professional writing a report, or simply someone looking to improve their writing, our app offers fast and accurate paraphrasing solutions.
                                </p>
                                <p className="pt-6 mx3:block hidden">" 
                                    The app uses cutting-edge algorithms to ensure that the paraphrased text is not only grammatically correct but also flows naturally.
                                </p>
                                <p className="pt-6 mx3:block hidden">" 
                                    n addition to its core paraphrasing function, the app also includes features like grammar checks, vocabulary enhancement, and readability suggestions to further refine your text. Paraphrasing is designed to make your writing process more efficient, providing you with high-quality, rewritten content that is clear, coherent, and tailored to your needs.

                                </p>

                            </div>
                        </div>

                        <Link to="" >
                            <div className="bg-gray-400 py-4 rounded-xl max-w-full hover:transition-transform hover:scale-[1.02] duration-500 md2:mt-0 -mt-10">
                                <img
                                    src="./Praphrazing_Tool_pic.png"
                                    className=" px-4 w-full  md15:h-full h-[220px] "
                                    // style={{borderRadius:"3px"}}
                                    alt=""
                                />
                            </div>
                        </Link>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default Our_works
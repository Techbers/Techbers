import React from 'react';

const Our_process = () => {
    const steps = [
        {
            title: "Discovery & Planning",
            description: "Understanding client needs, researching the market, and strategizing the best approach.",
        },
        {
            title: "Design & Prototyping",
            description: "Creating wireframes and prototypes to visualize the project.",
        },
        {
            title: "Development",
            description: "Building the project with the latest technologies, ensuring quality and performance.",
        },
        {
            title: "Testing & Quality Assurance",
            description: "Thorough testing to catch any bugs and ensure a seamless experience.",
        },
        {
            title: "Launch & Support",
            description: "Deploying the project and offering ongoing support for continuous improvement.",
        },

    ];



    return (
        <div className="mx-4 mt-10 mb-20 md5:mx-8" id="process">

            <div>

            </div>
            
            <div className='flex flex-col items-start justify-between gap-10 md10:flex-row'>

                <div className="flex flex-col items-center justify-center md14:items-start md14:justify-start">
                    <h2 className="text-3xl font-semibold leading-normal text-center text-lines6 md9:text-4xl ">
                        Our Process
                    </h2>
                    <p className="md14:pt-10 pt-5 md14:w-[600px] md14:text-start text-center text-md text-gray-600 md10:block hidden">
                        At Techbers, we believe that a structured process is key to delivering exceptional solutions. Our approach is modern, agile, and adaptable, ensuring that we respond effectively to client feedback and changing requirements. From discovery through deployment, our skilled team—including expert engineers, insightful analysts, creative designers, and meticulous QA specialists—collaborates to bring each project to life with precision and care.
                    </p>

                    <p className='md14:pt-10 pt-5 md14:w-[600px] md14:text-start text-center text-md text-gray-600 md10:block hidden'>We’re dedicated to supporting clients at every stage of development and committed to providing ongoing improvement and support to ensure lasting impact and success.
                    </p>

                    <p className='md14:pt-10 pt-5 md14:w-[600px] md14:text-start text-center text-md text-gray-600 md10:block hidden'>With the blend of highly Qualified Engineers, Deliberating Analysts, Imaginative Designers and Attentive QA Team. Our team is ready to serve you at each step of your product development. Not only that, we guarantee our constant support & improvement for a lifetime.</p>

                    <p className="md14:pt-10 pt-5 md14:w-[600px] md14:text-start text-center text-md text-gray-600 md10:hidden block">
                        At Techbers, we believe that a structured process is key to delivering exceptional solutions. Our approach is modern, agile, and adaptable, ensuring that we respond effectively to client feedback and changing requirements. From discovery through deployment, our skilled team—including expert engineers, insightful analysts, creative designers, and meticulous QA specialists—collaborates to bring each project to life with precision and care.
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
};

export default Our_process;



// Our_process 

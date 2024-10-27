// import { useLocation } from "react-router-dom";
import { Api_development, Digitals, Mobile_design, ecommerce, webs_design, websites, websitesempty } from "../../Constants/WebsiteData_render";


const DevelopmentSer = () => {
    let title = websitesempty;
    if (location.pathname === "/front-end-development-service") {
        title = websites
    }
    if (location.pathname === "/back-end-development-service") {
        title = Digitals
    }
    if (location.pathname === "/e-commerce-development-service") {
        title = ecommerce
    }
    if (location.pathname === "/web-application-development-service") {
        title = webs_design
    }
    if (location.pathname === "/mobile-responsive-development-service") {
        title = Mobile_design
    }
    if (location.pathname === "/api-development-service") {
        title = Api_development
    }

    return (
        <section className='md5:mx-4 mx-2 mt-12'>
            <div>
                <h2 className='md9:text-4xl text-3xl font-semibold text-center' style={{ lineHeight: "50px" }}>Elevate Your Experience with
                    <br className="md9:block hidden" />
                    Our Suite of Services </h2>
            </div>
            <div className='grid md1:grid-cols-3 md4:grid-cols-2 grid-cols-1 gap-3   md10:mx-0 mt-12'>
                {title.map((service,) => (
                    <div className='bg-servicecolor px-4 py-8 text-black rounded-lg hover:transition-transform hover:scale-[1.03] duration-300 ease-in-out' key={service.title}>
                        <h3 className='text-color2 text-xl font-semibold'>{service.title}</h3>
                        <p className='text-[15px] py-2'>{service.desc}</p>
                    </div>
                ))}
            </div>
            <Data1 />

        </section>
    )
}


const Data1 = () => {
    let title = websitesempty;
    if (location.pathname === "/front-end-development-service") {
        title = websites
    }
    if (location.pathname === "/back-end-development-service") {
        title = Digitals
    }
    if (location.pathname === "/e-commerce-development-service") {
        title = ecommerce
    }
    if (location.pathname === "/web-application-development-service") {
        title = webs_design
    }
    if (location.pathname === "/mobile-responsive-development-service") {
        title = Mobile_design
    }
    if (location.pathname === "/api-development-service") {
        title = Api_development
    }
    return (
        <section className="mt-20">
            <div className="bg-secondarycolor md9:py-24 py-16 px-10 flex md18:justify-between justify-center items-center rounded-xl boximages">
                {title.map((lines,) => (
                    <div key={lines}>
                        <h3 className="text-3xl text-white font-semibold">{lines.line}</h3>
                        <p className="text-base text-white md18:max-w-[700px] mt-10">{lines.desc2}</p>
                    </div>
                ))}
            </div>
        </section>
    )
}



export default DevelopmentSer
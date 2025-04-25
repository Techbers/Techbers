
import { useEffect, useState } from "react"

const DowntoUp = () => {

    const [btnshow, setbtnshow] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            const totalHeight = document.body.scrollHeight - window.innerHeight;
            const scrollPosition = window.scrollY;
            const visibilityThreshold = totalHeight * 0.090; // Lowered to 5%

            setbtnshow(scrollPosition > visibilityThreshold && scrollPosition < totalHeight - visibilityThreshold);
        };

        window.addEventListener('scroll', handleScroll);

        return () => {
            window.removeEventListener('scroll', handleScroll);
        };
    }, []);


    return (
        <section className="z-[1000]">
            <div
                className={`scroll-top-button ${btnshow ? "show" : "hide"}`}
                onClick={() => {
                    window.scrollTo({
                        behavior: "smooth",
                        top: 0,
                    });
                }}
            >
                <div className="flex items-center justify-center w-16 h-16 duration-500 ease-in-out transform rounded-full shadow-2xl bg-gradient-to-r from-blue-500 to-purple-600  hover:scale-105 hover:z-10 group">
                    <i className="text-xl text-white fa-solid fa-angle-up group-hover:animate-moveAndSlide"></i>
                </div>
            </div>
        </section>
    )
}

export default DowntoUp;

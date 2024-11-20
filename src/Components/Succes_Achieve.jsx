import { useEffect, useRef, useState } from 'react';

const Succes_Achieve = () => {
  const [isVisible, setIsVisible] = useState(false);
  const starsRef = useRef(null);

  // Intersection Observer to trigger animation when the component enters or exits the viewport
  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      if (entries[0].isIntersecting) {
        setIsVisible(true); // Start animation when in view
      } else {
        setIsVisible(false); // Stop animation when out of view
      }
    }, { threshold: 0.5 });

    if (starsRef.current) {
      observer.observe(starsRef.current);
    }

    return () => {
      if (starsRef.current) {
        observer.unobserve(starsRef.current);
      }
    };
  }, []);

  return (
    <section className='px-2 py-10 mt-8 md3:my-20 mb-14 md1:px-5'>
      <div className='items-center justify-between md1:flex'>
        <div className="">
          <h2 className='md1:text-4xl md9:text-3xl text-2xl md1:text-start text-center font-semibold md9:w-[600px] leadhight' style={{"lineHeight":"50px"}}>
            Our Proud Moments and Accomplishments
          </h2>
          <p className='md1:w-[500px] text-base font-normal pt-6 md1:text-start text-center'>
            Techbers stands out as a top software development company, earning high rankings and rave reviews.
          </p>
        </div>

        <div className='flex flex-col justify-center py-16 mt-10 bg-gray-200 px-28 rounded-xl md1:mt-0'>
          <div>
            <h2 className={`text-sm text-center md15:text-lg`}>43 Reviews on Expatland</h2>
          </div>
          <div className='flex items-center justify-center gap-4 px-6 mt-5 md7:justify-between'>
            <h2 className='inline-block px-4 py-2 text-xl text-white rounded-full bg-secondarycolor'>E</h2>
            <h3 className='text-3xl'>4.76</h3>
          </div>

          <div className='flex items-center justify-center gap-3 mt-8' ref={starsRef}>
            {[...Array(5)].map((_, index) => (
              <i
                key={index}
                className={`fa-solid fa-star text-3xl transition ease-out ${isVisible ? 'animate-bounceWave text-yellow-400' : 'text-color1'
                  }`}
                style={{
                  animationDelay: `${index * 0.5}s`, // Staggered animation delay
                  animationFillMode: 'forwards', // Ensure the animation stays after it completes
                }}
              ></i>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Succes_Achieve;

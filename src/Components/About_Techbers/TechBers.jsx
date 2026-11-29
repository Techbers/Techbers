import React from 'react'
// import { founderdata } from '../../Constants'

// const TechBers = () => {
//   return (
//     <section className='container mx-auto px-4 py-16'>

//       <div className='flex flex-col-reverse md:flex-row items-center gap-12'>
//         <div className='md:w-1/2'>
//           <h2 className='text-3xl md:text-5xl font-semibold'>Hi! We are TechBers</h2>
//           <p className='mt-4 text-lg text-gray-700'>We specialize in creating groundbreaking digital solutions of the highest caliber for clients around the globe.</p>
//           <p className='mt-4 text-gray-600'>Since 2011, TechBers has been a prominent software development company, renowned for our exceptional team of skilled designers and developers. We have continuously delivered cutting-edge software services and solutions, solidifying our position as industry leaders.</p>
//         </div>

//         <div className='md:w-1/2 flex justify-center'>
//           <img
//             src='https://devhouse.co/wp-content/uploads/2023/03/dedicated-300x300.png'
//             alt='Team illustration'
//             className='w-full max-w-sm object-contain'
//           />
//         </div>
//       </div>

//       <div className='flex flex-col md:flex-row items-center gap-12 mt-16'>
//         <div className='md:w-1/2'>
//           <h2 className='text-3xl md:text-5xl font-semibold leading-normal'>Our Guiding Principles</h2>
//           <p className='mt-5 text-gray-600'>TechBers is committed to leveraging advanced technology and a skilled team of designers and developers to solve complex technical challenges, driving substantial business growth for our clients. With a systematic approach and a focus on top-notch technologies, we provide cutting-edge solutions that serve as a roadmap for our satisfied clients.</p>
//         </div>
//         <div className='md:w-1/2 flex justify-center'>
//           <img
//             src='https://devhouse.co/wp-content/uploads/2023/03/Game-Development-Services-245x300.png'
//             alt='Services illustration'
//             className='w-full max-w-xs object-contain'
//           />
//         </div>
//       </div>

//       <LeaderCofounders />

//     </section>
//   )
// }

// const LeaderCofounders = () => {
//   return (
//     <section className='container mx-auto px-4 py-12'>
//       <div className='text-center max-w-3xl mx-auto'>
//         <h2 className='text-3xl md:text-5xl font-semibold'>Our core leadership squad</h2>
//         <p className='text-base mt-5 leading-relaxed text-gray-600'>Our leadership team is the cornerstone of our organization, dedicated to ensuring clients receive effective solutions that solve their business challenges. With their guidance, we navigate complex projects to deliver seamless end products. They inspire creativity, foster collaboration, and drive innovation, empowering our team to excel. Committed to excellence, they uphold our values and champion our clients' success.</p>
//       </div>

//       <div className='mt-10 grid gap-8 sm:grid-cols-2 md:grid-cols-3'>
//         {founderdata.map((founder) => (
//           <article key={founder.id} className='bg-white border border-color3 rounded-lg overflow-hidden shadow-sm hover:shadow-md transition'>
//             <img src={founder.img} alt={`${founder.name} photo`} className='w-full h-56 object-cover' />
//             <div className='p-4 flex items-center justify-between'>
//               <div>
//                 <h3 className='text-lg font-semibold'>{founder.name}</h3>
//                 <p className='text-sm text-color2'>{founder.title}</p>
//               </div>
//               <div className='flex items-center space-x-3 text-xl'>
//                 <a href={founder.mail} aria-label={`Email ${founder.name}`}>
//                   <i className={founder.logo1}></i>
//                 </a>
//                 <a href={founder.linkdin} target='_blank' rel='noreferrer noopener' aria-label={`${founder.name} LinkedIn`}>
//                   <i className={founder.logo2}></i>
//                 </a>
//               </div>
//             </div>
//           </article>
//         ))}
//       </div>
//     </section>
//   )
// }

// export default TechBers

import { founderdata } from '../../Constants'

const TechBers = () => {
  return (
    <section className='md5:mx-4 mx-2 md5:mt-[-750px] mt-[-870px]'>

      <div className='flex md1:flex-row flex-col md1:items-center justify-between mt-24 md1:px-5 px-2'>
        <div className='md1:max-w-[40%] md1:mb-0 mb-16'>
          <h2 className='md1:text-5xl text-3xl font-semibold'>Hi! We are TechBere</h2>
          <p className='md5:text-xl md1:w-[480px] font-normal py-5'>We specialize in creating groundbreaking digital solutions of the highest caliber for clients around the globe.</p>
          <p className='md1:w-[480px]'>Since 2011, Dev House has been a prominent software development company, renowned for our exceptional team of skilled designers and developers. We have continuously delivered cutting-edge software services and solutions, solidifying our position as industry leaders.</p>
        </div>


        <div><img decoding="async" width="300" height="300" className="attachment-medium size-medium wp-image-4552 entered lazyloaded" alt="" data-lazy-srcset="https://devhouse.co/wp-content/uploads/2023/03/dedicated-300x300.png 300w, https://devhouse.co/wp-content/uploads/2023/03/dedicated-1024x1024.png 1024w, https://devhouse.co/wp-content/uploads/2023/03/dedicated-150x150.png 150w, https://devhouse.co/wp-content/uploads/2023/03/dedicated-768x768.png 768w, https://devhouse.co/wp-content/uploads/2023/03/dedicated.png 1080w" data-lazy-sizes="(max-width: 300px) 100vw, 300px" data-lazy-src="https://devhouse.co/wp-content/uploads/2023/03/dedicated-300x300.png" src="https://devhouse.co/wp-content/uploads/2023/03/dedicated-300x300.png" data-ll-status="loaded" sizes="(max-width: 300px) 100vw, 300px" srcSet="https://devhouse.co/wp-content/uploads/2023/03/dedicated-300x300.png 300w, https://devhouse.co/wp-content/uploads/2023/03/dedicated-1024x1024.png 1024w, https://devhouse.co/wp-content/uploads/2023/03/dedicated-150x150.png 150w, https://devhouse.co/wp-content/uploads/2023/03/dedicated-768x768.png 768w, https://devhouse.co/wp-content/uploads/2023/03/dedicated.png 1080w" /></div>
      </div>

      <div className='flex  md1:items-center md1:flex-row-reverse flex-col justify-between px-4 pt-16'>
        <div className='md1:max-w-[40%] md1:mt-0 mt-12'>
          <h2 className='md1:text-5xl text-3xl font-semibold leading-normal'>Our Guiding Principles</h2>
          <p className='mt-5'>TechBers is committed to leveraging advanced technology and a skilled team of designers and developers to solve complex technical challenges, driving substantial business growth for our clients. With a systematic approach and a focus on top-notch technologies, we provide cutting-edge solutions that serve as a roadmap for our satisfied clients.</p>
        </div>
        <div className='my-6'>
          <img decoding="async" width="245" height="300" src="https://devhouse.co/wp-content/uploads/2023/03/Game-Development-Services-245x300.png" className="attachment-medium size-medium wp-image-2891 entered lazyloaded" alt="" data-lazy-srcset="https://devhouse.co/wp-content/uploads/2023/03/Game-Development-Services-245x300.png 245w, https://devhouse.co/wp-content/uploads/2023/03/Game-Development-Services-836x1024.png 836w, https://devhouse.co/wp-content/uploads/2023/03/Game-Development-Services-768x940.png 768w, https://devhouse.co/wp-content/uploads/2023/03/Game-Development-Services.png 882w" data-lazy-sizes="(max-width: 245px) 100vw, 245px" data-lazy-src="https://devhouse.co/wp-content/uploads/2023/03/Game-Development-Services-245x300.png" data-ll-status="loaded" sizes="(max-width: 245px) 100vw, 245px" srcSet="https://devhouse.co/wp-content/uploads/2023/03/Game-Development-Services-245x300.png 245w, https://devhouse.co/wp-content/uploads/2023/03/Game-Development-Services-836x1024.png 836w, https://devhouse.co/wp-content/uploads/2023/03/Game-Development-Services-768x940.png 768w, https://devhouse.co/wp-content/uploads/2023/03/Game-Development-Services.png 882w" />
        </div>
      </div>


      <Leadercofounders />

      
    </section>
  )
}





  
const Leadercofounders = () => {
  return (
    <section className='mx-1'>
      <div>
        <div className=' flex justify-center flex-col items-center'>
          <h2 className='md1:text-5xl text-3xl md1:text-start text-center leading-normal font-semibold'>Our core leadership squad</h2>
          <p className='text-base mt-5 leading-relaxed  text-center md1:px-40'>Our leadership team is the cornerstone of our organization, dedicated to ensuring clients receive effective solutions that solve their business challenges. With their guidance, we navigate complex projects to deliver seamless end products. They inspire creativity, foster collaboration, and drive innovation, empowering our team to excel. Committed to excellence, they uphold our values and champion our clients success.</p>
        </div>
        {/* Co-Founders */}
        <div>
          <div className='grid md13:grid-cols-3 md12:grid-cols-2 items-center gap-x-3 gap-y-10 my-10 '>
            {founderdata.map((founders) => (
              <div className='border-color3 border-[10px] rounded-xl
              md12:w-[440px] transition-all duration-700 hover:scale-[1.02]
              '
              key={founders.id}
              >
                <div className=''>
                  <img src={founders.img} className='md8:h-[500px] object-cover w-[500px]' alt="" />
                </div>
                <div className='flex items-center justify-between mr-4'>
                  <div className=''>
                    <h2 className='text-base font-normal mt-4 ml-2'>{founders.name}</h2>
                    <h3 className='ml-2 text-xl font-semibold text-color2'>{founders.title}</h3>
                  </div >
                  <div className='flex items-center text-xl gap-4'>
                    <a href={founders.mail}>
                      <i className={founders.logo1}></i>
                    </a>
                    <a href={founders.linkdin} target='blank'>
                      <i className={founders.logo2}></i>
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}





export default TechBers
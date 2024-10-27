import { Allwebsdata } from '../Constants/WebsiteData_render'

const Website_Development = () => {
    return (
        <section className='my-20 md5:mx-4 mx-2'>
            <div>
                <h2 className='md9:text-4xl text-3xl font-semibold text-center' style={{ lineHeight: "50px" }}>Dive into the Excellence of Our Offshore
                    Web
                    <br className='md9:block hidden' />

                    Development Services, Featuring</h2>
            </div>
            <div className='mt-14 grid md2:grid-cols-2 grid-cols-1 gap-x-7 gap-y-5 items-center'>
                {Allwebsdata.map((Links) => (
                    <div className='bg-[#07426ff5] text-white px-4 py-6 rounded-lg' key={Links.desc}>
                        <h2 className='md5:text-xl text-base font-semibold'>
                            {Links.title}
                        </h2>
                        <p className='text-base  mt-4 leading-loose font-normal'>{Links.desc}</p>
                        <div className={Links.class}>
                            <button className='bg-servicecolor px-3 py-2 rounded'>{Links.buttons1}</button>
                            <button className='bg-servicecolor px-3 py-2 rounded'>{Links.buttons2}</button>
                            <button className='bg-servicecolor px-3 py-2 rounded'>{Links.buttons3}</button>
                            <button className='bg-servicecolor px-3 py-2 rounded'>{Links.buttons4}</button>
                            <button className='bg-servicecolor px-3 py-2 rounded'>{Links.buttons5}</button>
                            <button className='bg-servicecolor px-3 py-2 rounded'>{Links.buttons6}</button>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    )

}

export default Website_Development
import Services from '../Services'
import Contect_us from '../Contect_us'

const Insightspage = () => {
  return (
    <section className='mx-4'>
      <div>
        <div className='flex justify-between items-start gap-16'>
          <div >
            <img src="./Your Top 10 Tough, and Common, Human Resources Questions and Problems.jpg" className='rounded-2xl' alt="" />
          </div>
          <div className=''>
            <h1></h1>
            <h2 className='text-2xl  font-semibold'>Discover the epitome of tech excellence - choose us for unparalleled services.</h2>
          </div>
        </div>
        <Services />
        <Contect_us />
      </div>
    </section>
  )
}

export default Insightspage
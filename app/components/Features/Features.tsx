import React from 'react'
import Image from "next/image"
import IMAGE from "@/public/FoodWeb2.png"
import { FaUser } from 'react-icons/fa'
const Features = () => {
  return (
    <div className='h-160 w-full flex flex-col sm:flex-row p-7 gap-5 relative'>
  <div className='sm:h-full h-[100%] flex justify-center items-center sm:w-[50%] w-full' >
       <Image src={IMAGE} alt='Floating' className="flow-animation" data-aos="fade-up"/>
       </div>
       <div className='flex sm:h-full h-[50%] sm:w-[43%] w-full flex-col gap-6 p-5'>
        <button className='flex justify-center items-center sm:h-9 h-15 sm:w-28 w-28 p-3 bg-red-200 rounded-xl' data-aos="fade-left"
            data-aos-delay="200">
            <h1 className='text-red-800 font-bold'>You have</h1>
        </button>
        <h1 className='sm:text-5xl text-3xl font-bold' data-aos="fade-left"
            data-aos-delay="350">Delicious <span className='text-red-500'>features</span></h1>
        <p className='sm:text-base text-[13px]' data-aos="fade-left"
            data-aos-delay="450" >Lorem ipsum dolor sit amet consectetur adipisicing elit. Exercitationem earum impedit aut nisi voluptates alias nemo vitae iure. Aspernatur voluptas non assumenda labore provident dolores atque culpa accusantium, soluta blanditiis.</p>

        <div className='flex gap-10' data-aos="fade-up"
            data-aos-delay="500">
        <div className='h-11 w-13 rounded-xl rotate-40 border-1 border-red-600'>
          <div className='h-full w-full flex justify-center items-center rotate-0'>
          < FaUser className='-rotate-40 text-xl text-red-500'/>
          </div>
        </div>
        <div className='w-full'>
          <h1>Complete Learning</h1>
          <p>Mastering the art of cooking with comprenhensive currirculum, suitable for all skil levels </p>
          </div>
        </div>

        <div className='flex gap-10'
        data-aos="fade-up"
        data-aos-delay="600">
          <div className='h-11 w-13 rounded-xl rotate-40 border-1 border-red-600'>
        <div className='h-full w-full flex justify-center items-center rotate-0'>
          < FaUser className='-rotate-40 text-xl text-red-500'/>
          </div>
        </div>
        <div className='w-full'>
          <h1>Complete Learning</h1>
          <p>Mastering the art of cooking with comprenhensive currirculum, suitable for all skil levels </p>
          </div>
        </div>

        <div className='flex gap-10'  data-aos="fade-up"
            data-aos-delay="700">
        <div className='h-11 w-13 rounded-xl rotate-40 border-1 border-red-600'>
        <div className='h-full w-full flex justify-center items-center rotate-0'>
          < FaUser className='-rotate-40 text-xl text-red-500'/>
          </div>
        </div>
        <div className='w-full'>
          <h1>Complete Learning</h1>
          <p>Mastering the art of cooking with comprenhensive currirculum, suitable for all skil levels </p>
          </div>
        </div>

        <div className='flex gap-10' data-aos="fade-up"
            data-aos-delay="800">
                <button className='h-11 w-30 bg-red-500 rounded-xl'>
                  <h1 className='text-white text-base font-bold'>Join us</h1>
                </button>

                <button className='h-10 w-50 flex flex-col'>
                  <h1 className='text-red-500 text-base font-bold'>Connect with</h1>
                  <p>best chefs in the world</p>
                </button>
           </div>
</div>
    </div>
  )
}

export default Features
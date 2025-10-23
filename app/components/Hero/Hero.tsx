import React from 'react'
import Image from "next/image"
import Img from "@/public/FoodWeb.png"
const Hero = () => {
  return (
    <div className='flex flex-col sm:flex sm:flex-row sm:h-140 h-190 sm:gap-5 gap-40 pb-10 sm:pb-0 w-full p-0'>
       <div className='sm:h-full h-50 sm:w-[50%] w-full p-10 flex flex-col gap-5'>
        <button className='h-9 w-23 bg-red-400 rounded-xl'>
            <h1 className='text-red-800'>You can</h1>
        </button>
        <h1 className='sm:text-6xl  text-3xl w-full font-bold'>Learn to cook like a pro from the world's best chefs.</h1>
           <p className='text-[14px]'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Nesciunt possimus ea quam a. Inventore, optio rerum alias accusamus deleniti 
           cupiditate officia quod incidunt necessitatibus temporibus facere ab iusto beatae quas!
           </p>
           <div className='flex gap-6'>
                <button className='h-11 w-30 bg-red-500 rounded-xl'>
                  <h1 className='text-white text-base font-bold'>Join us</h1>
                </button>

                <button className='h-11 w-30 border-1 border-red-500 rounded-xl'>
                  <h1 className='text-red-500 text-base font-bold'>Join us</h1>
                </button>
           </div>
       </div>

       <div className='sm:h-full h-[100%] flex justify-center items-center sm:w-[50%] w-full'>
       <Image src={Img} alt='houseImg' className="w-[90%] h-[100%] flex  object-contain sm:object-cover"/>
       </div>
    </div>
  )
}

export default Hero
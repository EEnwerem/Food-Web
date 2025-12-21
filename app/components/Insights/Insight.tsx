import React from 'react'
import Image from 'next/image'
import Image1 from "@/public/Image1.jpeg"
import Image2 from "@/public/image2.jpeg"
import Image3 from "@/public/Image3.jpeg"
import Image4 from "@/public/image4.jpeg"

const Insight = () => {
  return (
    <div className="h-auto w-full bg-pink-50 p-8 flex flex-col gap-1 sm:gap-1 items-center justify-center">
        <div className='h-auto  flex flex-col justify-center items-center gap-2 sm:w-[50%] w-full '>
            <h1 className='sm:text-4xl text-2xl font-semiboldmibold'>Recipie <span className='text-red-500'>Insight</span></h1>
            <p className='sm:text-center sm:base text-[15px]'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Omnis similique assumenda cum aliquam, consequatur enim.
                Aspernatur explicabo iure, officiis accusantium similique ad, ab eligendi labore, libero inventore mollitia iste animi.</p>
                <button className='h-10 w-35 rounded-full border-1 border-red-500 font-semiboldmibold text-red-500'>Explore</button>
        </div>
        <div className='h-auto sm:h-100 w-full  flex justify-center items-center sm:flex-row lg:flex lex-col md:grid md:grid-cols-2 md:justify-center flex-col gap-7 p-10'>
          <div className='h-full w-85 rounded-3xl p-3 gap-2 flex flex-col shadow-xl bg-white'>
            <div className='h-[50%] rounded-3xl w-full bg-amber-500'>
              <Image src={Image1} alt='' className='object-cover h-full w-full rounded-3xl'/>
            </div>
            <div className='h-[50%] w-full'>
                <h1 className='font-semibold'>Salad Symphony: the Art of Fresh Flavors</h1>
                <p className='text-[10px]'>Lorem ipsum dolor, sit amet consectetur adipisicing elit. Porro aspernatur doloremque sit explicabo nobis eos harum totam incidunt sed accusantium cum, suscipit eaque ut nihil ullam animi omnis distinctio nostrum?</p>
                <button className='h-9 w-25 rounded-xl text-red-500 font-semibold'>June 2024</button>
            </div>
          </div>
          
          <div className='h-full w-85 rounded-3xl p-3 gap-2 flex flex-col shadow-xl bg-white'>
            <div className='h-[50%] rounded-3xl w-full bg-amber-500'>
            <Image src={Image2} alt='' className='object-cover h-full w-full rounded-3xl'/>
            </div>
            <div className='h-[50%] w-full'>
                <h1 className='font-semibold'>Salad Symphony: the Art of Fresh Flavors</h1>
                <p className='text-[10px]'>Lorem ipsum dolor, sit amet consectetur adipisicing elit. Porro aspernatur doloremque sit explicabo nobis eos harum totam incidunt sed accusantium cum, suscipit eaque ut nihil ullam animi omnis distinctio nostrum?</p>
                <button className='h-9 w-25 rounded-xl text-red-500 font-semibold'>June 2024</button>
            </div>
          </div>

          <div className='h-full w-85 rounded-3xl p-3 gap-2 flex flex-col shadow-xl bg-white'>
            <div className='h-[50%] rounded-3xl w-full bg-amber-500'>
            <Image src={Image3} alt='' className='object-cover h-full w-full rounded-3xl'/>
            </div>
            <div className='h-[50%] w-full'>
                <h1 className='font-semibold'>Salad Symphony: the Art of Fresh Flavors</h1>
                <p className='text-[10px]'>Lorem ipsum dolor, sit amet consectetur adipisicing elit. Porro aspernatur doloremque sit explicabo nobis eos harum totam incidunt sed accusantium cum, suscipit eaque ut nihil ullam animi omnis distinctio nostrum?</p>
                <button className='h-9 w-25 rounded-xl  text-red-500 font-semibold'>June 2024</button>
            </div>
          </div>

          <div className='h-full w-85 rounded-3xl p-3 gap-2 flex flex-col shadow-xl bg-white '>
            <div className='h-[50%] rounded-3xl w-full bg-amber-500'>
            <Image src={Image4} alt='' className='object-cover h-full w-full rounded-3xl'/>
            </div>
            <div className='h-[50%] w-full'>
                <h1 className='font-semibold'>Salad Symphony: the Art of Fresh Flavors</h1>
                <p className='text-[10px]'>Lorem ipsum dolor, sit amet consectetur adipisicing elit. Porro aspernatur doloremque sit explicabo nobis eos harum totam incidunt sed accusantium cum, suscipit eaque ut nihil ullam animi omnis distinctio nostrum?</p>
                <button className='h-9 w-25 rounded-xl  text-red-500 font-semibold'>June 2024</button>
            </div>
          </div>
        </div>
    </div>
  )
}

export default Insight
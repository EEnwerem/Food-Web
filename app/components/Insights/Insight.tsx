import React from 'react'
import Image from 'next/image'
import IMG from "@/public/image4.jpeg"
import IMG2 from "@/public/Image1.jpeg"
import IMG3 from "@/public/Image3.jpeg"
import IMG4 from "@/public/image2.jpeg"
const Insight = () => {
  return (
    <div className='h-auto w-full bg-pink-50 flex flex-col gap-1 p-10 justify-center -mb-100'>
        <div className='h-auto w-full p-10 flex justify-center gap-2 items-center sm:mt-0 mt-20'>
            <div className='flex h-20 flex-col gap-2 justify-center items-center '>
                <h1 className='sm:text-5xl text-2xl font-bold'><span className='text-red-600'>Recipie</span> Insights</h1>
                <p className='text-center'>Lorem, ipsum dolor sit amet consectetur adipisicing elit. 
                Illum dolor sed enim sint alias incidunt voluptatem atque dicta, nisi commodi quae perferendis, rem quisquam animi assumenda consequatur? Quaerat, vitae doloremque.</p>
                <button className='h-10 text-red-600 cursor-pointer font-semibold w-30 rounded-xl border-1 border-red-500'>Explore</button>
            </div>
        </div>
        <div className='h-120 p-10 flex flex-col justify-center items-center sm:flex-row w-full gap-10 sm:mt-0 mt-180'>
            <div className='h-full w-70 bg-white p-3 rounded-3xl shadow-xl'>
                <div className='h-[50%] rounded-3xl w-full bg-red-600'>
                    <Image src={IMG} alt='' className='h-full w-full object-cover rounded-3xl'/>
                </div>
                <div className='h-[50%] w-full flex flex-col justify-center items-start gap-1 '>
                    <h1 className='text-xl font-semibold'>Salad Symphoym: the Art of Fresh Flavours</h1>
                    <p className='text-[13px] text-start text-gray-500'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Officiis optio molestiae ducimus maxime dolore. Temporibus, deleniti ducimus voluptatibus repudiandae</p>
                    <button className='h-8 w-25 bg-pink-200 rounded-md text-red-600 font-semibold'>June 2024</button>
                </div>
            </div>

            <div className='h-full w-70 bg-white p-3 rounded-3xl shadow-xl'>
                <div className='h-[50%] rounded-3xl w-full bg-red-600'>
                    <Image src={IMG4} alt='' className='h-full w-full object-cover rounded-3xl'/>
                </div>
                <div className='h-[50%] w-full flex flex-col justify-center items-start gap-1 '>
                    <h1 className='text-xl font-semibold'>Salad Symphoym: the Art of Fresh Flavours</h1>
                    <p className='text-[13px] text-start text-gray-500'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Officiis optio molestiae ducimus maxime dolore. Temporibus, deleniti ducimus voluptatibus repudiandae</p>
                    <button className='h-8 w-25 bg-pink-200 rounded-md text-red-600 font-semibold'>June 2024</button>
                </div>
            </div>

            <div className='h-full w-70 bg-white p-3 rounded-3xl shadow-xl'>
                <div className='h-[50%] rounded-3xl w-full bg-red-600'>
                    <Image src={IMG2} alt='' className='h-full w-full object-cover rounded-3xl'/>
                </div>
                <div className='h-[50%] w-full flex flex-col justify-center items-start gap-1 '>
                    <h1 className='text-xl font-semibold'>Salad Symphoym: the Art of Fresh Flavours</h1>
                    <p className='text-[13px] text-start text-gray-500'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Officiis optio molestiae ducimus maxime dolore. Temporibus, deleniti ducimus voluptatibus repudiandae</p>
                    <button className='h-8 w-25 bg-pink-200 rounded-md text-red-600 font-semibold'>June 2024</button>
                </div>
            </div>

            <div className='h-full w-70 bg-white p-3 rounded-3xl shadow-xl'>
                <div className='h-[50%] rounded-3xl w-full bg-red-600'>
                    <Image src={IMG3} alt='' className='h-full w-full object-cover rounded-3xl'/>
                </div>
                <div className='h-[50%] w-full flex flex-col justify-center items-start gap-1 '>
                    <h1 className='text-xl font-semibold'>Salad Symphoym: the Art of Fresh Flavours</h1>
                    <p className='text-[13px] text-start text-gray-500'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Officiis optio molestiae ducimus maxime dolore. Temporibus, deleniti ducimus voluptatibus repudiandae</p>
                    <button className='h-8 w-25 bg-pink-200 rounded-md text-red-600 font-semibold'>June 2024</button>
                </div>
            </div>
            
        </div>
    </div>
  )
}

export default Insight
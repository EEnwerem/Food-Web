import React from 'react'
import Logo from "@/public/FoodLogoIMG.png"
import Image from "next/image"


const Partner = () => {
  return (
    <div className='sm:h-60 h-45 w-full bg-red-100 gap-3 p-5 justify-center items-center flex flex-col'>
        <div className='h-auto w-full p-7 justify-center flex items-center'>
            <h1 className='sm:text-4xl text-2xl font-bold'>Our Trusted <span className='text-red-600'>Partners</span></h1>
        </div>
        <div className='flex sm:h-30 h-10 w-full justify-center items-center'>
        <Image src={Logo} alt='houseImg' className=" h-[100%] w-[100%] object-cover flex"/>
        </div>
    </div>
  )
}

export default Partner
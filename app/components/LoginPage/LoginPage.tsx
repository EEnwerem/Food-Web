import React from 'react'
import Image from 'next/image'
import IMG from "@/public/man-wearing-apron-baking-kitchen.jpg"
const LoginPage = () => {
  return (
    <div className='h-screen flex relative w-screen gap-5 bg-red-100 p-10'>
      <div className='h-full w-[60%] bg-amber-400 relative'>
      <Image src={IMG} alt='Img' className="w-full h-full flex object-cover"/>
        <div className='absolute inset-0 bg-black/90 flex items-center justify-center '></div>
      </div>
      <div className='h-full w-[40%] bg-amber-400'></div>
    </div>
  )
}

export default LoginPage
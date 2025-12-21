'use client'
import React from 'react'
const ScrollingImage = () => {
    const images = [
        "/scroll/FoodLogo1.png",
        "/scroll/FoodLogo2.png",
        "/scroll/FoodLogo3.png",
        "/scroll/FoodLogo4.png",
    ];

  return (
<div className='relative w-full overflow-hidden py-6 flex items-center justify-center'>

<div className='fade-sides absolute inset-0 z-20'></div>

<div className='w-full overflow-hidden'>
<div className='flex gap-12 animate-[scrollX_5s_linear_infinite] whitespace-nowrap'>

    <div className='flex gap-12 flex-shrink-0'>
        {images.map((src, i) => (
            <img
            key={"first_" + i}
            src={src}
            className='h-32 w-auto object-contain flex-shrink-0'
            alt=''/>
        ))}
    </div>

    <div className='flex gap-12 flex-shrink-0'>
        {images.map((src, i) => (
            <img
            key={"first_" + i}
            src={src}
            className='h-32 w-auto object-contain flex-shrink-0'
            alt=''/>
        ))}
    </div>

     <div className='flex gap-12 flex-shrink-0'>
        {images.map((src, i) => (
            <img
            key={"second_" + i}
            src={src}
            className='h-32 w-auto object-contain flex-shrink-0'
            alt=''/>
        ))}
    </div>


    <div className='flex gap-12 flex-shrink-0'>
        {images.map((src, i) => (
            <img
            key={"third_" + i}
            src={src}
            className='h-32 w-auto object-contain flex-shrink-0'
            alt=''/>
        ))}
    </div>
</div>
</div>


</div>
  )
}

export default ScrollingImage
import React from 'react'

const Newsletter = () => {
  return (
    <div className='h-100 w-full bg-red-500 flex justify-center flex-col gap-10 items-center'>
        <h1 className='sm:text-5xl text-3xl font-bold text-center text-white'>Join Our Newsletter to<br/> To Stay Up</h1>
        <div className='h-15 sm:w-200 w-90 bg-white rounded-full flex justify-between p-2 items-center'>
            <input type="email" placeholder='Enter Your Email' className='text-gray-500 relative sm:left-10 left-5 outline-none border-none w-200' />
            <button className='h-full w-35 text-white font-semibold cursor-pointer p-3 bg-red-500 rounded-full'>Subscribe</button>
        </div>
        <div className='sm:w-[50%] w-full text-[13px] text-center text-white'>
          <p>Lorem ipsum dolor sit, amet consectetur adipisicing elit. Ut, provident soluta voluptatibus iure natus fuga consectetur aperiam sapiente unde sint vitae quibusdam nobis, ducimus ipsum fugiat non libero iusto laudantium?</p>
        </div>

    </div>
  )
}

export default Newsletter
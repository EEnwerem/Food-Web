"use client";

import React from 'react'
import { Swiper, SwiperSlide } from "swiper/react";
import { Scrollbar } from "swiper/modules";
import "swiper/css";
import "swiper/css/scrollbar";
import Image from "next/image";
import UserImg from "@/public/Image3.jpeg"
import "@/app/components/Styling/style.css"; // We'll style it below

const StudentReview = () => {
  return (
    <div className="flex flex-col items-center justify-center w-full py-10 pb-10 bg-white">
    <div className="w-full sm:w-[50%] flex flex-col p-10 justify-center items-center gap-3">
        <h1 className="sm:text-4xl text-2xl font-semibold text-center">What Our <span className="text-red-500">Students Say</span> <br/>About US</h1>
        <p className="text-center text-[12px] sm:text-[14px]">Lorem ipsum dolor sit amet consectetur adipisicing elit. Ipsam deserunt expedita et eum culpa ullam repudiandae temporibus veniam quas? 
           Qui rem quas repellendus eum atque amet excepturi quidem debitis quis?
           </p>
    </div>
  <div className="w-full max-w-6xl px-4">
    <Swiper
      modules={[Scrollbar]}
      spaceBetween={20}
      slidesPerView={1.1} // small overlap look on mobile
      scrollbar={{ draggable: true }}
      breakpoints={{
        640: { slidesPerView: 1.5, spaceBetween: 20 },
        768: { slidesPerView: 2, spaceBetween: 24 },
        1024: { slidesPerView: 3, spaceBetween: 30 },
        1280: { slidesPerView: 4, spaceBetween: 32 },
      }}
      className=" p-10 pb-14"
    >
      {/* CARD 1 */}
      <SwiperSlide className='p-1 sm:left-0 left-7'>
        <div className="flex flex-col h-80 w-70 items-center bg-white rounded-2xl shadow-md overflow-hidden p-6 hover:scale-105 duration-300 gap-3">
          <div className="w-20 h-20  overflow-hidden rounded-full">
            <Image src={UserImg} alt="" />
          </div>
          <div className="text-center">
            <div className="text-lg font-semibold text-gray-800">Calta Elena</div>
            <div className="text-sm text-gray-600">Pastry Artisan</div>
          </div>
          <div className='sm:text-[10px] text-[12px] text-center'>
            <p>
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Praesentium facilis delectus facere neque dolores tempora sequi assumenda eaque, Praesentium facilis delectus facere neque dolores tempora sequi assumenda eaque,
              </p>
          </div>
        </div>
      </SwiperSlide>

      <SwiperSlide className='p-1 sm:left-0 left-0'>
        <div className="flex flex-col h-80 w-70 items-center bg-white rounded-2xl shadow-md overflow-hidden p-6 hover:scale-105 duration-300 gap-3">
          <div className="w-20 h-20  overflow-hidden rounded-full">
            <Image src={UserImg} alt="" />
          </div>
          <div className="text-center">
            <div className="text-lg font-semibold text-gray-800">Calta Elena</div>
            <div className="text-sm text-gray-600">Pastry Artisan</div>
          </div>
          <div className='sm:text-[10px] text-[12px] text-center'>
            <p>
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Praesentium facilis delectus facere neque dolores tempora sequi assumenda eaque, Praesentium facilis delectus facere neque dolores tempora sequi assumenda eaque,
              </p>
          </div>
        </div>
      </SwiperSlide>

      <SwiperSlide className='p-1 sm:left-0 left-0'>
        <div className="flex flex-col h-80 w-70 items-center bg-white rounded-2xl shadow-md overflow-hidden p-6 hover:scale-105 duration-300 gap-3">
          <div className="w-20 h-20  overflow-hidden rounded-full">
            <Image src={UserImg} alt="" />
          </div>
          <div className="text-center">
            <div className="text-lg font-semibold text-gray-800">Calta Elena</div>
            <div className="text-sm text-gray-600">Pastry Artisan</div>
          </div>
          <div className='sm:text-[10px] text-[12px] text-center'>
            <p>
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Praesentium facilis delectus facere neque dolores tempora sequi assumenda eaque, Praesentium facilis delectus facere neque dolores tempora sequi assumenda eaque,
              </p>
          </div>
        </div>
      </SwiperSlide>

      <SwiperSlide className='p-1 sm:left-0 left-0'>
        <div className="flex flex-col h-80 w-70 items-center bg-white rounded-2xl shadow-md overflow-hidden p-6 hover:scale-105 duration-300 gap-3">
          <div className="w-20 h-20  overflow-hidden rounded-full">
            <Image src={UserImg} alt="" />
          </div>
          <div className="text-center">
            <div className="text-lg font-semibold text-gray-800">Calta Elena</div>
            <div className="text-sm text-gray-600">Pastry Artisan</div>
          </div>
          <div className='sm:text-[10px] text-[12px] text-center'>
            <p>
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Praesentium facilis delectus facere neque dolores tempora sequi assumenda eaque, Praesentium facilis delectus facere neque dolores tempora sequi assumenda eaque,
              </p>
          </div>
        </div>
      </SwiperSlide>

      <SwiperSlide className='p-1 sm:left-0 left-0'>
        <div className="flex flex-col h-80 w-70 items-center bg-white rounded-2xl shadow-md overflow-hidden p-6 hover:scale-105 duration-300 gap-3">
          <div className="w-20 h-20  overflow-hidden rounded-full">
            <Image src={UserImg} alt="" />
          </div>
          <div className="text-center">
            <div className="text-lg font-semibold text-gray-800">Calta Elena</div>
            <div className="text-sm text-gray-600">Pastry Artisan</div>
          </div>
          <div className='sm:text-[10px] text-[12px] text-center'>
            <p>
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Praesentium facilis delectus facere neque dolores tempora sequi assumenda eaque, Praesentium facilis delectus facere neque dolores tempora sequi assumenda eaque,
              </p>
          </div>
        </div>
      </SwiperSlide>

      <SwiperSlide className='p-1 sm:left-0 left-0'>
        <div className="flex flex-col h-80 w-70 items-center bg-white rounded-2xl shadow-md overflow-hidden p-6 hover:scale-105 duration-300 gap-3">
          <div className="w-20 h-20  overflow-hidden rounded-full">
            <Image src={UserImg} alt="" />
          </div>
          <div className="text-center">
            <div className="text-lg font-semibold text-gray-800">Calta Elena</div>
            <div className="text-sm text-gray-600">Pastry Artisan</div>
          </div>
          <div className='sm:text-[10px] text-[12px] text-center'>
            <p>
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Praesentium facilis delectus facere neque dolores tempora sequi assumenda eaque, Praesentium facilis delectus facere neque dolores tempora sequi assumenda eaque,
              </p>
          </div>
        </div>
      </SwiperSlide>
    </Swiper>
  </div>
</div>
  )
}

export default StudentReview
"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import { Scrollbar } from "swiper/modules";
import "swiper/css";
import "swiper/css/scrollbar";
import Image from "next/image";
import UserImg from "@/public/Image3.jpeg"
import "@/app/components/Styling/style.css"; // We'll style it below


const Explore = () => {
  return (
    
    
        <div className="flex flex-col items-center justify-center w-full py-10 pb-10 bg-white">
            <div className="sm:w-[70%] w-full flex flex-col p-10 justify-center items-center">
                <h1 className="sm:text-4xl text-2xl font-semibold">Explore <span className="text-red-500">Instructors</span></h1>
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
              <SwiperSlide>
                <div className="flex flex-col items-center bg-white rounded-2xl shadow-md overflow-hidden p-6 hover:scale-105 duration-300">
                  <div className="w-40 h-40 mb-4 overflow-hidden rounded-full">
                    <Image src={UserImg} alt="" />
                  </div>
                  <div className="text-center">
                    <div className="text-lg font-semibold text-gray-800">Calta Elena</div>
                    <div className="text-sm text-gray-600">Pastry Artisan</div>
                  </div>
                </div>
              </SwiperSlide>
    
              {/* CARD 2 */}
              <SwiperSlide>
                <div className="flex flex-col items-center bg-white rounded-2xl shadow-md overflow-hidden p-6 hover:scale-105 duration-300">
                  <div className="w-40 h-40 mb-4 overflow-hidden rounded-full">
                  <Image src={UserImg} alt="" />

                  </div>
                  <div className="text-center">
                    <div className="text-lg font-semibold text-gray-800">Sara Meznai</div>
                    <div className="text-sm text-gray-600">Moroccan Food</div>
                  </div>
                </div>
              </SwiperSlide>
    
              {/* CARD 3 */}
              <SwiperSlide>
                <div className="flex flex-col items-center bg-white rounded-2xl shadow-md overflow-hidden p-6 hover:scale-105 duration-300">
                  <div className="w-40 h-40 mb-4 overflow-hidden rounded-full">
                  <Image src={UserImg} alt="" />

                  </div>
                  <div className="text-center">
                    <div className="text-lg font-semibold text-gray-800">Steve Dylan</div>
                    <div className="text-sm text-gray-600">Sushi Maestro</div>
                  </div>
                </div>
              </SwiperSlide>
    
              {/* CARD 4 */}
              <SwiperSlide>
                <div className="flex flex-col items-center bg-white rounded-2xl shadow-md overflow-hidden p-6 hover:scale-105 duration-300">
                  <div className="w-40 h-40 mb-4 overflow-hidden rounded-full">
                  <Image src={UserImg} alt="" />

                  </div>
                  <div className="text-center">
                    <div className="text-lg font-semibold text-gray-800">Extra Chef</div>
                    <div className="text-sm text-gray-600">Italian Cuisine</div>
                  </div>
                </div>
              </SwiperSlide>
              <SwiperSlide>
                <div className="flex flex-col items-center bg-white rounded-2xl shadow-md overflow-hidden p-6 hover:scale-105 duration-300">
                  <div className="w-40 h-40 mb-4 overflow-hidden rounded-full">
                  <Image src={UserImg} alt="" />

                  </div>
                  <div className="text-center">
                    <div className="text-lg font-semibold text-gray-800">Extra Chef</div>
                    <div className="text-sm text-gray-600">Italian Cuisine</div>
                  </div>
                </div>
              </SwiperSlide>


              <SwiperSlide>
                <div className="flex flex-col items-center bg-white rounded-2xl shadow-md overflow-hidden p-6 hover:scale-105 duration-300">
                  <div className="w-40 h-40 mb-4 overflow-hidden rounded-full">
                  <Image src={UserImg} alt="" />

                  </div>
                  <div className="text-center">
                    <div className="text-lg font-semibold text-gray-800">Extra Chef</div>
                    <div className="text-sm text-gray-600">Italian Cuisine</div>
                  </div>
                </div>
              </SwiperSlide>


              <SwiperSlide>
                <div className="flex flex-col items-center bg-white rounded-2xl shadow-md overflow-hidden p-6 hover:scale-105 duration-300">
                  <div className="w-40 h-40 mb-4 overflow-hidden rounded-full">
                  <Image src={UserImg} alt="" />

                  </div>
                  <div className="text-center">
                    <div className="text-lg font-semibold text-gray-800">Extra Chef</div>
                    <div className="text-sm text-gray-600">Italian Cuisine</div>
                  </div>
                </div>
              </SwiperSlide>
              
            </Swiper>
          </div>
        </div>
    
  )
}

export default Explore
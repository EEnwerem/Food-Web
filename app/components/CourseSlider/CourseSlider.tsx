"use client";
import { Swiper, SwiperSlide } from "swiper/react";
import { useRef } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { Navigation } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css";
import "swiper/css/navigation";
import Image from "next/image";
import Image1 from "@/public/Image1.jpeg"
import Image2 from "@/public/image2.jpeg"
import Image3 from "@/public/Image3.jpeg"
import Image4 from "@/public/image4.jpeg"
import { MdTimer } from "react-icons/md";
import { FiShare } from "react-icons/fi";
import { GiToolbox } from "react-icons/gi";
import Link from "next/link";

const CourseSlider = () => {
    const prevRef = useRef(null);
    const nextRef = useRef(null);
  return (
    <div id="course">
        <div className="w-full h-100 mt-150 pb-130 sm:mt-0 sm:px-20 px-7 py-10">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-semibold">Pick a <span className="text-red-500">course</span> and get started in your learning</h2>
        <div className="flex gap-2">
          <button
            ref={prevRef}
            className="p-2 bg-white rounded-full hover:bg-red-400 border-1 border-gray-300 cursor-pointer"
          >
            <ArrowLeft className="w-5 h-5 full hover:text-white"  />
          </button>
          <button
            ref={nextRef}
            className="p-2 bg-white rounded-full hover:bg-red-400 border-1 border-gray-300 cursor-pointer"
          >
            <ArrowRight className="w-5 h-5 full hover:text-white"  />
          </button>
        </div>
      </div>

      {/* Swiper */}
      <Swiper
        modules={[Navigation]}
        spaceBetween={20}
        slidesPerView={1}
        onInit={(swiper) => {
            if (swiper.params.navigation && typeof swiper.params.navigation !== 'boolean') {
              swiper.params.navigation.prevEl = prevRef.current;
              swiper.params.navigation.nextEl = nextRef.current;
            }
            swiper.navigation.init();
            swiper.navigation.update();
          }}
        breakpoints={{
          640: { slidesPerView: 1.2 },
          768: { slidesPerView: 2 },
          1024: { slidesPerView: 3 },
        }}
      >
       <SwiperSlide>
       <Link href="https://youtu.be/4lBwq59ikiE?si=y_PpVOnEgMOj_Am9">
          <div className="bg-white sm:w-80 w-full  h-100 flex items-center flex-col rounded-2xl shadow-xl mb-20 overflow-hidden p-5 hover:scale-95 duration-300 cursor-pointer">
            <div className="relative h-50 w-full bg-red-500 rounded-2xl">
             <Image src={Image1} alt="" className=" flex h-full -w-full object-cover rounded-2xl" />
              <span className="absolute top-40 left-3 bg-red-600 text-white text-sm px-3 py-1 rounded-full">
                New
              </span>
            </div>
            <div className="p-1 flex h-auto justify-start items-center flex-col border-b-1 border-gray-900">
              <h3 className="text-1xl font-semibold mb-2">
                Moroccan Culinary Delights Food Masterclass
              </h3>
              <div className="h-10 w-full flex gap-4">
                <div className="flex flex-row gap-2">
                  <GiToolbox className="text-100  text-red-600"/>
                  <h1 className="text-[14px]">32 lessons</h1>
                </div>

                <div className="flex flex-row gap-2">
                  <MdTimer className="text-100 text-red-600"/>
                  <h1 className="text-[14px]">12 Hours</h1>
                </div>

                <div className="flex flex-row gap-2">
                  <FiShare className="text-100  text-red-600"/>
                  <h1 className="text-[14px]">+23.3k</h1>
                </div>

              </div>
            </div>
            <div className="h-20 w-full flex gap-2 items-center p-3">
                <div className="flex gap-0.1">
                    <div className="h-8 w-8 rounded-full bg-red-500 border-2 border-red-100 "></div>
                    <div className="h-8 w-8 rounded-full bg-red-500 -left-2 border-2 border-red-100 relative"></div>
                </div>
                <p className="text-[15px] font-semibold"> 
                  Moroccan interview
                </p>
            </div>
          </div>
</Link> 
        </SwiperSlide>


        <SwiperSlide>
       <Link href="https://youtu.be/4lBwq59ikiE?si=y_PpVOnEgMOj_Am9">
          <div className="bg-white sm:w-80 w-full  h-100 flex items-center flex-col rounded-2xl shadow-xl mb-20 overflow-hidden p-5 hover:scale-95 duration-300 cursor-pointer">
            <div className="relative h-50 w-full bg-red-500 rounded-2xl">
             <Image src={Image4} alt="" className=" flex h-full -w-full object-cover rounded-2xl" />
              <span className="absolute top-40 left-3 bg-red-600 text-white text-sm px-3 py-1 rounded-full">
                New
              </span>
            </div>
            <div className="p-1 flex h-27 justify-start items-center flex-col border-b-1 border-gray-900">
              <h3 className="text-1xl font-semibold mb-2">
               Salad Mastery: Fish Flavours,Endless Varieties
              </h3>
              <div className="h-10 w-full flex gap-4">
                <div className="flex flex-row gap-2">
                  <GiToolbox className="text-100  text-red-600"/>
                  <h1 className="text-[14px]">32 lessons</h1>
                </div>

                <div className="flex flex-row gap-2">
                  <MdTimer className="text-100 text-red-600"/>
                  <h1 className="text-[14px]">12 Hours</h1>
                </div>

                <div className="flex flex-row gap-2">
                  <FiShare className="text-100  text-red-600"/>
                  <h1 className="text-[14px]">+23.3k</h1>
                </div>

              </div>
            </div>
            <div className="h-20 w-full flex gap-2 items-center p-3">
                <div className="flex gap-0.1">
                    <div className="h-8 w-8 rounded-full bg-red-500 border-2 border-red-100 "></div>
                    <div className="h-8 w-8 rounded-full bg-red-500 -left-2 border-2 border-red-100 relative"></div>
                </div>
                <p className="text-[15px] font-semibold"> 
                  Moroccan interview
                </p>
            </div>
          </div>
          </Link>
        </SwiperSlide>

        <SwiperSlide>
       <Link href="https://youtu.be/9aR3DOSpj78?si=6y9b-ObYu136RMgg">
          <div className="bg-white sm:w-80 w-full h-100 flex items-center flex-col rounded-2xl shadow-xl mb-20 overflow-hidden p-5 hover:scale-95 duration-300 cursor-pointer">
            <div className="relative h-50 w-full bg-red-500 rounded-2xl">
             <Image src={Image3} alt="" className=" flex h-full -w-full object-cover rounded-2xl" />
              <span className="absolute top-40 left-3 bg-red-600 text-white text-sm px-3 py-1 rounded-full">
                New
              </span>
            </div>
            <div className="p-1 flex h-27 justify-start items-center flex-col border-b-1 border-gray-900">
              <h3 className="text-1xl font-semibold mb-2">
                Moroccan Culinary Delights Masterclass
              </h3>
              <div className="h-10 w-full flex gap-4">
                <div className="flex flex-row gap-2">
                  <GiToolbox className="text-100  text-red-600"/>
                  <h1 className="text-[14px]">32 lessons</h1>
                </div>

                <div className="flex flex-row gap-2">
                  <MdTimer className="text-100 text-red-600"/>
                  <h1 className="text-[14px]">12 Hours</h1>
                </div>

                <div className="flex flex-row gap-2">
                  <FiShare className="text-100  text-red-600"/>
                  <h1 className="text-[14px]">+23.3k</h1>
                </div>

              </div>
            </div>
            <div className="h-20 w-full flex gap-2 items-center p-3">
                <div className="flex gap-0.1">
                    <div className="h-8 w-8 rounded-full bg-red-500 border-2 border-red-100 "></div>
                    <div className="h-8 w-8 rounded-full bg-red-500 -left-2 border-2 border-red-100 relative"></div>
                </div>
                <p className="text-[15px] font-semibold"> 
                  Moroccan interview
                </p>
            </div>
          </div>
          </Link>
        </SwiperSlide>

        <SwiperSlide>
       <Link href="https://youtu.be/RaLzxZryEoA?si=1Y21gHo7fGTAty-T">
          <div className="bg-white sm:w-80 w-full  h-100 flex items-center flex-col rounded-2xl shadow-xl mb-20 overflow-hidden p-5 hover:scale-95 duration-300 cursor-pointer">
            <div className="relative h-50 w-full bg-red-500 rounded-2xl">
             <Image src={Image2} alt="" className=" flex h-full -w-full object-cover rounded-2xl" />
              <span className="absolute top-40 left-3 bg-red-600 text-white text-sm px-3 py-1 rounded-full">
                New
              </span>
            </div>
            <div className="p-1 flex h-27 justify-start items-center flex-col border-b-1 border-gray-900">
              <h3 className="text-1xl font-semibold mb-2">
                Moroccan Culinary Delights Masterclass
              </h3>
              <div className="h-10 w-full flex gap-4">
                <div className="flex flex-row gap-2">
                  <GiToolbox className="text-100  text-red-600"/>
                  <h1 className="text-[14px]">32 lessons</h1>
                </div>

                <div className="flex flex-row gap-2">
                  <MdTimer className="text-100 text-red-600"/>
                  <h1 className="text-[14px]">12 Hours</h1>
                </div>

                <div className="flex flex-row gap-2">
                  <FiShare className="text-100  text-red-600"/>
                  <h1 className="text-[14px]">+23.3k</h1>
                </div>

              </div>
            </div>
            <div className="h-20 w-full flex gap-2 items-center p-3">
                <div className="flex gap-0.1">
                    <div className="h-8 w-8 rounded-full bg-red-500 border-2 border-red-100 "></div>
                    <div className="h-8 w-8 rounded-full bg-red-500 -left-2 border-2 border-red-100 relative"></div>
                </div>
                <p className="text-[15px] font-semibold"> 
                  Moroccan interview
                </p>
            </div>
          </div>
          </Link>
        </SwiperSlide>

        <SwiperSlide>
       <Link href="https://youtu.be/Idi8beij1SA?si=mzJUX57Gu_FPMHok">
          <div className="bg-white sm:w-80 w-full h-100 flex items-center flex-col rounded-2xl shadow-xl mb-20 overflow-hidden p-5 hover:scale-95 duration-300 cursor-pointer">
            <div className="relative h-50 w-full bg-red-500 rounded-2xl">
             <Image src={Image1} alt="" className=" flex h-full -w-full object-cover rounded-2xl" />
              <span className="absolute top-40 left-3 bg-red-600 text-white text-sm px-3 py-1 rounded-full">
                New
              </span>
            </div>
            <div className="p-1 flex h-27 justify-start items-center flex-col border-b-1 border-gray-900">
              <h3 className="text-1xl font-semibold mb-2">
                Moroccan Culinary Delights Masterclass
              </h3>
              <div className="h-10 w-full flex gap-4">
                <div className="flex flex-row gap-2">
                  <GiToolbox className="text-100  text-red-600"/>
                  <h1 className="text-[14px]">32 lessons</h1>
                </div>

                <div className="flex flex-row gap-2">
                  <MdTimer className="text-100 text-red-600"/>
                  <h1 className="text-[14px]">12 Hours</h1>
                </div>

                <div className="flex flex-row gap-2">
                  <FiShare className="text-100  text-red-600"/>
                  <h1 className="text-[14px]">+23.3k</h1>
                </div>

              </div>
            </div>
            <div className="h-20 w-full flex gap-2 items-center p-3">
                <div className="flex gap-0.1">
                    <div className="h-8 w-8 rounded-full bg-red-500 border-2 border-red-100 "></div>
                    <div className="h-8 w-8 rounded-full bg-red-500 -left-2 border-2 border-red-100 relative"></div>
                </div>
                <p className="text-[15px] font-semibold"> 
                  Moroccan interview
                </p>
            </div>
          </div>
          </Link>
        </SwiperSlide>

      </Swiper>
    </div>
    </div>
    
  )
}

export default CourseSlider
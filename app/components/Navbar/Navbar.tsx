'use client'
import {useState} from 'react'
import { AiOutlineMenu, AiOutlineClose } from 'react-icons/ai'
import Link from "next/link";



const Navbar = () => {
  const [showModal, setShowModal] = useState(false);
  const openModal = () => {
    setShowModal(true);
  };
  const closeModal = () => {
    setShowModal(false);
  };
  return (
    <div>
        <nav className='h-20 w-full hidden sm:flex md:flex  flex-cols p-10 justify-between items-center'>
            <div>
            <Link href="/"> <h1 className='text-red-600 font-bold text-3xl'>Koozina.</h1></Link>
            </div>
            <ul className='flex gap-10 justify-center items-center z-10 inset-0 relative'>
                <Link href="#course"><li className='font-bold text-base cursor-pointer focus:text-red-500'>Course</li></Link>
                <Link href="/contact"><li className='font-bold text-base cursor-pointer focus:text-red-500 '>Contact us</li></Link>
                <li className='font-bold text-base cursor-pointer focus:text-red-500 '>Blog</li>
             <Link href="/login"><li className='font-bold text-base cu rsor-pointer focus:text-red-500 '>Login</li></Link>
                <button className='h-11 w-30 bg-red-500 rounded-xl'>
                  <h1 className='text-white text-base font-bold'>Get Started</h1>
                </button>
            </ul>

        </nav>
        {/* Responsive Navbar */}
        <nav className='sm:hidden flex h-17 w-full  justify-between items-center p-10 fixed z-10 backdrop-blur-md bg-white/50'>
        <div>
        <Link href="/"> <h1 className='text-red-600 font-bold text-2xl'>Koozina.</h1></Link>
        </div>

            <div className='flex gap-10 justify-center items-center'>
                <button className='h-10 w-25 bg-red-500 rounded-md'>
                  <h1 className='text-white text-[15px] font-bold'>Get Started</h1>
                </button>
                {!showModal ? <AiOutlineMenu onClick={openModal} className='text-2xl'/>: <AiOutlineClose className='text-2xl' onClick={closeModal}/>}</div>
        </nav>

        {showModal && (
        <div className='h-45 top-20 w-full bg-pink-20/50 z-10 backdrop-blur-2xl fixed shadow-md flex justify-center items-center' data-aos="slide-down">
        <ul className='flex flex-col gap-5 justify-center items-center p-10 w-full'>
                <Link href="#course" className='w-full'> <li className='font-bold border-b-1 h-auto flex justify-center items-center w-full border-red-400 text-base'>Course</li> </Link>
                <Link href="/contact" className='w-full'><li className='font-bold border-b-1 h-auto flex justify-center items-center w-full border-red-400 text-base'>Contact us</li></Link>
                <li className='font-bold border-b-1 h-auto flex justify-center items-center w-full border-red-400 text-base focus:text-red-500'>Blog</li>
                <li className='font-bold h-auto flex justify-center items-center w-full text-base '>Login</li>
            </ul>
        </div>
        )}
    </div>
  )
}

export default Navbar
"use client";
import { useState } from "react";
import { MdLocationOn } from "react-icons/md";
import { IoIosMail } from "react-icons/io";
import { FaPhoneAlt } from "react-icons/fa";
import { IoLogoWhatsapp } from "react-icons/io";
import { FaTiktok } from "react-icons/fa";
import { AiFillInstagram } from "react-icons/ai";



export default function ContactPage() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState({ loading: false, ok: null, error: "" });

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus({ loading: true, ok: null, error: "" });

    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
      setStatus({ loading: false, ok: false, error: "Please fill all fields." });
      return;
    }

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      const data = await res.json();
      if (res.ok) {
        setStatus({ loading: false, ok: true, error: "" });
        setForm({ name: "", email: "", message: "" });
      } else {
        setStatus({
          loading: false,
          ok: false,
          error: data?.error || "Something went wrong.",
        });
      }
    } catch (err) {
      setStatus({
        loading: false,
        ok: false,
        error: err.message || "Network error",
      });
    }
  };

  return (
    <div className="sm:h-145 h-300 pt-37 sm:pt-0  w-full flex flex-col sm:flex-row sm:gap-10 items-center justify-center bg-pink-100 p-6">

      
      <div className="sm:h-full sm:w-[50%] h-[40%] w-full flex justify-center items-center p-3 flex-col mb-14">
      <div className="mb-5 text-center ">
          <h1 className="sm:text-6xl text-4xl font-bold text-md sm:font-semibold text-gray-800 text-start">
            Bringing your ideas to life.
          </h1>
          <p className="text-gray-500 text-md mt-5 text-start">
          We are committed to processing the informationnin order to contact you and talk about your projec </p>
        </div> 
        <div className="h-80 w-full bg-white/20 flex relative p-1">
           <div className="h-full w-full flex flex-col gap-4 px-2 py-4">

            <div className="flex h-auto w-full items-center gap-6">
            <div className="h-13 w-13 rounded-full bg-red-500 flex justify-center items-center">
            <MdLocationOn  className="text-white text-2xl"/>
            </div>
           <div className="flex flex-col">
           <h1 className="font-bold">LOCATION</h1>
           <p>plateau State; Rantya </p>
           </div>
            </div>

            <div className="flex h-auto w-full items-center gap-6">
            <div className="h-13 w-13 rounded-full bg-red-500 flex justify-center items-center">
              <IoIosMail className="text-white text-2xl"/>
            </div>
           <div className="flex flex-col">
           <h1 className="font-bold">EMAIL ADDRESS</h1>
           <p className="text-1xl">jesseenwerem75@gmail.com</p>
           </div>
            </div>

            <div className="flex h-auto w-full items-center gap-6">
            <div className="h-13 w-13 rounded-full bg-red-500 flex justify-center items-center">
              <FaPhoneAlt className="text-white text-2xl"/>
            </div>
           <div className="flex flex-col">
           <h1 className="font-bold">PHONE NO.</h1>
           <p>090394663189</p>
           </div>
            </div>

<div>
  <h1 className="font-bold">Follow Us:</h1>
  <div className="flex gap-3">
  <div className="h-9 w-9 rounded-full bg-red-500 flex justify-center items-center cursor-pointer">
    <IoLogoWhatsapp className="text-white text-1xl"/>
  </div>
  <div className="h-9 w-9 rounded-full bg-red-500 flex justify-center items-center cursor-pointer">
    <FaTiktok className="text-white text-1xl"/>
  </div>
  <div className="h-9 w-9 rounded-full bg-red-500 flex justify-center items-center cursor-pointer">
    <AiFillInstagram className="text-white text-1xl"/>
  </div>
  </div>
</div>
           </div>
        </div>
      </div>
          
          <div className="sm:h-full sm:w-[50%] h-[50%] w-full flex justify-center items-center  p-3 sm:p-20 mb-10 sm:mt-0">
          <div className="w-full bg-gradient-to-b from-white to-purple-50 shadow-lg rounded-xl p-6  bg-white">
          <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Name
            </label>
            <input
              name="name"
              value={form.name}
              onChange={handleChange}
              placeholder="Your Name"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-400 focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Email
            </label>
            <input
              name="email"
              type="email"
              value={form.email}
              onChange={handleChange}
              placeholder="you@example.com"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-400 focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Message
            </label>
            <textarea
              name="message"
              value={form.message}
              onChange={handleChange}
              placeholder="Your Message"
              rows={5}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-400 focus:outline-none resize-y"
            />
          </div>

          <div className="flex justify-end">
            <button
              type="submit"
              disabled={status.loading}
              className="px-5 py-2 bg-red-500 text-white font-medium rounded-lg hover:bg-red-600 transition disabled:opacity-50 cursor-pointer"
            >
              {status.loading ? "Sending..." : "Send"}
            </button>
          </div>

          {status.ok && (
            <p className="text-green-600 text-sm mt-3">
              Message sent — thanks!
            </p>
          )}
          {status.ok === false && (
            <p className="text-red-600 text-sm mt-3">{status.error}</p>
          )}
        </form>
      </div> 

          
          </div>
     

       
    </div>
  );
}

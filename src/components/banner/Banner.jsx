import React from 'react'
import { FaSquareFacebook } from "react-icons/fa6";
import { FaSquareGithub } from "react-icons/fa6";
import { FaLinkedin } from "react-icons/fa";
import { FaWhatsappSquare } from "react-icons/fa";
import { FaTelegram } from "react-icons/fa6";
import { TypeAnimation } from "react-type-animation";
import { motion } from "framer-motion";

const Banner = () => {
  return (
    <section className='bg-slate-200 py-[70px] lg:py-[100px] px-2'>
      <div className='max-w-[1320px] mx-auto'>

        <div className="text-center max-w-3xl mx-auto">
          <motion.h2
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-[20px] lg:text-[26px] text-gray-600 mb-3 tracking-wide"
          >
            WELCOME TO MY PORTFOLIO
          </motion.h2>

          <TypeAnimation
            sequence={[
              "HEY, I'M MOSTOFA ZAMAN",
              1500,
              "I'M A FRONTEND-FOCUSED WEB DEVELOPER",
              1500,
            ]}
            wrapper="h1"
            speed={30}
            className="text-[#318c77] text-[35px] lg:text-[50px] font-bold leading-tight"
            repeat={Infinity}
            cursor={true}
          />

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.8 }}
            className="text-gray-600 mt-4 text-[16px] lg:text-[18px]"
          >
           I am a Frontend-focused Web Developer, building responsive and user-friendly websites and web applications that improve user experience and contribute to the overall success of the product.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.8 }}
            className="mt-8 flex justify-center gap-4"
          >
            <button className="px-12 py-5 border border-[#318c77] text-[#318c77] rounded-xl font-medium hover:bg-[#318c77] hover:text-white transition-all shadow-md">
              Hire Me
            </button>
            <button className="px-12 py-5 border border-[#318c77] text-[#318c77] rounded-xl font-medium hover:bg-[#318c77] hover:text-white transition-all shadow-md">
              Download CV
            </button>
          </motion.div>
        </div>

        {/* Social Icons */}
        <div className='text-[30px] sm:hidden md:hidden hidden text-[#1E7EA7] top-70 left-2 absolute lg:flex flex-col gap-4'>
          <a className='hover:text-[#005e5e] duration-200' target="_blank" href="https://www.linkedin.com/in/mostofa-zaman-72119b39b/">
            <FaLinkedin />
          </a>

          <a className='hover:text-[#005e5e] duration-200' target="_blank" href="https://github.com/Mostofa-Zaman">
            <FaSquareGithub />
          </a>

          <a className='hover:text-[#005e5e] duration-200' target="_blank" href="https://www.facebook.com/mostofa.zaman.7739">
            <FaSquareFacebook />
          </a>

          <a className='hover:text-[#005e5e] duration-200'>
            <FaWhatsappSquare />
          </a>

          <a className='hover:text-[#005e5e] duration-200' href="#">
            <FaTelegram />
          </a>
        </div>

      </div>
    </section>
  )
}

export default Banner;

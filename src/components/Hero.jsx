import React from 'react'
import{motion} from "framer-motion"
const Hero = () => {
  return (
    <section className="flex flex-col items-center text-center py-28">
      <motion.h1
        initial={{ opacity: 0, y: -40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        className="text-6xl font-extrabold gradient-text"
      >
        Creative Web Developer
      </motion.h1>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.6 }}
        className="text-xl mt-5 text-gray-300 max-w-xl"
      >
        I build beautiful, functional, and engaging digital experiences using
        React & Tailwind CSS.
      </motion.p>

      <motion.a
        href="#projects"
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ delay: 1 }}
        className="mt-10 px-8 py-4 bg-gradient-to-r from-purple-500 to-blue-500 rounded-xl shadow-lg hover:opacity-90 transition"
      >
        View Projects
      </motion.a>
    </section>
  )
}

export default Hero
import { motion } from "framer-motion";

const Hero = () => {
  return (
    <section id="home" className="h-screen flex items-center justify-center px-6 bg-black text-white">
      
      <div className="text-center">
        
        <h1
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="text-5xl md:text-7xl font-bold"
        >
          Hi, I'm <span className="text-blue-500">Zaruq</span>
        </h1>

        <p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="mt-6 text-xl text-gray-300"
        >
          Computer Engineering Student | Backend Developer | IT Support
        </p>

        <a href="#projects">
  <button className="mt-8 px-6 py-3 bg-blue-500 rounded-xl hover:bg-blue-600 transition">
    View Projects
  </button>
</a>

       

      </div>

    </section>
  );
};

export default Hero;
import { motion } from "framer-motion";
import { Download, ChevronDown } from "lucide-react";
import { Link } from "react-scroll";
import { personalInfo } from "../data";
import { MagneticText } from "./ui/morphing-cursor";

const Hero = () => {
   return (
      <section id="home" className="relative h-screen flex items-center justify-center overflow-hidden bg-dark-bg">
         {/* Background Elements */}
         <div className="absolute inset-0 z-0">
            <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-neon-green/5 rounded-full blur-[100px] animate-pulse-fast"></div>
            <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-neon-blue/5 rounded-full blur-[100px] animate-pulse-fast delay-700"></div>
            {/* Grid Overlay */}
            <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20"></div>
            <div className="absolute inset-0 bg-[linear-gradient(rgba(57,255,20,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(57,255,20,0.03)_1px,transparent_1px)] bg-[size:50px_50px]"></div>
         </div>

         <div className="relative z-10 text-center px-4">
            <motion.div
               initial={{ opacity: 0, scale: 0.5 }}
               animate={{ opacity: 1, scale: 1 }}
               transition={{ duration: 0.5 }}
               className="mb-4 inline-block px-4 py-1.5 border border-neon-green/50 rounded-full bg-neon-green/10"
            >
               <span className="text-neon-green font-rajdhani font-semibold tracking-wide">AVAILABLE FOR HIRE</span>
            </motion.div>

            <motion.h1
               initial={{ opacity: 0, y: 20 }}
               animate={{ opacity: 1, y: 0 }}
               transition={{ delay: 0.2, duration: 0.8 }}
               className="text-5xl md:text-8xl font-black font-orbitron mb-6 drop-shadow-lg"
            >
               <MagneticText text={personalInfo.name.toUpperCase()} hoverText="" />
            </motion.h1>

            <motion.div
               initial={{ opacity: 0, x: -20 }}
               animate={{ opacity: 1, x: 0 }}
               transition={{ delay: 0.4, duration: 0.8 }}
               className="text-xl md:text-3xl font-rajdhani font-bold text-neon-green mb-8 flex items-center justify-center gap-2"
            >
               <span className="text-white">&lt;</span>
               <MagneticText
                  className="text-neon-green"
                  text={personalInfo.title}
                  hoverText=""
               />
               <span className="text-white">/&gt;</span>
            </motion.div>

            <motion.p
               initial={{ opacity: 0 }}
               animate={{ opacity: 1 }}
               transition={{ delay: 0.6, duration: 0.8 }}
               className="max-w-2xl mx-auto text-gray-400 text-lg md:text-xl font-rajdhani mb-10 leading-relaxed"
            >
               Specializing in building exceptional digital experiences with <span className="text-neon-blue">React</span>, <span className="text-neon-purple">Tailwind</span>, and modern web technologies.
            </motion.p>

            <motion.div
               initial={{ opacity: 0, y: 20 }}
               animate={{ opacity: 1, y: 0 }}
               transition={{ delay: 0.8 }}
               className="flex flex-col sm:flex-row gap-4 justify-center"
            >
               <a
                  href="https://res.cloudinary.com/dnrxv7vi7/image/upload/v1765780967/VIJAY-BABRE_2025CV_oodeyq.pdf " // Placeholder, user can replace
                  download
                  className="px-8 py-3 bg-neon-green text-black font-bold font-orbitron rounded hover:bg-neon-green/90 transition-all flex items-center justify-center gap-2 shadow-neon-green hover:scale-105 transform duration-200"
               >
                  <Download size={20} />
                  DOWNLOAD CV
               </a>
               <Link
                  to="contact"
                  smooth={true}
                  duration={500}
                  className="px-8 py-3 bg-transparent border border-neon-blue text-neon-blue font-bold font-orbitron rounded hover:bg-neon-blue/10 transition-all flex items-center justify-center cursor-pointer hover:shadow-neon-blue hover:scale-105 transform duration-200"
               >
                  CONTACT ME
               </Link>
            </motion.div>
         </div>

         <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.5, duration: 1 }}
            className="absolute bottom-10 left-1/2 transform -translate-x-1/2 animate-bounce cursor-pointer"
         >
            <Link to="skills" smooth={true} duration={500}>
               <ChevronDown className="w-10 h-10 text-neon-green/50 hover:text-neon-green transition-colors" />
            </Link>
         </motion.div>
      </section>
   );
};

export default Hero;

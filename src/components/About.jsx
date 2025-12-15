 import { motion } from "framer-motion";
import { li } from "framer-motion/client";
import { User, Code, Rocket } from "lucide-react";

const About = () => {
   return (
      <section id="about" className="py-24 bg-dark-secondary relative overflow-hidden">
         {/* Glow background */}
         <div className="absolute -top-20 -left-20 w-96 h-96 bg-neon-green/10 blur-[120px] rounded-full"></div>
         <div className="absolute bottom-0 right-0 w-80 h-80 bg-neon-blue/10 blur-[100px] rounded-full"></div>

         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            {/* Section Heading */}
            <motion.div
               initial={{ opacity: 0, y: 20 }}
               whileInView={{ opacity: 1, y: 0 }}
               viewport={{ once: true }}
               className="text-center mb-16"
            >
               <h2 className="text-4xl md:text-5xl font-orbitron font-bold text-white mb-4">
                  <span className="text-neon-green">02.</span> ABOUT <span className="text-neon-blue">ME</span>
               </h2>
               <div className="h-1 w-24 bg-neon-green mx-auto rounded-full"></div>
            </motion.div>

            {/* Content */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
               {/* Left Text */}
               <motion.div
                  initial={{ opacity: 0, x: -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
               >
                  <h3 className="text-2xl font-orbitron text-white mb-4">
                     Hello 👋 I’m <span className="text-neon-green">Vijay Babre</span>
                  </h3>

                  <p className="text-gray-300 font-rajdhani leading-relaxed mb-4">
                     I’m a passionate Frontend Developer with a strong interest in building
                     modern, responsive, and user-friendly web applications.
                     I enjoy transforming ideas into real-world digital experiences.
                  </p>

                  <p className="text-gray-400 font-rajdhani leading-relaxed">
                     I work mainly with <span className="text-neon-blue">React</span>,
                     <span className="text-neon-blue"> JavaScript</span>, and modern UI libraries.
                     I’m constantly learning new technologies and improving my skills.
                  </p>
               </motion.div>

               {/* Right Stats Cards */}
               <motion.div
                  initial={{ opacity: 0, x: 30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  className="grid grid-cols-1 sm:grid-cols-3 gap-6"
               >
                  {[
                     { icon: User, title: "Fresher", desc: "IT Graduate" },
                     { icon: Code, title: "10+ Projects", desc: "Hands-on Practice" },
                     { icon: Rocket, title: "Fast Learner", desc: "Always Improving" },
                  ].map((item, index) => (
                     <div
                        key={index}
                        className="bg-dark-card border border-gray-800 rounded-xl p-6 text-center hover:border-neon-green/40 transition-all hover:-translate-y-2"
                     >
                        <item.icon className="mx-auto mb-4 text-neon-green" size={32} />
                        <h4 className="text-white font-orbitron font-bold mb-1">
                           {item.title}
                        </h4>
                        <p className="text-gray-400 font-rajdhani text-sm">
                           {item.desc}
                        </p>
                     </div>
                  ))}
               </motion.div>
            </div>
         </div>
      </section>
   );
};

export default About;

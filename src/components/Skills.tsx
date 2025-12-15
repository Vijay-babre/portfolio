import { motion } from "framer-motion";
import { skills } from "../data";

const Skills = () => {
   return (
      <section id="skills" className="py-24 bg-dark-bg relative overflow-hidden">
         {/* Dynamic Background Grid */}
         <div className="absolute inset-0 bg-[linear-gradient(rgba(0,255,0,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(0,255,0,0.02)_1px,transparent_1px)] bg-[size:40px_40px] opacity-20"></div>

         {/* Decorative Orbs */}
         <div className="absolute top-20 right-0 w-96 h-96 bg-neon-purple/10 blur-[120px] rounded-full"></div>
         <div className="absolute bottom-0 -left-20 w-80 h-80 bg-neon-green/10 blur-[100px] rounded-full"></div>

         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

            {/* Section Header */}
            <motion.div
               initial={{ opacity: 0, scale: 0.9 }}
               whileInView={{ opacity: 1, scale: 1 }}
               viewport={{ once: true }}
               transition={{ duration: 0.6 }}
               className="text-center mb-20 relative"
            >
               <div className="inline-block relative group">
                  <h2 className="text-5xl md:text-6xl font-bold font-orbitron text-white mb-2 relative z-10">
                     <span className="text-transparent bg-clip-text bg-gradient-to-r from-neon-green to-neon-blue">
                        SYSTEM
                     </span>{" "}
                     CAPABILITIES
                  </h2>
                  {/* Glitch Shadow Effect */}
                  <h2 className="text-5xl md:text-6xl font-bold font-orbitron text-neon-purple/30 absolute top-1 left-1 -z-10 blur-[1px] group-hover:translate-x-1 group-hover:translate-y-1 transition-transform">
                     SYSTEM CAPABILITIES
                  </h2>
               </div>

               <div className="mt-4 flex justify-center items-center gap-2">
                  <span className="h-[1px] w-12 bg-neon-green/50"></span>
                  <span className="text-neon-blue font-mono text-sm tracking-[0.2em]">OPERATIONAL ARSENAL</span>
                  <span className="h-[1px] w-12 bg-neon-green/50"></span>
               </div>
            </motion.div>

            {/* Skills Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
               {skills.map((skill, index) => (
                  <motion.div
                     key={skill.name}
                     initial={{ opacity: 0, y: 30 }}
                     whileInView={{ opacity: 1, y: 0 }}
                     viewport={{ once: true }}
                     transition={{ duration: 0.5, delay: index * 0.05 }}
                     whileHover={{ y: -5 }}
                     className="group relative"
                  >
                     {/* Card Container */}
                     <div className="h-full bg-dark-card/40 backdrop-blur-md rounded-xl p-6 border border-white/5 overflow-hidden relative transition-all duration-300 group-hover:border-neon-green/30 group-hover:shadow-[0_0_20px_rgba(0,255,0,0.1)]">

                        {/* Hover Reveal Background */}
                        <div className="absolute inset-0 bg-gradient-to-br from-neon-green/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

                        {/* Top Corner Accent */}
                        <div className="absolute top-0 right-0 p-3 opacity-50 group-hover:opacity-100 transition-opacity">
                           <div className="flex gap-1">
                              <span className="w-1 h-1 bg-neon-green rounded-full"></span>
                              <span className="w-1 h-1 bg-neon-green rounded-full"></span>
                           </div>
                        </div>

                        {/* Content */}
                        <div className="relative z-10">
                           <div className="flex justify-between items-start mb-4">
                              <h3 className="text-xl font-rajdhani font-bold text-gray-200 group-hover:text-neon-green transition-colors">
                                 {skill.name}
                              </h3>
                              <span className="font-mono text-xs text-neon-blue bg-neon-blue/10 px-2 py-0.5 rounded border border-neon-blue/20">
                                 v{(skill.name.length % 9) + 1}.0
                              </span>
                           </div>

                           {/* Techy Progress Bar (Segmented) */}
                           <div className="space-y-2">
                              <div className="flex justify-between text-xs font-mono text-gray-400">
                                 <span>PROFICIENCY</span>
                                 <span className="text-neon-green">{skill.level}%</span>
                              </div>

                              <div className="h-2 flex gap-1">
                                 {[...Array(10)].map((_, i) => (
                                    <motion.div
                                       key={i}
                                       initial={{ opacity: 0.1 }}
                                       whileInView={{ opacity: 1 }} // base visibility
                                       viewport={{ once: true }}
                                       transition={{ delay: 0.5 + (i * 0.05) }}
                                       className={`h-full flex-1 rounded-sm ${(i + 1) * 10 <= skill.level
                                          ? "bg-gradient-to-t from-neon-green to-teal-400 shadow-[0_0_5px_rgba(0,255,0,0.4)]"
                                          : "bg-gray-700/30"
                                          }`}
                                    ></motion.div>
                                 ))}
                              </div>
                           </div>
                        </div>

                        {/* Bottom Decoration */}
                        <div className="absolute bottom-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-neon-green/20 to-transparent scale-x-0 group-hover:scale-x-100 transition-transform duration-500"></div>
                     </div>
                  </motion.div>
               ))}
            </div>
         </div>
      </section>
   );
};

export default Skills;

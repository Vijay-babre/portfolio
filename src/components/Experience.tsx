import { motion } from "framer-motion";
import { experience, education } from "../data";
import { Briefcase, GraduationCap, MapPin, Calendar } from "lucide-react";

const Experience = () => {
   return (
      <section id="experience" className="py-20 bg-dark-bg relative">
         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
               initial={{ opacity: 0, y: 20 }}
               whileInView={{ opacity: 1, y: 0 }}
               viewport={{ once: true }}
               className="text-center mb-16"
            >
               <h2 className="text-4xl md:text-5xl font-bold font-orbitron text-white mb-4">
                  <span className="text-neon-green">03.</span> EXPERIENCE & <span className="text-neon-blue">EDUCATION</span>
               </h2>
               <div className="h-1 w-24 bg-neon-blue mx-auto rounded-full"></div>
            </motion.div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
               {/* Experience Column */}
               <div>
                  <h3 className="text-2xl font-orbitron font-bold text-white mb-8 flex items-center gap-3">
                     <Briefcase className="text-neon-green" /> Work History
                  </h3>
                  <div className="space-y-8 border-l-2 border-gray-800 ml-4 pl-8 relative">
                     {experience.map((exp, index) => (
                        <motion.div
                           key={index}
                           initial={{ opacity: 0, x: -20 }}
                           whileInView={{ opacity: 1, x: 0 }}
                           viewport={{ once: true }}
                           transition={{ delay: index * 0.2 }}
                           className="relative"
                        >
                           <span className="absolute -left-[41px] top-0 w-5 h-5 rounded-full bg-neon-green border-4 border-dark-bg z-10"></span>

                           <div className="bg-dark-card p-6 rounded-lg border border-gray-800 hover:border-neon-green/30 transition-all hover:shadow-neon-green/10">
                              <h4 className="text-xl font-bold font-rajdhani text-white">{exp.role}</h4>
                              <h5 className="text-lg font-semibold text-neon-green mb-2">{exp.company}</h5>
                              <div className="flex flex-wrap gap-4 text-sm text-gray-400 mb-4 font-mono">
                                 <span className="flex items-center gap-1"><Calendar size={14} /> {exp.period}</span>
                                 <span className="flex items-center gap-1"><MapPin size={14} /> {exp.location}</span>
                              </div>
                              <p className="text-gray-300 font-rajdhani leading-relaxed text-sm">
                                 {exp.description}
                              </p>
                           </div>
                        </motion.div>
                     ))}
                  </div>
               </div>

               {/* Education Column */}
               <div>
                  <h3 className="text-2xl font-orbitron font-bold text-white mb-8 flex items-center gap-3">
                     <GraduationCap className="text-neon-blue" /> Education
                  </h3>
                  <div className="space-y-8 border-l-2 border-gray-800 ml-4 pl-8 relative">
                     {education.map((edu, index) => (
                        <motion.div
                           key={index}
                           initial={{ opacity: 0, x: 20 }}
                           whileInView={{ opacity: 1, x: 0 }}
                           viewport={{ once: true }}
                           transition={{ delay: index * 0.2 }}
                           className="relative"
                        >
                           <span className="absolute -left-[41px] top-0 w-5 h-5 rounded-full bg-neon-blue border-4 border-dark-bg z-10"></span>

                           <div className="bg-dark-card p-6 rounded-lg border border-gray-800 hover:border-neon-blue/30 transition-all hover:shadow-neon-blue/10">
                              <h4 className="text-xl font-bold font-rajdhani text-white">{edu.degree}</h4>
                              <h5 className="text-lg font-semibold text-neon-blue mb-2">{edu.institution}</h5>
                              <div className="flex flex-wrap justify-between items-center gap-4 text-sm text-gray-400 font-mono">
                                 <span className="flex items-center gap-1"><Calendar size={14} /> {edu.period}</span>
                                 <span className="text-neon-purple font-bold border border-neon-purple/50 px-2 py-0.5 rounded">{edu.score}</span>
                              </div>
                           </div>
                        </motion.div>
                     ))}
                  </div>
               </div>
            </div>
         </div>
      </section>
   );
};

export default Experience;

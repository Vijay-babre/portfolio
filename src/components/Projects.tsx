import { motion } from "framer-motion";
import { projects } from "../data";
import { ExternalLink, Github, Layers } from "lucide-react";

const Projects = () => {
   return (
      <section id="projects" className="py-20 bg-dark-secondary relative">
         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
               initial={{ opacity: 0, y: 20 }}
               whileInView={{ opacity: 1, y: 0 }}
               viewport={{ once: true }}
               className="text-center mb-16"
            >
               <h2 className="text-4xl md:text-5xl font-bold font-orbitron text-white mb-4">
                  <span className="text-neon-green">04.</span> FEATURED <span className="text-transparent bg-clip-text bg-gradient-to-r from-neon-purple to-pink-500">PROJECTS</span>
               </h2>
               <div className="h-1 w-24 bg-neon-purple mx-auto rounded-full"></div>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
               {projects.map((project, index) => (
                  <motion.div
                     key={index}
                     initial={{ opacity: 0, y: 30 }}
                     whileInView={{ opacity: 1, y: 0 }}
                     viewport={{ once: true }}
                     transition={{ delay: index * 0.2 }}
                     whileHover={{ y: -10 }}
                     className="bg-dark-card rounded-xl overflow-hidden border border-gray-800 hover:border-neon-purple/50 shadow-lg hover:shadow-neon-purple/20 transition-all duration-300 flex flex-col h-full"
                  >
                     <div className="p-1 h-1 bg-gradient-to-r from-neon-green via-neon-blue to-neon-purple"></div>
                     <div className="p-8 flex-1 flex flex-col">
                        <div className="flex justify-between items-start mb-6">
                           <div className="p-3 bg-gray-800 rounded-lg">
                              <Layers className="text-white w-8 h-8" />
                           </div>
                           <div className="flex gap-4">
                              {/* Assuming user might add separate github links later, for now using social generic if available or placeholders */}
                              <a href="#" className="text-gray-400 hover:text-white transition-colors"><Github size={20} /></a>
                              {project.link && (
                                 <a href={project.link} target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-neon-green transition-colors">
                                    <ExternalLink size={20} />
                                 </a>
                              )}
                           </div>
                        </div>

                        <h3 className="text-2xl font-extrabold font-orbitron text-white mb-2">{project.title}</h3>
                        <p className="text-neon-purple font-mono text-xs mb-4 uppercase tracking-widest">{project.period}</p>

                        <ul className="space-y-2 mb-6 flex-1">
                           {project.points.map((point, i) => (
                              <li key={i} className="text-gray-300 text-sm font-rajdhani flex items-start gap-2">
                                 <span className="text-neon-green mt-1">▹</span>
                                 {point}
                              </li>
                           ))}
                        </ul>

                        <div className="flex flex-wrap gap-2 mt-auto">
                           {project.tech.map((t) => (
                              <span key={t} className="px-3 py-1 bg-dark-bg border border-gray-700 rounded-full text-xs font-mono text-neon-blue hover:text-white hover:border-neon-blue transition-colors cursor-default">
                                 {t}
                              </span>
                           ))}
                        </div>
                     </div>
                  </motion.div>
               ))}
            </div>
         </div>
      </section>
   );
};

export default Projects;

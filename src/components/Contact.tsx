import { motion } from "framer-motion";
import { personalInfo } from "../data";
import { Send } from "lucide-react";

const Contact = () => {
   return (
      <section id="contact" className="py-20 bg-dark-bg relative overflow-hidden">
         {/* Background elements */}
         <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-neon-green/5 rounded-full blur-[120px] pointer-events-none"></div>

         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <motion.div
               initial={{ opacity: 0, scale: 0.9 }}
               whileInView={{ opacity: 1, scale: 1 }}
               viewport={{ once: true }}
               className="bg-dark-card border border-gray-800 rounded-2xl p-8 md:p-16 shadow-2xl overflow-hidden relative"
            >
               <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                  <div>
                     <h2 className="text-4xl md:text-5xl font-bold font-orbitron text-white mb-6">
                        LET'S <span className="text-neon-green">CONNECT</span>
                     </h2>
                     <p className="text-gray-400 font-rajdhani text-lg mb-8 leading-relaxed">
                        I'm currently looking for new opportunities. Whether you have a question or just want to say hi, I'll try my best to get back to you!
                     </p>

                     <div className="space-y-6">
                        {personalInfo.contact.map((item, index) => (
                           <div key={index} className="flex items-center gap-4 group">
                              <div className="w-12 h-12 rounded-full bg-dark-bg border border-gray-700 flex items-center justify-center group-hover:border-neon-green/50 transition-colors">
                                 <item.icon className="text-neon-blue group-hover:text-neon-green transition-colors" size={24} />
                              </div>
                              <div>
                                 <p className="text-gray-500 text-xs font-mono uppercase tracking-widest mb-1">{item.icon.name}</p> {/* Just using icon name as label placeholder if accessible via name, otherwise just generic */}
                                 <a href={item.href} className="text-white font-rajdhani text-lg font-bold hover:text-neon-green transition-colors">
                                    {item.text}
                                 </a>
                              </div>
                           </div>
                        ))}
                     </div>

                     <div className="mt-12">
                        <h4 className="text-white font-orbitron font-bold mb-4">FOLLOW ME</h4>
                        <div className="flex gap-4">
                           {personalInfo.social.map((social) => (
                              <a
                                 key={social.name}
                                 href={social.url}
                                 target="_blank"
                                 rel="noopener noreferrer"
                                 className="w-12 h-12 bg-dark-bg border border-gray-700 rounded-full flex items-center justify-center text-gray-400 hover:text-white hover:border-neon-green hover:bg-neon-green/10 transition-all transform hover:scale-110"
                              >
                                 <social.icon size={20} />
                              </a>
                           ))}
                        </div>
                     </div>
                  </div>

                  <div className="bg-dark-bg p-8 rounded-xl border border-gray-800">
                     <form className="space-y-6">
                        <div>
                           <label htmlFor="name" className="block text-gray-400 text-sm font-mono mb-2">NAME</label>
                           <input type="text" id="name" className="w-full bg-dark-secondary border border-gray-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-neon-green focus:ring-1 focus:ring-neon-green transition-all" placeholder="John Doe" />
                        </div>
                        <div>
                           <label htmlFor="email" className="block text-gray-400 text-sm font-mono mb-2">EMAIL</label>
                           <input type="email" id="email" className="w-full bg-dark-secondary border border-gray-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-neon-green focus:ring-1 focus:ring-neon-green transition-all" placeholder="john@example.com" />
                        </div>
                        <div>
                           <label htmlFor="message" className="block text-gray-400 text-sm font-mono mb-2">MESSAGE</label>
                           <textarea id="message" rows={4} className="w-full bg-dark-secondary border border-gray-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-neon-green focus:ring-1 focus:ring-neon-green transition-all" placeholder="Your message..."></textarea>
                        </div>
                        <button type="submit" className="w-full py-4 bg-neon-green text-black font-bold font-orbitron rounded-lg hover:bg-neon-green/90 transition-all flex items-center justify-center gap-2 hover:shadow-neon-green">
                           SEND MESSAGE <Send size={18} />
                        </button>
                     </form>
                  </div>
               </div>
            </motion.div>
         </div>

         <footer className="absolute bottom-0 w-full text-center py-6 text-gray-600 font-mono text-sm border-t border-gray-900 bg-dark-bg">
            <p>DESIGNED & BUILT BY {personalInfo.name.toUpperCase()}</p>
         </footer>
      </section>
   );
};

export default Contact;

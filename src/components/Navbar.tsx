import { useState, useEffect } from "react";
import { Link } from "react-scroll";
import { Menu, X, Terminal } from "lucide-react";
import { cn } from "../lib/utils";

const Navbar = () => {
   const [isOpen, setIsOpen] = useState(false);
   const [scrolled, setScrolled] = useState(false);

   useEffect(() => {
      const handleScroll = () => {
         setScrolled(window.scrollY > 50);
      };
      window.addEventListener("scroll", handleScroll);
      return () => window.removeEventListener("scroll", handleScroll);
   }, []);

   const navLinks = [
      { name: "Home", to: "home" },
      { name: "About", to: "about" },
      { name: "Skills", to: "skills" },
      { name: "Projects", to: "projects" },
      { name: "Experience", to: "experience" },
      { name: "Contact", to: "contact" },
   ];

   return (
      <nav
         className={cn(
            "fixed w-full z-50 transition-all duration-300 border-b border-transparent",
            scrolled ? "bg-dark-bg/80 backdrop-blur-md border-neon-green/30 py-2" : "bg-transparent py-4"
         )}
      >
         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between h-16">
               <div className="flex-shrink-0 flex items-center gap-2 cursor-pointer group">
                  <Terminal className="text-neon-green w-8 h-8 group-hover:rotate-12 transition-transform" />
                  <span className="font-orbitron font-bold text-xl text-white tracking-wider group-hover:text-neon-green transition-colors">
                     VIJAY<span className="text-neon-green">BABRE</span>
                  </span>
               </div>

               <div className="hidden md:block">
                  <div className="ml-10 flex items-baseline space-x-8">
                     {navLinks.map((link) => (
                        <Link
                           key={link.name}
                           to={link.to}
                           smooth={true}
                           duration={500}
                           className="font-rajdhani font-medium text-lg text-gray-300 hover:text-neon-green cursor-pointer transition-colors relative group"
                        >
                           {link.name}
                           <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-neon-green transition-all group-hover:w-full"></span>
                        </Link>
                     ))}
                  </div>
               </div>

               <div className="md:hidden">
                  <button
                     onClick={() => setIsOpen(!isOpen)}
                     className="text-gray-300 hover:text-white focus:outline-none"
                  >
                     {isOpen ? <X className="w-8 h-8 text-neon-green" /> : <Menu className="w-8 h-8 text-neon-green" />}
                  </button>
               </div>
            </div>
         </div>

         {/* Mobile Menu */}
         {isOpen && (
            <div className="md:hidden bg-dark-secondary/95 backdrop-blur-xl border-b border-neon-green/30">
               <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
                  {navLinks.map((link) => (
                     <Link
                        key={link.name}
                        to={link.to}
                        smooth={true}
                        duration={500}
                        onClick={() => setIsOpen(false)}
                        className="text-gray-300 hover:text-neon-green block px-3 py-2 rounded-md text-base font-medium font-rajdhani cursor-pointer"
                     >
                        {link.name}
                     </Link>
                  ))}
               </div>
            </div>
         )}
      </nav>
   );
};

export default Navbar;

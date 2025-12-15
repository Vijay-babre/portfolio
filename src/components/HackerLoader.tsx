import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

const terminalText = [
   "INITIALIZING KERNEL...",
   "LOADING MODULES...",
   "BYPASSING SECURITY PROTOCOLS...",
   "ACCESSING MAINFRAME...",
   "DECRYPTING DATA STREAMS...",
   "SYSTEM OPTIMIZED.",
   "WELCOME, USER.",
];

const HackerLoader = ({ onComplete }: { onComplete: () => void }) => {
   const [textIndex, setTextIndex] = useState(0);
   const [progress, setProgress] = useState(0);
   const [matrixChars, setMatrixChars] = useState<{ char: string; opacity: number }[]>([]);

   // Progress Bar Animation
   useEffect(() => {
      const timer = setInterval(() => {
         setProgress((prev) => {
            if (prev >= 100) {
               clearInterval(timer);
               return 100;
            }
            return prev + Math.random() * 5;
         });
      }, 100);
      return () => clearInterval(timer);
   }, []);

   // Text Sequence Animation
   useEffect(() => {
      if (textIndex < terminalText.length - 1) {
         const timeout = setTimeout(() => {
            setTextIndex((prev) => prev + 1);
         }, 500); // Change text every 500ms
         return () => clearTimeout(timeout);
      } else {
         // Wait a bit after last text before finishing
         setTimeout(onComplete, 800);
      }
   }, [textIndex, onComplete]);

   useEffect(() => {
      const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789$#@%&*";
      const interval = setInterval(() => {
         setMatrixChars(
            Array(20)
               .fill(0)
               .map(() => ({
                  char: chars[Math.floor(Math.random() * chars.length)],
                  opacity: Math.random(),
               }))
         );
      }, 50);
      return () => clearInterval(interval);
   }, []);

   return (
      <motion.div
         exit={{ opacity: 0, y: -100 }}
         transition={{ duration: 0.8, ease: "easeInOut" }}
         className="fixed inset-0 z-50 bg-black flex flex-col items-center justify-center font-mono text-neon-green overflow-hidden"
      >
         {/* Background Matrix/Grid Effect (Subtle) */}
         <div className="absolute inset-0 bg-[linear-gradient(rgba(0,255,0,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(0,255,0,0.03)_1px,transparent_1px)] bg-[size:20px_20px]"></div>

         {/* Central Terminal Container */}
         <div className="w-full max-w-lg p-6 relative z-10">

            {/* Animated Header */}
            <div className="flex justify-between items-center mb-6 border-b border-neon-green/30 pb-2">
               <span className="text-xs md:text-sm animate-pulse">root@system:~#</span>
               <span className="text-xs text-neon-green/50">{new Date().toLocaleTimeString()}</span>
            </div>

            {/* Text Area */}
            <div className="h-32 font-bold text-lg md:text-xl relative">
               <AnimatePresence mode="wait">
                  <motion.div
                     key={textIndex}
                     initial={{ opacity: 0, x: -20 }}
                     animate={{ opacity: 1, x: 0 }}
                     exit={{ opacity: 0, y: 10 }}
                     className="flex items-center gap-2"
                  >
                     <span className="text-neon-green">{">"}</span>
                     {terminalText[textIndex]}
                     <span className="w-3 h-5 bg-neon-green inline-block animate-[pulse_0.8s_infinite]"></span>
                  </motion.div>
               </AnimatePresence>
            </div>

            {/* Progress Bar Container */}
            <div className="mt-8">
               <div className="flex justify-between text-xs mb-1 text-neon-green/70">
                  <span>SYSTEM INTEGRITY</span>
                  <span>{Math.min(100, Math.floor(progress))}%</span>
               </div>
               <div className="w-full h-4 border border-neon-green p-0.5">
                  <motion.div
                     className="h-full bg-neon-green shadow-[0_0_10px_#00ff00]"
                     style={{ width: `${progress}%` }}
                  />
               </div>
            </div>

            {/* Decoder/Matrix Footer */}
            <div className="mt-4 flex justify-between text-[10px] text-neon-green/40 overflow-hidden whitespace-nowrap">
               {matrixChars.map((item, i) => (
                  <span key={i} className="" style={{ opacity: item.opacity }}>
                     {item.char}
                  </span>
               ))}
            </div>

         </div>
      </motion.div>
   );
};

export default HackerLoader;

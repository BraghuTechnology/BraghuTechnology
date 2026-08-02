// import { Link } from "react-router-dom";

// export default function AboutUs() {
//   return (
//     <div className="relative min-h-screen w-full overflow-hidden bg-[#0a0a0a] font-['Work_Sans',sans-serif] text-white" id="about">
//       {/* Background */}
//       <div className="absolute inset-0 z-0">
//         <div
//           className="absolute inset-0 opacity-90"
//           style={{ background: "url('/aboutus/aboutus.png') center/cover no-repeat" }}

//         />
//       </div>

//       <main className="relative z-20 flex flex-col items-center px-6 py-16 md:px-24 w-full max-w-6xl mx-auto">
//         {/* Theme-matched standalone Label */}
//         <div className="mb-12">
//           <div className="inline-flex items-center gap-2.5 px-6 py-3 rounded-full bg-white/[0.03] border border-white/10 backdrop-blur-xl shadow-xl hover:border-purple-500/50 transition-all duration-300 cursor-pointer">
//             <svg
//               width="18"
//               height="18"
//               viewBox="0 0 24 24"
//               fill="none"
//               xmlns="http://www.w3.org/2000/svg"
//               className="text-purple-400"
//             >
//               <path
//                 d="M12 2L14.257 9.743L22 12L14.257 14.257L12 22L9.743 14.257L2 12L9.743 9.743L12 2Z"
//                 stroke="currentColor"
//                 strokeWidth="2"
//                 strokeLinecap="round"
//                 strokeLinejoin="round"
//               />
//             </svg>
//             <span className="text-sm font-semibold tracking-widest uppercase text-purple-400 font-['Work_Sans',sans-serif]">
//               INNOVATION & EXCELLENCE
//             </span>
//           </div>
//         </div>

//         <div className="flex flex-col md:flex-row items-center gap-16 w-full">
//           <div className="flex-1 space-y-6 text-center lg:text-left">
//             <h2 className="text-5xl md:text-6xl font-normal  font-[MuseoModerno]">ABOUT US</h2>
//             <p className="text-gray-300 leading-relaxed text-lg max-w-lg mx-auto font-['Nunito',sans-serif] lg:mx-0">
//               Braghu is an innovative IT startup building scalable digital solutions, 
//               delivering cutting-edge software engineering services, and empowering 
//               businesses through next-gen tech transformation.
//             </p>
//             <p className="text-gray-300 leading-relaxed text-lg max-w-lg mx-auto font-['Nunito',sans-serif] lg:mx-0">
//               Our dedicated team of engineers and strategists focuses on turning complex challenges into seamless, high-performance applications tailored to accelerate your modern business growth.
//             </p>
            
//             {/* <button className="group relative bg-white text-[#2032B8] font-bold py-4 px-10 rounded-full shadow-[0_10px_35px_rgba(0,0,0,0.25)] transition-colors duration-300 hover:text-white overflow-hidden cursor-pointer tracking-wide mx-auto mt-7 lg:mx-0">
//               <div className="absolute inset-0 transition-[clip-path] duration-700 ease-out [clip-path:circle(0%_at_0%_50%)] group-hover:[clip-path:circle(150%_at_0%_50%)] bg-gradient-to-r from-[#6d28d9] to-[#9333ea]" />
//               <span className="relative z-10 text-base whitespace-nowrap font-['Nunito',sans-serif]">Uncover Our Story</span>
//             </button> */}
//             <Link
//       to="/aboutdetails"
//       className="group relative inline-flex items-center justify-center bg-white text-[#2032B8] font-bold py-4 px-10 rounded-full shadow-[0_10px_35px_rgba(0,0,0,0.25)] transition-colors duration-300 hover:text-white overflow-hidden cursor-pointer tracking-wide mx-auto mt-7 lg:mx-0 no-underline"
//     >
//       <div className="absolute inset-0 transition-[clip-path] duration-700 ease-out [clip-path:circle(0%_at_0%_50%)] group-hover:[clip-path:circle(150%_at_0%_50%)] bg-gradient-to-r from-[#6d28d9] to-[#9333ea]" />
//       <span className="relative z-10 text-base whitespace-nowrap font-['Nunito',sans-serif]">Uncover Our Story</span>
//     </Link>
//           </div>

//           <div className="relative w-[320px] h-[320px] md:w-[420px] md:h-[420px] flex items-center justify-center flex-shrink-0">
//             <div className="absolute w-40 h-40 md:w-56 md:h-56 bg-[#6322b5] rounded-full " />
//             <div className="absolute inset-0 z-10">
//               <OrbitBubble delay="0s" radius="160px" label="1K+" sub="Clients Satisfied" size="w-28 h-28 md:w-36 md:h-36" />
//               <OrbitBubble delay="-10s" radius="160px" label="10+" sub="Projects Completed" size="w-28 h-28 md:w-36 md:h-36" />
//               <OrbitBubble delay="-20s" radius="160px" label="10+" sub="Domains Offered" size="w-28 h-28 md:w-36 md:h-36" />
//               <OrbitBubble delay="-5s" radius="120px" size="w-8 h-8" isSmall />
//               <OrbitBubble delay="-15s" radius="140px" size="w-10 h-10" isSmall />
//             </div>
//           </div>
//         </div>

//         {/* Updated IT Startup Section with Float/Pulse Animations */}
//         <div className="w-full mt-28 flex flex-col items-center text-center">
//           <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/5 border border-white/10 mb-6 text-purple-400 text-xs md:text-sm font-semibold tracking-widest uppercase backdrop-blur-md">
//             <span>🚀</span> COMPANY MILESTONES
//           </div>
          
//           <h2 className="text-4xl md:text-5xl  tracking-tight mb-4 font-[MuseoModerno]">
//             Trusted by Innovators <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-500">Everywhere</span>
//           </h2>
          
//           <p className="text-gray-400 max-w-2xl text-base md:text-lg mb-16 font-['Nunito',sans-serif]">
//             Braghu has engineered robust digital products and enterprise solutions across industries, accelerating growth through scalable architecture and agile execution.
//           </p>

//           <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 w-full">
//             <div className="bg-white/[0.03] border border-white/10 rounded-3xl p-8 backdrop-blur-xl flex flex-col items-center justify-center shadow-xl hover:border-purple-500/50 transition-all duration-500 transform hover:-translate-y-2 animate-bounce-slow">
//               <span className="text-3xl md:text-4xl font-black text-white mb-2 tracking-tight">100+</span>
//               <span className="text-xs md:text-sm font-bold tracking-widest text-gray-400 uppercase font-['Nunito',sans-serif]">OPEN PULL REQUESTS</span>
//             </div>

//             <div className="bg-white/[0.03] border border-white/10 rounded-3xl p-8 backdrop-blur-xl flex flex-col items-center justify-center shadow-xl hover:border-purple-500/50 transition-all duration-500 transform hover:-translate-y-2 animate-bounce-delayed">
//               <span className="text-3xl md:text-4xl font-black text-white mb-2 tracking-tight">99.9%</span>
//               <span className="text-xs md:text-sm font-bold tracking-widest text-gray-400 uppercase font-['Nunito',sans-serif]">Client Uptime</span>
//             </div>

//             <div className="bg-white/[0.03] border border-white/10 rounded-3xl p-8 backdrop-blur-xl flex flex-col items-center justify-center shadow-xl hover:border-purple-500/50 transition-all duration-500 transform hover:-translate-y-2 animate-bounce-slow">
//               <span className="text-3xl md:text-4xl font-black text-white mb-2 tracking-tight">3+ PB</span>
//               <span className="text-xs md:text-sm font-bold tracking-widest text-gray-400 uppercase font-['Nunito',sans-serif]">TOTAL DATA MANAGED</span>
//             </div>

//             <div className="bg-white/[0.03] border border-white/10 rounded-3xl p-8 backdrop-blur-xl flex flex-col items-center justify-center shadow-xl hover:border-purple-500/50 transition-all duration-500 transform hover:-translate-y-2 animate-bounce-delayed">
//               <span className="text-3xl md:text-4xl font-black text-white mb-2 tracking-tight">99.99%</span>
//               <span className="text-xs md:text-sm font-bold tracking-widest text-gray-400 uppercase font-['Nunito',sans-serif]">SERVICE UPTIME</span>
//             </div>
//           </div>
//         </div>
//       </main>

//       <style jsx global>{`
//         @import url('https://fonts.googleapis.com/css2?family=Josefin+Sans:wght@300;400;600;700&family=Nunito:wght@400;600;700;800&family=Work+Sans:wght@400;600;700;900&display=swap');

//         @keyframes orbitInOut {
//           0% { transform: rotate(0deg) translateX(var(--r)) rotate(0deg); opacity: 1; }
//           25% { transform: rotate(90deg) translateX(calc(var(--r) * 0.2)) rotate(-90deg); opacity: 0.8; }
//           50% { transform: rotate(180deg) translateX(var(--r)) rotate(-180deg); opacity: 1; }
//           75% { transform: rotate(270deg) translateX(calc(var(--r) * 0.2)) rotate(-270deg); opacity: 0.8; }
//           100% { transform: rotate(360deg) translateX(var(--r)) rotate(-360deg); opacity: 1; }
//         }
//         @keyframes floatSlow {
//           0%, 100% { transform: translateY(0px); }
//           50% { transform: translateY(-8px); }
//         }
//         .animate-orbit-dynamic { animation: orbitInOut 25s linear infinite; }
//         .animate-bounce-slow { animation: floatSlow 4s ease-in-out infinite; }
//         .animate-bounce-delayed { animation: floatSlow 4s ease-in-out 2s infinite; }
//       `}</style>
//     </div>
//   );
// }

// const OrbitBubble = ({ delay, radius, label, sub, size, isSmall = false }) => (
//   <div
//     className={`absolute top-1/2 left-1/2 flex flex-col items-center justify-center rounded-full border border-white/35 backdrop-blur-xl bg-white/10 animate-orbit-dynamic shadow-xl ${size}`}
//     style={{ '--r': radius, animationDelay: delay, marginTop: '-64px', marginLeft: '-64px' }}
//   >
//     {!isSmall && (
//       <div className="flex flex-col items-center">
//         <span className="text-xl md:text-3xl font-bold text-white font-['Work_Sans',sans-serif]">{label}</span>
//         <span className="text-[7px] md:text-[9px] font-bold uppercase tracking-wider text-white/90 text-center px-1 font-['Nunito',sans-serif]">
//           {sub}
//         </span>
//       </div>
//     )}
//   </div>
// );


// import { Link } from "react-router-dom";

// // Marquee Component integrated or imported from your components
// const marqueeItems = [
//   "App Development",
//   "UI/UX Design",
//   "Data Science",
//   "Web Development",
//   "App Development",
//   "UI/UX Design",
//   "Data Science",
// ];

// function Marquee() {
//   return (
//     <>
//       <style>{`
//         @keyframes marquee { 0% { transform: translateX(0%); } 100% { transform: translateX(-50%); } }
//         .animate-marquee { animation: marquee 15s linear infinite; }
//       `}</style>
//       <div className="w-full relative -translate-y-1 -rotate-2 mb-8 overflow-hidden z-30">
//         <div className="w-[120%] -translate-x-[5%] border-t-2 border-cyan-300/70 bg-gradient-to-r from-slate-50 to-white py-2 shadow-lg">
//           <div className="flex animate-[marquee_18s_linear_infinite] whitespace-nowrap">
//             {[...marqueeItems, ...marqueeItems].map((item, i) => (
//               <span
//                 key={i}
//                 className="mx-4 flex items-center gap-4 text-sm font-medium tracking-wide text-blue-900"
//               >
//                 {item} <span className="text-blue-300">•</span>
//               </span>
//             ))}
//           </div>
//         </div>
//       </div>
//     </>
//   );
// }

// export default function AboutUs() {
//   return (
//     <div className="relative min-h-screen w-full overflow-hidden bg-[#0a0a0a] font-['Work_Sans',sans-serif] text-white" id="about">
//       {/* Background */}
//       <div className="absolute inset-0 z-0">
//         <div
//           className="absolute inset-0 opacity-90"
//           style={{ background: "url('/aboutus/aboutus.png') center/cover no-repeat" }}
//         />
//       </div>

//       {/* Marquee placed at the top */}
//       <div className="relative z-30 pt-4">
//         <Marquee />
//       </div>

//       <main className="relative z-25 flex flex-col items-center px-6 py-8 md:px-24 w-full max-w-6xl mx-auto">
//         {/* Theme-matched standalone Label */}
//         <div className="mb-12">
//           <div className="inline-flex items-center gap-2.5 px-6 py-3 rounded-full bg-white/[0.03] border border-white/10 backdrop-blur-xl shadow-xl hover:border-purple-500/50 transition-all duration-300 cursor-pointer">
//             <svg
//               width="18"
//               height="18"
//               viewBox="0 0 24 24"
//               fill="none"
//               xmlns="http://www.w3.org/2000/svg"
//               className="text-purple-400"
//             >
//               <path
//                 d="M12 2L14.257 9.743L22 12L14.257 14.257L12 22L9.743 14.257L2 12L9.743 9.743L12 2Z"
//                 stroke="currentColor"
//                 strokeWidth="2"
//                 strokeLinecap="round"
//                 strokeLinejoin="round"
//               />
//             </svg>
//             <span className="text-sm font-semibold tracking-widest uppercase text-purple-400 font-['Work_Sans',sans-serif]">
//               INNOVATION & EXCELLENCE
//             </span>
//           </div>
//         </div>

//         <div className="flex flex-col md:flex-row items-center gap-16 w-full">
//           <div className="flex-1 space-y-6 text-center lg:text-left">
//             <h2 className="text-5xl md:text-6xl font-normal font-[MuseoModerno]">ABOUT US</h2>
//             <p className="text-gray-300 leading-relaxed text-lg max-w-lg mx-auto font-['Nunito',sans-serif] lg:mx-0">
//               Braghu is an innovative IT startup building scalable digital solutions, 
//               delivering cutting-edge software engineering services, and empowering 
//               businesses through next-gen tech transformation.
//             </p>
//             <p className="text-gray-300 leading-relaxed text-lg max-w-lg mx-auto font-['Nunito',sans-serif] lg:mx-0">
//               Our dedicated team of engineers and strategists focuses on turning complex challenges into seamless, high-performance applications tailored to accelerate your modern business growth.
//             </p>
            
//             <Link
//               to="/aboutdetails"
//               className="group relative inline-flex items-center justify-center bg-white text-[#2032B8] font-bold py-4 px-10 rounded-full shadow-[0_10px_35px_rgba(0,0,0,0.25)] transition-colors duration-300 hover:text-white overflow-hidden cursor-pointer tracking-wide mx-auto mt-7 lg:mx-0 no-underline"
//             >
//               <div className="absolute inset-0 transition-[clip-path] duration-700 ease-out [clip-path:circle(0%_at_0%_50%)] group-hover:[clip-path:circle(150%_at_0%_50%)] bg-gradient-to-r from-[#6d28d9] to-[#9333ea]" />
//               <span className="relative z-10 text-base whitespace-nowrap font-['Nunito',sans-serif]">Uncover Our Story</span>
//             </Link>
//           </div>

//           <div className="relative w-[320px] h-[320px] md:w-[420px] md:h-[420px] flex items-center justify-center flex-shrink-0">
//             <div className="absolute w-40 h-40 md:w-56 md:h-56 bg-[#6322b5] rounded-full " />
//             <div className="absolute inset-0 z-10">
//               <OrbitBubble delay="0s" radius="160px" label="1K+" sub="Clients Satisfied" size="w-28 h-28 md:w-36 md:h-36" />
//               <OrbitBubble delay="-10s" radius="160px" label="10+" sub="Projects Completed" size="w-28 h-28 md:w-36 md:h-36" />
//               <OrbitBubble delay="-20s" radius="160px" label="10+" sub="Domains Offered" size="w-28 h-28 md:w-36 md:h-36" />
//               <OrbitBubble delay="-5s" radius="120px" size="w-8 h-8" isSmall />
//               <OrbitBubble delay="-15s" radius="140px" size="w-10 h-10" isSmall />
//             </div>
//           </div>
//         </div>

//         {/* Updated IT Startup Section with Float/Pulse Animations */}
//         <div className="w-full mt-28 flex flex-col items-center text-center">
//           <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/5 border border-white/10 mb-6 text-purple-400 text-xs md:text-sm font-semibold tracking-widest uppercase backdrop-blur-md">
//             <span>🚀</span> COMPANY MILESTONES
//           </div>
          
//           <h2 className="text-4xl md:text-5xl tracking-tight mb-4 font-[MuseoModerno]">
//             Trusted by Innovators <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-500">Everywhere</span>
//           </h2>
          
//           <p className="text-gray-400 max-w-2xl text-base md:text-lg mb-16 font-['Nunito',sans-serif]">
//             Braghu has engineered robust digital products and enterprise solutions across industries, accelerating growth through scalable architecture and agile execution.
//           </p>

//           <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 w-full">
//             <div className="bg-white/[0.03] border border-white/10 rounded-3xl p-8 backdrop-blur-xl flex flex-col items-center justify-center shadow-xl hover:border-purple-500/50 transition-all duration-500 transform hover:-translate-y-2 animate-bounce-slow">
//               <span className="text-3xl md:text-4xl font-black text-white mb-2 tracking-tight">100+</span>
//               <span className="text-xs md:text-sm font-bold tracking-widest text-gray-400 uppercase font-['Nunito',sans-serif]">OPEN PULL REQUESTS</span>
//             </div>

//             <div className="bg-white/[0.03] border border-white/10 rounded-3xl p-8 backdrop-blur-xl flex flex-col items-center justify-center shadow-xl hover:border-purple-500/50 transition-all duration-500 transform hover:-translate-y-2 animate-bounce-delayed">
//               <span className="text-3xl md:text-4xl font-black text-white mb-2 tracking-tight">99.9%</span>
//               <span className="text-xs md:text-sm font-bold tracking-widest text-gray-400 uppercase font-['Nunito',sans-serif]">Client Uptime</span>
//             </div>

//             <div className="bg-white/[0.03] border border-white/10 rounded-3xl p-8 backdrop-blur-xl flex flex-col items-center justify-center shadow-xl hover:border-purple-500/50 transition-all duration-500 transform hover:-translate-y-2 animate-bounce-slow">
//               <span className="text-3xl md:text-4xl font-black text-white mb-2 tracking-tight">3+ PB</span>
//               <span className="text-xs md:text-sm font-bold tracking-widest text-gray-400 uppercase font-['Nunito',sans-serif]">TOTAL DATA MANAGED</span>
//             </div>

//             <div className="bg-white/[0.03] border border-white/10 rounded-3xl p-8 backdrop-blur-xl flex flex-col items-center justify-center shadow-xl hover:border-purple-500/50 transition-all duration-500 transform hover:-translate-y-2 animate-bounce-delayed">
//               <span className="text-3xl md:text-4xl font-black text-white mb-2 tracking-tight">99.99%</span>
//               <span className="text-xs md:text-sm font-bold tracking-widest text-gray-400 uppercase font-['Nunito',sans-serif]">SERVICE UPTIME</span>
//             </div>
//           </div>
//         </div>
//       </main>

//       <style jsx global>{`
//         @import url('https://fonts.googleapis.com/css2?family=Josefin+Sans:wght@300;400;600;700&family=Nunito:wght@400;600;700;800&family=Work+Sans:wght@400;600;700;900&display=swap');

//         @keyframes orbitInOut {
//           0% { transform: rotate(0deg) translateX(var(--r)) rotate(0deg); opacity: 1; }
//           25% { transform: rotate(90deg) translateX(calc(var(--r) * 0.2)) rotate(-90deg); opacity: 0.8; }
//           50% { transform: rotate(180deg) translateX(var(--r)) rotate(-180deg); opacity: 1; }
//           75% { transform: rotate(270deg) translateX(calc(var(--r) * 0.2)) rotate(-270deg); opacity: 0.8; }
//           100% { transform: rotate(360deg) translateX(var(--r)) rotate(-360deg); opacity: 1; }
//         }
//         @keyframes floatSlow {
//           0%, 100% { transform: translateY(0px); }
//           50% { transform: translateY(-8px); }
//         }
//         .animate-orbit-dynamic { animation: orbitInOut 25s linear infinite; }
//         .animate-bounce-slow { animation: floatSlow 4s ease-in-out infinite; }
//         .animate-bounce-delayed { animation: floatSlow 4s ease-in-out 2s infinite; }
//       `}</style>
//     </div>
//   );
// }

// const OrbitBubble = ({ delay, radius, label, sub, size, isSmall = false }) => (
//   <div
//     className={`absolute top-1/2 left-1/2 flex flex-col items-center justify-center rounded-full border border-white/35 backdrop-blur-xl bg-white/10 animate-orbit-dynamic shadow-xl ${size}`}
//     style={{ '--r': radius, animationDelay: delay, marginTop: '-64px', marginLeft: '-64px' }}
//   >
//     {!isSmall && (
//       <div className="flex flex-col items-center">
//         <span className="text-xl md:text-3xl font-bold text-white font-['Work_Sans',sans-serif]">{label}</span>
//         <span className="text-[7px] md:text-[9px] font-bold uppercase tracking-wider text-white/90 text-center px-1 font-['Nunito',sans-serif]">
//           {sub}
//         </span>
//       </div>
//     )}
//   </div>
// );


// import { Link } from "react-router-dom";

// // Marquee Component integrated or imported from your components
// const marqueeItems = [
//   "App Development",
//   "UI/UX Design",
//   "Data Science",
//   "Web Development",
//   "App Development",
//   "UI/UX Design",
//   "Data Science",
// ];

// function Marquee() {
//   return (
//     <>
//       <style>{`
//         @keyframes marquee { 0% { transform: translateX(0%); } 100% { transform: translateX(-50%); } }
//         /* Increased speed by lowering the duration from 15s to 7s */
//         .animate-marquee { animation: marquee 5s linear infinite; }
//       `}</style>
//       <div className="w-full relative -translate-y-1 -rotate-2 mb-8 overflow-hidden z-30">
//         <div className="w-[120%] -translate-x-[5%] border-t-2 border-cyan-300/70 bg-gradient-to-r from-slate-50 to-white py-2 shadow-lg">
//           {/* Updated duration here as well */}
//           <div className="flex animate-[marquee_5s_linear_infinite] whitespace-nowrap">
//             {[...marqueeItems, ...marqueeItems].map((item, i) => (
//               <span
//                 key={i}
//                 className="mx-4 flex items-center gap-4 text-sm font-medium tracking-wide text-blue-900"
//               >
//                 {item} <span className="text-blue-300">•</span>
//               </span>
//             ))}
//           </div>
//         </div>
//       </div>
//     </>
//   );
// }

// export default function AboutUs() {
//   return (
//     <div className="relative min-h-screen w-full overflow-hidden bg-[#0a0a0a] font-['Work_Sans',sans-serif] text-white" id="about">
//       {/* Background */}
//       <div className="absolute inset-0 z-0">
//         <div
//           className="absolute inset-0 opacity-90"
//           style={{ background: "url('/aboutus/aboutus.png') center/cover no-repeat" }}
//         />
//       </div>

//       {/* Marquee placed at the top */}
//       <div className="relative z-30 pt-4">
//         <Marquee />
//       </div>

//       <main className="relative z-25 flex flex-col items-center px-6 py-8 md:px-24 w-full max-w-6xl mx-auto">
//         {/* Theme-matched standalone Label */}
//         <div className="mb-12">
//           <div className="inline-flex items-center gap-2.5 px-6 py-3 rounded-full bg-white/[0.03] border border-white/10 backdrop-blur-xl shadow-xl hover:border-purple-500/50 transition-all duration-300 cursor-pointer">
//             <svg
//               width="18"
//               height="18"
//               viewBox="0 0 24 24"
//               fill="none"
//               xmlns="http://www.w3.org/2000/svg"
//               className="text-purple-400"
//             >
//               <path
//                 d="M12 2L14.257 9.743L22 12L14.257 14.257L12 22L9.743 14.257L2 12L9.743 9.743L12 2Z"
//                 stroke="currentColor"
//                 strokeWidth="2"
//                 strokeLinecap="round"
//                 strokeLinejoin="round"
//               />
//             </svg>
//             <span className="text-sm font-semibold tracking-widest uppercase text-purple-400 font-['Work_Sans',sans-serif]">
//               INNOVATION & EXCELLENCE
//             </span>
//           </div>
//         </div>

//         <div className="flex flex-col md:flex-row items-center gap-16 w-full">
//           <div className="flex-1 space-y-6 text-center lg:text-left">
//             <h2 className="text-5xl md:text-6xl font-normal font-[MuseoModerno]">ABOUT US</h2>
//             <p className="text-gray-300 leading-relaxed text-lg max-w-lg mx-auto font-['Nunito',sans-serif] lg:mx-0">
//               Braghu is an innovative IT startup building scalable digital solutions, 
//               delivering cutting-edge software engineering services, and empowering 
//               businesses through next-gen tech transformation.
//             </p>
//             <p className="text-gray-300 leading-relaxed text-lg max-w-lg mx-auto font-['Nunito',sans-serif] lg:mx-0">
//               Our dedicated team of engineers and strategists focuses on turning complex challenges into seamless, high-performance applications tailored to accelerate your modern business growth.
//             </p>
            
//             <Link
//               to="/aboutdetails"
//               className="group relative inline-flex items-center justify-center bg-white text-[#2032B8] font-bold py-4 px-10 rounded-full shadow-[0_10px_35px_rgba(0,0,0,0.25)] transition-colors duration-300 hover:text-white overflow-hidden cursor-pointer tracking-wide mx-auto mt-7 lg:mx-0 no-underline"
//             >
//               <div className="absolute inset-0 transition-[clip-path] duration-700 ease-out [clip-path:circle(0%_at_0%_50%)] group-hover:[clip-path:circle(150%_at_0%_50%)] bg-gradient-to-r from-[#6d28d9] to-[#9333ea]" />
//               <span className="relative z-10 text-base whitespace-nowrap font-['Nunito',sans-serif]">Uncover Our Story</span>
//             </Link>
//           </div>

//           <div className="relative w-[320px] h-[320px] md:w-[420px] md:h-[420px] flex items-center justify-center flex-shrink-0">
//             <div className="absolute w-40 h-40 md:w-56 md:h-56 bg-[#6322b5] rounded-full " />
//             <div className="absolute inset-0 z-10">
//               <OrbitBubble delay="0s" radius="160px" label="1K+" sub="Clients Satisfied" size="w-28 h-28 md:w-36 md:h-36" />
//               <OrbitBubble delay="-10s" radius="160px" label="10+" sub="Projects Completed" size="w-28 h-28 md:w-36 md:h-36" />
//               <OrbitBubble delay="-20s" radius="160px" label="10+" sub="Domains Offered" size="w-28 h-28 md:w-36 md:h-36" />
//               <OrbitBubble delay="-5s" radius="120px" size="w-8 h-8" isSmall />
//               <OrbitBubble delay="-15s" radius="140px" size="w-10 h-10" isSmall />
//             </div>
//           </div>
//         </div>

//         {/* Updated IT Startup Section with Float/Pulse Animations */}
//         <div className="w-full mt-28 flex flex-col items-center text-center">
//           <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/5 border border-white/10 mb-6 text-purple-400 text-xs md:text-sm font-semibold tracking-widest uppercase backdrop-blur-md">
//             <span>🚀</span> COMPANY MILESTONES
//           </div>
          
//           <h2 className="text-4xl md:text-5xl tracking-tight mb-4 font-[MuseoModerno]">
//             Trusted by Innovators <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-500">Everywhere</span>
//           </h2>
          
//           <p className="text-gray-400 max-w-2xl text-base md:text-lg mb-16 font-['Nunito',sans-serif]">
//             Braghu has engineered robust digital products and enterprise solutions across industries, accelerating growth through scalable architecture and agile execution.
//           </p>

//           <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 w-full">
//             <div className="bg-white/[0.03] border border-white/10 rounded-3xl p-8 backdrop-blur-xl flex flex-col items-center justify-center shadow-xl hover:border-purple-500/50 transition-all duration-500 transform hover:-translate-y-2 animate-bounce-slow">
//               <span className="text-3xl md:text-4xl font-black text-white mb-2 tracking-tight">100+</span>
//               <span className="text-xs md:text-sm font-bold tracking-widest text-gray-400 uppercase font-['Nunito',sans-serif]">OPEN PULL REQUESTS</span>
//             </div>

//             <div className="bg-white/[0.03] border border-white/10 rounded-3xl p-8 backdrop-blur-xl flex flex-col items-center justify-center shadow-xl hover:border-purple-500/50 transition-all duration-500 transform hover:-translate-y-2 animate-bounce-delayed">
//               <span className="text-3xl md:text-4xl font-black text-white mb-2 tracking-tight">99.9%</span>
//               <span className="text-xs md:text-sm font-bold tracking-widest text-gray-400 uppercase font-['Nunito',sans-serif]">Client Uptime</span>
//             </div>

//             <div className="bg-white/[0.03] border border-white/10 rounded-3xl p-8 backdrop-blur-xl flex flex-col items-center justify-center shadow-xl hover:border-purple-500/50 transition-all duration-500 transform hover:-translate-y-2 animate-bounce-slow">
//               <span className="text-3xl md:text-4xl font-black text-white mb-2 tracking-tight">3+ PB</span>
//               <span className="text-xs md:text-sm font-bold tracking-widest text-gray-400 uppercase font-['Nunito',sans-serif]">TOTAL DATA MANAGED</span>
//             </div>

//             <div className="bg-white/[0.03] border border-white/10 rounded-3xl p-8 backdrop-blur-xl flex flex-col items-center justify-center shadow-xl hover:border-purple-500/50 transition-all duration-500 transform hover:-translate-y-2 animate-bounce-delayed">
//               <span className="text-3xl md:text-4xl font-black text-white mb-2 tracking-tight">99.99%</span>
//               <span className="text-xs md:text-sm font-bold tracking-widest text-gray-400 uppercase font-['Nunito',sans-serif]">SERVICE UPTIME</span>
//             </div>
//           </div>
//         </div>
//       </main>

//       <style jsx global>{`
//         @import url('https://fonts.googleapis.com/css2?family=Josefin+Sans:wght@300;400;600;700&family=Nunito:wght@400;600;700;800&family=Work+Sans:wght@400;600;700;900&display=swap');

//         @keyframes orbitInOut {
//           0% { transform: rotate(0deg) translateX(var(--r)) rotate(0deg); opacity: 1; }
//           25% { transform: rotate(90deg) translateX(calc(var(--r) * 0.2)) rotate(-90deg); opacity: 0.8; }
//           50% { transform: rotate(180deg) translateX(var(--r)) rotate(-180deg); opacity: 1; }
//           75% { transform: rotate(270deg) translateX(calc(var(--r) * 0.2)) rotate(-270deg); opacity: 0.8; }
//           100% { transform: rotate(360deg) translateX(var(--r)) rotate(-360deg); opacity: 1; }
//         }
//         @keyframes floatSlow {
//           0%, 100% { transform: translateY(0px); }
//           50% { transform: translateY(-8px); }
//         }
//         .animate-orbit-dynamic { animation: orbitInOut 25s linear infinite; }
//         .animate-bounce-slow { animation: floatSlow 4s ease-in-out infinite; }
//         .animate-bounce-delayed { animation: floatSlow 4s ease-in-out 2s infinite; }
//       `}</style>
//     </div>
//   );
// }

// const OrbitBubble = ({ delay, radius, label, sub, size, isSmall = false }) => (
//   <div
//     className={`absolute top-1/2 left-1/2 flex flex-col items-center justify-center rounded-full border border-white/35 backdrop-blur-xl bg-white/10 animate-orbit-dynamic shadow-xl ${size}`}
//     style={{ '--r': radius, animationDelay: delay, marginTop: '-64px', marginLeft: '-64px' }}
//   >
//     {!isSmall && (
//       <div className="flex flex-col items-center">
//         <span className="text-xl md:text-3xl font-bold text-white font-['Work_Sans',sans-serif]">{label}</span>
//         <span className="text-[7px] md:text-[9px] font-bold uppercase tracking-wider text-white/90 text-center px-1 font-['Nunito',sans-serif]">
//           {sub}
//         </span>
//       </div>
//     )}
//   </div>
// );


// import { Link } from "react-router-dom";

// // Marquee Component integrated or imported from your components
// const marqueeItems = [
//   "App Development",
//   "UI/UX Design",
//   "Data Science",
//   "Web Development",
//   "App Development",
//   "UI/UX Design",
//   "Data Science",
// ];

// function Marquee() {
//   return (
//     <>
//       <style>{`
//         @keyframes marquee { 0% { transform: translateX(0%); } 100% { transform: translateX(-50%); } }
//         /* Increased speed by lowering the duration from 15s to 7s */
//         .animate-marquee { animation: marquee 5s linear infinite; }
//       `}</style>
//       <div className="w-full relative -translate-y-1 -rotate-2 mb-8 overflow-hidden z-30">
//         <div className="w-[120%] -translate-x-[5%] border-t-2 border-cyan-300/70 bg-gradient-to-r from-slate-50 to-white py-2 shadow-lg">
//           {/* Updated duration here as well */}
//           <div className="flex animate-[marquee_5s_linear_infinite] whitespace-nowrap">
//             {[...marqueeItems, ...marqueeItems].map((item, i) => (
//               <span
//                 key={i}
//                 className="mx-4 flex items-center gap-4 text-sm font-medium tracking-wide text-blue-900"
//               >
//                 {item} <span className="text-blue-300">•</span>
//               </span>
//             ))}
//           </div>
//         </div>
//       </div>
//     </>
//   );
// }

// export default function AboutUs() {
//   return (
//     <div className="relative min-h-screen w-full overflow-hidden bg-[#0a0a0a] font-['Work_Sans',sans-serif] text-white" id="about">
//       {/* Background */}
//       <div className="absolute inset-0 z-0">
//         <div
//           className="absolute inset-0 opacity-90"
//           style={{ background: "url('/aboutus/aboutus.png') center/cover no-repeat" }}
//         />
//       </div>

//       {/* Marquee placed at the top */}
//       <div className="relative z-30 pt-4">
//         <Marquee />
//       </div>

//       <main className="relative z-25 flex flex-col items-center px-6 py-8 md:px-24 w-full max-w-6xl mx-auto">
//         <div className="flex flex-col md:flex-row items-center gap-16 w-full">
//           <div className="flex-1 space-y-6 text-center lg:text-left">
//             <h2 className="text-5xl md:text-6xl font-normal font-[MuseoModerno]">ABOUT US</h2>
//             <p className="text-gray-300 leading-relaxed text-lg max-w-lg mx-auto font-['Nunito',sans-serif] lg:mx-0">
//               Braghu is an innovative IT startup building scalable digital solutions, 
//               delivering cutting-edge software engineering services, and empowering 
//               businesses through next-gen tech transformation.
//             </p>
//             <p className="text-gray-300 leading-relaxed text-lg max-w-lg mx-auto font-['Nunito',sans-serif] lg:mx-0">
//               Our dedicated team of engineers and strategists focuses on turning complex challenges into seamless, high-performance applications tailored to accelerate your modern business growth.
//             </p>
            
//             <Link
//               to="/aboutdetails"
//               className="group relative inline-flex items-center justify-center bg-white text-[#2032B8] font-bold py-4 px-10 rounded-full shadow-[0_10px_35px_rgba(0,0,0,0.25)] transition-colors duration-300 hover:text-white overflow-hidden cursor-pointer tracking-wide mx-auto mt-7 lg:mx-0 no-underline"
//             >
//               <div className="absolute inset-0 transition-[clip-path] duration-700 ease-out [clip-path:circle(0%_at_0%_50%)] group-hover:[clip-path:circle(150%_at_0%_50%)] bg-gradient-to-r from-[#6d28d9] to-[#9333ea]" />
//               <span className="relative z-10 text-base whitespace-nowrap font-['Nunito',sans-serif]">Uncover Our Story</span>
//             </Link>
//           </div>

//           <div className="relative w-[320px] h-[320px] md:w-[420px] md:h-[420px] flex items-center justify-center flex-shrink-0">
//             <div className="absolute w-40 h-40 md:w-56 md:h-56 bg-[#6322b5] rounded-full " />
//             <div className="absolute inset-0 z-10">
//               <OrbitBubble delay="0s" radius="160px" label="1K+" sub="Clients Satisfied" size="w-28 h-28 md:w-36 md:h-36" />
//               <OrbitBubble delay="-10s" radius="160px" label="10+" sub="Projects Completed" size="w-28 h-28 md:w-36 md:h-36" />
//               <OrbitBubble delay="-20s" radius="160px" label="10+" sub="Domains Offered" size="w-28 h-28 md:w-36 md:h-36" />
//               <OrbitBubble delay="-5s" radius="120px" size="w-8 h-8" isSmall />
//               <OrbitBubble delay="-15s" radius="140px" size="w-10 h-10" isSmall />
//             </div>
//           </div>
//         </div>

//         {/* Updated IT Startup Section with Float/Pulse Animations */}
//         <div className="w-full mt-28 flex flex-col items-center text-center">
//           <h2 className="text-4xl md:text-5xl tracking-tight mb-4 font-[MuseoModerno]">
//             Trusted by Innovators <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-500">Everywhere</span>
//           </h2>
          
//           <p className="text-gray-400 max-w-2xl text-base md:text-lg mb-16 font-['Nunito',sans-serif]">
//             Braghu has engineered robust digital products and enterprise solutions across industries, accelerating growth through scalable architecture and agile execution.
//           </p>

//           <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 w-full">
//             <div className="bg-white/[0.03] border border-white/10 rounded-3xl p-8 backdrop-blur-xl flex flex-col items-center justify-center shadow-xl hover:border-purple-500/50 transition-all duration-500 transform hover:-translate-y-2 animate-bounce-slow">
//               <span className="text-3xl md:text-4xl font-black text-white mb-2 tracking-tight">100+</span>
//               <span className="text-xs md:text-sm font-bold tracking-widest text-gray-400 uppercase font-['Nunito',sans-serif]">OPEN PULL REQUESTS</span>
//             </div>

//             <div className="bg-white/[0.03] border border-white/10 rounded-3xl p-8 backdrop-blur-xl flex flex-col items-center justify-center shadow-xl hover:border-purple-500/50 transition-all duration-500 transform hover:-translate-y-2 animate-bounce-delayed">
//               <span className="text-3xl md:text-4xl font-black text-white mb-2 tracking-tight">99.9%</span>
//               <span className="text-xs md:text-sm font-bold tracking-widest text-gray-400 uppercase font-['Nunito',sans-serif]">Client Uptime</span>
//             </div>

//             <div className="bg-white/[0.03] border border-white/10 rounded-3xl p-8 backdrop-blur-xl flex flex-col items-center justify-center shadow-xl hover:border-purple-500/50 transition-all duration-500 transform hover:-translate-y-2 animate-bounce-slow">
//               <span className="text-3xl md:text-4xl font-black text-white mb-2 tracking-tight">3+ PB</span>
//               <span className="text-xs md:text-sm font-bold tracking-widest text-gray-400 uppercase font-['Nunito',sans-serif]">TOTAL DATA MANAGED</span>
//             </div>

//             <div className="bg-white/[0.03] border border-white/10 rounded-3xl p-8 backdrop-blur-xl flex flex-col items-center justify-center shadow-xl hover:border-purple-500/50 transition-all duration-500 transform hover:-translate-y-2 animate-bounce-delayed">
//               <span className="text-3xl md:text-4xl font-black text-white mb-2 tracking-tight">99.99%</span>
//               <span className="text-xs md:text-sm font-bold tracking-widest text-gray-400 uppercase font-['Nunito',sans-serif]">SERVICE UPTIME</span>
//             </div>
//           </div>
//         </div>
//       </main>

//       <style jsx global>{`
//         @import url('https://fonts.googleapis.com/css2?family=Josefin+Sans:wght@300;400;600;700&family=Nunito:wght@400;600;700;800&family=Work+Sans:wght@400;600;700;900&display=swap');

//         @keyframes orbitInOut {
//           0% { transform: rotate(0deg) translateX(var(--r)) rotate(0deg); opacity: 1; }
//           25% { transform: rotate(90deg) translateX(calc(var(--r) * 0.2)) rotate(-90deg); opacity: 0.8; }
//           50% { transform: rotate(180deg) translateX(var(--r)) rotate(-180deg); opacity: 1; }
//           75% { transform: rotate(270deg) translateX(calc(var(--r) * 0.2)) rotate(-270deg); opacity: 0.8; }
//           100% { transform: rotate(360deg) translateX(var(--r)) rotate(-360deg); opacity: 1; }
//         }
//         @keyframes floatSlow {
//           0%, 100% { transform: translateY(0px); }
//           50% { transform: translateY(-8px); }
//         }
//         .animate-orbit-dynamic { animation: orbitInOut 25s linear infinite; }
//         .animate-bounce-slow { animation: floatSlow 4s ease-in-out infinite; }
//         .animate-bounce-delayed { animation: floatSlow 4s ease-in-out 2s infinite; }
//       `}</style>
//     </div>
//   );
// }

// const OrbitBubble = ({ delay, radius, label, sub, size, isSmall = false }) => (
//   <div
//     className={`absolute top-1/2 left-1/2 flex flex-col items-center justify-center rounded-full border border-white/35 backdrop-blur-xl bg-white/10 animate-orbit-dynamic shadow-xl ${size}`}
//     style={{ '--r': radius, animationDelay: delay, marginTop: '-64px', marginLeft: '-64px' }}
//   >
//     {!isSmall && (
//       <div className="flex flex-col items-center">
//         <span className="text-xl md:text-3xl font-bold text-white font-['Work_Sans',sans-serif]">{label}</span>
//         <span className="text-[7px] md:text-[9px] font-bold uppercase tracking-wider text-white/90 text-center px-1 font-['Nunito',sans-serif]">
//           {sub}
//         </span>
//       </div>
//     )}
//   </div>
// );


// import { Link } from "react-router-dom";

// const marqueeItems = [
//   "App Development",
//   "UI/UX Design",
//   "Data Science",
//   "Web Development",
//   "App Development",
//   "UI/UX Design",
//   "Data Science",
// ];

// // function Marquee() {
// //   return (
// //     <>
// //       <style>{`
// //         @keyframes marquee { 
// //           0% { transform: translateX(0%); } 
// //           100% { transform: translateX(-50%); } 
// //         }
// //         /* Slightly increased speed for mobile (2.2s) and desktop (3.2s) */
// //         .animate-marquee { 
// //           animation: marquee 2.2s linear infinite; 
// //         }
// //         @media (min-width: 768px) {
// //           .animate-marquee {
// //             animation-duration: 3.2s;
// //           }
// //         }
// //         /* Optional: Pause marquee on hover */
// //         .animate-marquee:hover {
// //           animation-play-state: paused;
// //         }
// //       `}</style>
// //       <div className="w-full relative -translate-y-1 -rotate-2 mb-8 overflow-hidden z-30">
// //         <div className="w-[120%] -translate-x-[5%] border-t-2 border-cyan-300/70 bg-gradient-to-r from-slate-50 to-white py-2 shadow-lg">
// //           <div className="flex animate-marquee whitespace-nowrap w-max">
// //             {[...marqueeItems, ...marqueeItems, ...marqueeItems].map((item, i) => (
// //               <span
// //                 key={i}
// //                 className="mx-4 flex items-center gap-4 text-sm font-medium tracking-wide text-blue-900"
// //               >
// //                 {item} <span className="text-blue-300">•</span>
// //               </span>
// //             ))}
// //           </div>
// //         </div>
// //       </div>
// //     </>
// //   );
// // }

// function Marquee() {
//   return (
//     <>
//       <style>{`
//         @keyframes marquee { 
//           0% { transform: translateX(0%); } 
//           100% { transform: translateX(-50%); } 
//         }
//         /* Increased speed for mobile (1.4s) and desktop (2s) */
//         .animate-marquee { 
//           animation: marquee 1.4s linear infinite; 
//         }
//         @media (min-width: 768px) {
//           .animate-marquee {
//             animation-duration: 2s;
//           }
//         }
//         /* Optional: Pause marquee on hover */
//         .animate-marquee:hover {
//           animation-play-state: paused;
//         }
//       `}</style>
//       <div className="w-full relative -translate-y-1 -rotate-2 mb-8 overflow-hidden z-30">
//         <div className="w-[120%] -translate-x-[5%] border-t-2 border-cyan-300/70 bg-gradient-to-r from-slate-50 to-white py-2 shadow-lg">
//           <div className="flex animate-marquee whitespace-nowrap w-max">
//             {[...marqueeItems, ...marqueeItems, ...marqueeItems].map((item, i) => (
//               <span
//                 key={i}
//                 className="mx-4 flex items-center gap-4 text-sm font-medium tracking-wide text-blue-900"
//               >
//                 {item} <span className="text-blue-300">•</span>
//               </span>
//             ))}
//           </div>
//         </div>
//       </div>
//     </>
//   );
// }

// export default function AboutUs() {
//   return (
//     <div className="relative min-h-screen w-full overflow-hidden bg-[#0a0a0a] font-['Work_Sans',sans-serif] text-white" id="about">
//       {/* Background */}
//       <div className="absolute inset-0 z-0">
//         <div
//           className="absolute inset-0 opacity-90"
//           style={{ background: "url('/aboutus/aboutus.png') center/cover no-repeat" }}
//         />
//       </div>

//       {/* Marquee placed at the top */}
//       <div className="relative z-30 pt-4">
//         <Marquee />
//       </div>

//       <main className="relative z-25 flex flex-col items-center px-6 py-8 md:px-24 w-full max-w-6xl mx-auto">
//         <div className="flex flex-col md:flex-row items-center gap-16 w-full">
//           <div className="flex-1 space-y-6 text-center lg:text-left">
//             <h2 className="text-5xl md:text-6xl font-normal font-[MuseoModerno]">ABOUT US</h2>
//             <p className="text-gray-300 leading-relaxed text-lg max-w-lg mx-auto font-['Nunito',sans-serif] lg:mx-0">
//               Braghu is an innovative IT startup building scalable digital solutions, 
//               delivering cutting-edge software engineering services, and empowering 
//               businesses through next-gen tech transformation.
//             </p>
//             <p className="text-gray-300 leading-relaxed text-lg max-w-lg mx-auto font-['Nunito',sans-serif] lg:mx-0">
//               Our dedicated team of engineers and strategists focuses on turning complex challenges into seamless, high-performance applications tailored to accelerate your modern business growth.
//             </p>
            
//             <Link
//               to="/aboutdetails"
//               className="group relative inline-flex items-center justify-center bg-white text-[#2032B8] font-bold py-4 px-10 rounded-full shadow-[0_10px_35px_rgba(0,0,0,0.25)] transition-colors duration-300 hover:text-white overflow-hidden cursor-pointer tracking-wide mx-auto mt-7 lg:mx-0 no-underline"
//             >
//               <div className="absolute inset-0 transition-[clip-path] duration-700 ease-out [clip-path:circle(0%_at_0%_50%)] group-hover:[clip-path:circle(150%_at_0%_50%)] bg-gradient-to-r from-[#6d28d9] to-[#9333ea]" />
//               <span className="relative z-10 text-base whitespace-nowrap font-['Nunito',sans-serif]">Uncover Our Story</span>
//             </Link>
//           </div>

//           <div className="relative w-[320px] h-[320px] md:w-[420px] md:h-[420px] flex items-center justify-center flex-shrink-0">
//             <div className="absolute w-40 h-40 md:w-56 md:h-56 bg-[#6322b5] rounded-full " />
//             <div className="absolute inset-0 z-10">
//               <OrbitBubble delay="0s" radius="160px" label="1K+" sub="Clients Satisfied" size="w-28 h-28 md:w-36 md:h-36" />
//               <OrbitBubble delay="-10s" radius="160px" label="10+" sub="Projects Completed" size="w-28 h-28 md:w-36 md:h-36" />
//               <OrbitBubble delay="-20s" radius="160px" label="10+" sub="Domains Offered" size="w-28 h-28 md:w-36 md:h-36" />
//               <OrbitBubble delay="-5s" radius="120px" size="w-8 h-8" isSmall />
//               <OrbitBubble delay="-15s" radius="140px" size="w-10 h-10" isSmall />
//             </div>
//           </div>
//         </div>

//         {/* Updated IT Startup Section with Float/Pulse Animations */}
//         <div className="w-full mt-28 flex flex-col items-center text-center">
//           <h2 className="text-4xl md:text-5xl tracking-tight mb-4 font-[MuseoModerno]">
//             Trusted by Innovators <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-500">Everywhere</span>
//           </h2>
          
//           <p className="text-gray-400 max-w-2xl text-base md:text-lg mb-16 font-['Nunito',sans-serif]">
//             Braghu has engineered robust digital products and enterprise solutions across industries, accelerating growth through scalable architecture and agile execution.
//           </p>

//           <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 w-full">
//             <div className="bg-white/[0.03] border border-white/10 rounded-3xl p-8 backdrop-blur-xl flex flex-col items-center justify-center shadow-xl hover:border-purple-500/50 transition-all duration-500 transform hover:-translate-y-2 animate-bounce-slow">
//               <span className="text-3xl md:text-4xl font-black text-white mb-2 tracking-tight">100+</span>
//               <span className="text-xs md:text-sm font-bold tracking-widest text-gray-400 uppercase font-['Nunito',sans-serif]">OPEN PULL REQUESTS</span>
//             </div>

//             <div className="bg-white/[0.03] border border-white/10 rounded-3xl p-8 backdrop-blur-xl flex flex-col items-center justify-center shadow-xl hover:border-purple-500/50 transition-all duration-500 transform hover:-translate-y-2 animate-bounce-delayed">
//               <span className="text-3xl md:text-4xl font-black text-white mb-2 tracking-tight">99.9%</span>
//               <span className="text-xs md:text-sm font-bold tracking-widest text-gray-400 uppercase font-['Nunito',sans-serif]">Client Uptime</span>
//             </div>

//             <div className="bg-white/[0.03] border border-white/10 rounded-3xl p-8 backdrop-blur-xl flex flex-col items-center justify-center shadow-xl hover:border-purple-500/50 transition-all duration-500 transform hover:-translate-y-2 animate-bounce-slow">
//               <span className="text-3xl md:text-4xl font-black text-white mb-2 tracking-tight">3+ PB</span>
//               <span className="text-xs md:text-sm font-bold tracking-widest text-gray-400 uppercase font-['Nunito',sans-serif]">TOTAL DATA MANAGED</span>
//             </div>

//             <div className="bg-white/[0.03] border border-white/10 rounded-3xl p-8 backdrop-blur-xl flex flex-col items-center justify-center shadow-xl hover:border-purple-500/50 transition-all duration-500 transform hover:-translate-y-2 animate-bounce-delayed">
//               <span className="text-3xl md:text-4xl font-black text-white mb-2 tracking-tight">99.99%</span>
//               <span className="text-xs md:text-sm font-bold tracking-widest text-gray-400 uppercase font-['Nunito',sans-serif]">SERVICE UPTIME</span>
//             </div>
//           </div>
//         </div>
//       </main>

//       <style jsx global>{`
//         @import url('https://fonts.googleapis.com/css2?family=Josefin+Sans:wght@300;400;600;700&family=Nunito:wght@400;600;700;800&family=Work+Sans:wght@400;600;700;900&display=swap');

//         @keyframes orbitInOut {
//           0% { transform: rotate(0deg) translateX(var(--r)) rotate(0deg); opacity: 1; }
//           25% { transform: rotate(90deg) translateX(calc(var(--r) * 0.2)) rotate(-90deg); opacity: 0.8; }
//           50% { transform: rotate(180deg) translateX(var(--r)) rotate(-180deg); opacity: 1; }
//           75% { transform: rotate(270deg) translateX(calc(var(--r) * 0.2)) rotate(-270deg); opacity: 0.8; }
//           100% { transform: rotate(360deg) translateX(var(--r)) rotate(-360deg); opacity: 1; }
//         }
//         @keyframes floatSlow {
//           0%, 100% { transform: translateY(0px); }
//           50% { transform: translateY(-8px); }
//         }
//         .animate-orbit-dynamic { animation: orbitInOut 25s linear infinite; }
//         .animate-bounce-slow { animation: floatSlow 4s ease-in-out infinite; }
//         .animate-bounce-delayed { animation: floatSlow 4s ease-in-out 2s infinite; }
//       `}</style>
//     </div>
//   );
// }

// const OrbitBubble = ({ delay, radius, label, sub, size, isSmall = false }) => (
//   <div
//     className={`absolute top-1/2 left-1/2 flex flex-col items-center justify-center rounded-full border border-white/35 backdrop-blur-xl bg-white/10 animate-orbit-dynamic shadow-xl ${size}`}
//     style={{ '--r': radius, animationDelay: delay, marginTop: '-64px', marginLeft: '-64px' }}
//   >
//     {!isSmall && (
//       <div className="flex flex-col items-center">
//         <span className="text-xl md:text-3xl font-bold text-white font-['Work_Sans',sans-serif]">{label}</span>
//         <span className="text-[7px] md:text-[9px] font-bold uppercase tracking-wider text-white/90 text-center px-1 font-['Nunito',sans-serif]">
//           {sub}
//         </span>
//       </div>
//     )}
//   </div>
// );

import { Link } from "react-router-dom";

const marqueeItems = [
  "App Development",
  "UI/UX Design",
  "Data Science",
  "Web Development",
  "App Development",
  "UI/UX Design",
  "Data Science",
];

function Marquee() {
  return (
    <>
      <style>{`
        @keyframes marquee { 
          0% { transform: translateX(0%); } 
          100% { transform: translateX(-50%); } 
        }
        /* Increased duration to a stable window (e.g., 10s-15s) while duplicating items more, 
           OR use a clean CSS scroll approach for true high speed without stuttering. 
           Let's use a reliable 12s duration looping through a triple-duplicated array. */
        .animate-marquee { 
          display: flex;
          width: max-content;
          animation: marquee 12s linear infinite; 
        }
        .animate-marquee:hover {
          animation-play-state: paused;
        }
      `}</style>
      <div className="w-full relative -translate-y-1 -rotate-2 mb-8 overflow-hidden z-30">
        <div className="w-[120%] -translate-x-[5%] border-t-2 border-cyan-300/70 bg-gradient-to-r from-slate-50 to-white py-2 shadow-lg">
          <div className="overflow-hidden whitespace-nowrap">
            <div className="animate-marquee">
              {[...marqueeItems, ...marqueeItems, ...marqueeItems, ...marqueeItems].map((item, i) => (
                <span
                  key={i}
                  className="mx-4 flex items-center gap-4 text-sm font-medium tracking-wide text-blue-900 inline-flex"
                >
                  {item} <span className="text-blue-300">•</span>
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default function AboutUs() {
  return (
    <div className="relative min-h-screen w-full overflow-hidden bg-[#0a0a0a] font-['Work_Sans',sans-serif] text-white" id="about">
      {/* Background */}
      <div className="absolute inset-0 z-0">
        <div
          className="absolute inset-0 opacity-90"
          style={{ background: "url('/aboutus/aboutus.png') center/cover no-repeat" }}
        />
      </div>

      {/* Marquee placed at the top */}
      <div className="relative z-30 pt-4">
        <Marquee />
      </div>

      <main className="relative z-25 flex flex-col items-center px-6 py-8 md:px-24 w-full max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row items-center gap-16 w-full">
          <div className="flex-1 space-y-6 text-center lg:text-left">
            <h2 className="text-5xl md:text-6xl font-normal font-[MuseoModerno]">ABOUT US</h2>
            <p className="text-gray-300 leading-relaxed text-lg max-w-lg mx-auto font-['Nunito',sans-serif] lg:mx-0">
              Braghu is an innovative IT startup building scalable digital solutions, 
              delivering cutting-edge software engineering services, and empowering 
              businesses through next-gen tech transformation.
            </p>
            <p className="text-gray-300 leading-relaxed text-lg max-w-lg mx-auto font-['Nunito',sans-serif] lg:mx-0">
              Our dedicated team of engineers and strategists focuses on turning complex challenges into seamless, high-performance applications tailored to accelerate your modern business growth.
            </p>
            
            <Link
              to="/aboutdetails"
              className="group relative inline-flex items-center justify-center bg-white text-[#2032B8] font-bold py-4 px-10 rounded-full shadow-[0_10px_35px_rgba(0,0,0,0.25)] transition-colors duration-300 hover:text-white overflow-hidden cursor-pointer tracking-wide mx-auto mt-7 lg:mx-0 no-underline"
            >
              <div className="absolute inset-0 transition-[clip-path] duration-700 ease-out [clip-path:circle(0%_at_0%_50%)] group-hover:[clip-path:circle(150%_at_0%_50%)] bg-gradient-to-r from-[#6d28d9] to-[#9333ea]" />
              <span className="relative z-10 text-base whitespace-nowrap font-['Nunito',sans-serif]">Uncover Our Story</span>
            </Link>
          </div>

          <div className="relative w-[320px] h-[320px] md:w-[420px] md:h-[420px] flex items-center justify-center flex-shrink-0">
            <div className="absolute w-40 h-40 md:w-56 md:h-56 bg-[#6322b5] rounded-full " />
            <div className="absolute inset-0 z-10">
              <OrbitBubble delay="0s" radius="160px" label="1K+" sub="Clients Satisfied" size="w-28 h-28 md:w-36 md:h-36" />
              <OrbitBubble delay="-10s" radius="160px" label="10+" sub="Projects Completed" size="w-28 h-28 md:w-36 md:h-36" />
              <OrbitBubble delay="-20s" radius="160px" label="10+" sub="Domains Offered" size="w-28 h-28 md:w-36 md:h-36" />
              <OrbitBubble delay="-5s" radius="120px" size="w-8 h-8" isSmall />
              <OrbitBubble delay="-15s" radius="140px" size="w-10 h-10" isSmall />
            </div>
          </div>
        </div>

        {/* Updated IT Startup Section with Float/Pulse Animations */}
        <div className="w-full mt-28 flex flex-col items-center text-center">
          <h2 className="text-4xl md:text-5xl tracking-tight mb-4 font-[MuseoModerno]">
            Trusted by Innovators <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-500">Everywhere</span>
          </h2>
          
          <p className="text-gray-400 max-w-2xl text-base md:text-lg mb-16 font-['Nunito',sans-serif]">
            Braghu has engineered robust digital products and enterprise solutions across industries, accelerating growth through scalable architecture and agile execution.
          </p>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 w-full">
            <div className="bg-white/[0.03] border border-white/10 rounded-3xl p-8 backdrop-blur-xl flex flex-col items-center justify-center shadow-xl hover:border-purple-500/50 transition-all duration-500 transform hover:-translate-y-2 animate-bounce-slow">
              <span className="text-3xl md:text-4xl font-black text-white mb-2 tracking-tight">100+</span>
              <span className="text-xs md:text-sm font-bold tracking-widest text-gray-400 uppercase font-['Nunito',sans-serif]">OPEN PULL REQUESTS</span>
            </div>

            <div className="bg-white/[0.03] border border-white/10 rounded-3xl p-8 backdrop-blur-xl flex flex-col items-center justify-center shadow-xl hover:border-purple-500/50 transition-all duration-500 transform hover:-translate-y-2 animate-bounce-delayed">
              <span className="text-3xl md:text-4xl font-black text-white mb-2 tracking-tight">99.9%</span>
              <span className="text-xs md:text-sm font-bold tracking-widest text-gray-400 uppercase font-['Nunito',sans-serif]">Client Uptime</span>
            </div>

            <div className="bg-white/[0.03] border border-white/10 rounded-3xl p-8 backdrop-blur-xl flex flex-col items-center justify-center shadow-xl hover:border-purple-500/50 transition-all duration-500 transform hover:-translate-y-2 animate-bounce-slow">
              <span className="text-3xl md:text-4xl font-black text-white mb-2 tracking-tight">3+ PB</span>
              <span className="text-xs md:text-sm font-bold tracking-widest text-gray-400 uppercase font-['Nunito',sans-serif]">TOTAL DATA MANAGED</span>
            </div>

            <div className="bg-white/[0.03] border border-white/10 rounded-3xl p-8 backdrop-blur-xl flex flex-col items-center justify-center shadow-xl hover:border-purple-500/50 transition-all duration-500 transform hover:-translate-y-2 animate-bounce-delayed">
              <span className="text-3xl md:text-4xl font-black text-white mb-2 tracking-tight">99.99%</span>
              <span className="text-xs md:text-sm font-bold tracking-widest text-gray-400 uppercase font-['Nunito',sans-serif]">SERVICE UPTIME</span>
            </div>
          </div>
        </div>
      </main>

      <style jsx global>{`
        @import url('https://fonts.googleapis.com/css2?family=Josefin+Sans:wght@300;400;600;700&family=Nunito:wght@400;600;700;800&family=Work+Sans:wght@400;600;700;900&display=swap');

        @keyframes orbitInOut {
          0% { transform: rotate(0deg) translateX(var(--r)) rotate(0deg); opacity: 1; }
          25% { transform: rotate(90deg) translateX(calc(var(--r) * 0.2)) rotate(-90deg); opacity: 0.8; }
          50% { transform: rotate(180deg) translateX(var(--r)) rotate(-180deg); opacity: 1; }
          75% { transform: rotate(270deg) translateX(calc(var(--r) * 0.2)) rotate(-270deg); opacity: 0.8; }
          100% { transform: rotate(360deg) translateX(var(--r)) rotate(-360deg); opacity: 1; }
        }
        @keyframes floatSlow {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-8px); }
        }
        .animate-orbit-dynamic { animation: orbitInOut 25s linear infinite; }
        .animate-bounce-slow { animation: floatSlow 4s ease-in-out infinite; }
        .animate-bounce-delayed { animation: floatSlow 4s ease-in-out 2s infinite; }
      `}</style>
    </div>
  );
}

const OrbitBubble = ({ delay, radius, label, sub, size, isSmall = false }) => (
  <div
    className={`absolute top-1/2 left-1/2 flex flex-col items-center justify-center rounded-full border border-white/35 backdrop-blur-xl bg-white/10 animate-orbit-dynamic shadow-xl ${size}`}
    style={{ '--r': radius, animationDelay: delay, marginTop: '-64px', marginLeft: '-64px' }}
  >
    {!isSmall && (
      <div className="flex flex-col items-center">
        <span className="text-xl md:text-3xl font-bold text-white font-['Work_Sans',sans-serif]">{label}</span>
        <span className="text-[7px] md:text-[9px] font-bold uppercase tracking-wider text-white/90 text-center px-1 font-['Nunito',sans-serif]">
          {sub}
        </span>
      </div>
    )}
  </div>
);
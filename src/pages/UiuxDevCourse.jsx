// import { useState, useEffect } from "react";

// const learningTracks = [
//   {
//     id: 1,
//     level: "BEGINNER",
//     badgeColor: "bg-cyan-500/10 text-cyan-400 border-cyan-500/20",
//     duration: "1 Month",
//     focus: "Visual focus: Color theory, Typography & Iconography",
//     projects: "4-6 Projects",
//   },
//   {
//     id: 2,
//     level: "INTERMEDIATE",
//     badgeColor: "bg-amber-500/10 text-amber-400 border-amber-500/20",
//     duration: "6 Weeks",
//     focus: "UX focus: User Personas, Empathy Maps & Wireframing",
//     projects: "6-8 Projects",
//   },
//   {
//     id: 3,
//     level: "ADVANCED",
//     badgeColor: "bg-purple-500/10 text-purple-400 border-purple-500/20",
//     duration: "2 Months",
//     focus: "Prototype focus: Smart Animate, Components & Auto-Layout.",
//     projects: "8-12 Projects",
//   },
//   {
//     id: 4,
//     level: "PRO SPECIALIZATION",
//     badgeColor: "bg-rose-500/10 text-rose-400 border-rose-500/20",
//     duration: "3-4 Months",
//     focus: "MERN focus: Case Studies, Design Systems & Handoffs.",
//     projects: "12-15 Projects",
//   },
// ];

// const highlights = [
//   {
//     id: 1,
//     title: "Duration",
//     value: "Flexible Options",
//     icon: (
//       <svg
//         className="w-6 h-6 text-blue-400"
//         fill="none"
//         stroke="currentColor"
//         viewBox="0 0 24 24"
//       >
//         <path
//           strokeLinecap="round"
//           strokeLinejoin="round"
//           strokeWidth={2}
//           d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
//         />
//       </svg>
//     ),
//     bgColor: "bg-blue-500/10",
//     borderColor: "border-blue-500/20",
//   },
//   {
//     id: 2,
//     title: "Mode",
//     value: "Online / Self-paced / Live Classes",
//     icon: (
//       <svg
//         className="w-6 h-6 text-green-400"
//         fill="none"
//         stroke="currentColor"
//         viewBox="0 0 24 24"
//       >
//         <path
//           strokeLinecap="round"
//           strokeLinejoin="round"
//           strokeWidth={2}
//           d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
//         />
//       </svg>
//     ),
//     bgColor: "bg-green-500/10",
//     borderColor: "border-green-500/20",
//   },
//   {
//     id: 3,
//     title: "Projects",
//     value: "10+ Hands-on Projects",
//     icon: (
//       <svg
//         className="w-6 h-6 text-purple-400"
//         fill="none"
//         stroke="currentColor"
//         viewBox="0 0 24 24"
//       >
//         <path
//           strokeLinecap="round"
//           strokeLinejoin="round"
//           strokeWidth={2}
//           d="M3 7v10a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-6l-2-2H5a2 2 0 00-2 2z"
//         />
//       </svg>
//     ),
//     bgColor: "bg-purple-500/10",
//     borderColor: "border-purple-500/20",
//   },
//   {
//     id: 4,
//     title: "Certification",
//     value: "Yes (Industry Recognized)",
//     icon: (
//       <svg
//         className="w-6 h-6 text-orange-400"
//         fill="none"
//         stroke="currentColor"
//         viewBox="0 0 24 24"
//       >
//         <path
//           strokeLinecap="round"
//           strokeLinejoin="round"
//           strokeWidth={2}
//           d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
//         />
//       </svg>
//     ),
//     bgColor: "bg-orange-500/10",
//     borderColor: "border-orange-500/20",
//   },
// ];

// export default function UiuxDevCourse() {
//   const [highlightIndex, setHighlightIndex] = useState(0);
//   const [trackIndex, setTrackIndex] = useState(0);

//   // Slider 1: Moves Left infinitely
//   useEffect(() => {
//     const timer = setInterval(() => {
//       setHighlightIndex((prev) => (prev + 1) % highlights.length);
//     }, 3000);
//     return () => clearInterval(timer);
//   }, []);

//   // Slider 2: Moves Right infinitely (using reverse calculation or starting offset loop)
//   useEffect(() => {
//     const timer = setInterval(() => {
//       setTrackIndex(
//         (prev) => (prev - 1 + learningTracks.length) % learningTracks.length,
//       );
//     }, 3000);
//     return () => clearInterval(timer);
//   }, []);

//   // Duplicate arrays to create a seamless infinite loop visual track
//   const extendedHighlights = [...highlights, ...highlights];
//   const extendedTracks = [...learningTracks, ...learningTracks];

//   return (
//     <div className="w-full bg-[#070b19] text-gray-300 font-sans min-h-screen">
//       {/* SECTION 1: HERO SECTION */}
//       <section className="w-full py-20 px-6 md:px-16 border-b border-blue-950">
//         <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
//           <div className="space-y-6">
//             <div className="inline-flex items-center gap-2 bg-blue-950/60 border border-blue-800/55 px-4 py-1.5 rounded-full text-xs text-blue-400 font-medium">
//               <span>🏆</span> #1 Rated Ui Ux Development Bootcamp in 2026
//             </div>
//             <h1 className="text-4xl md:text-5xl font-extrabold text-white tracking-wide leading-tight">
//               Best Ui Ux Development Course
//             </h1>
//             <p className="text-gray-400 text-base leading-relaxed">
//               Kickstart your career with our comprehensive Ui Ux Development
//               program! Master Figma, design, wireframe, Canva,and modern
//               full-stack workflows with hands-on projects and expert mentorship.
//             </p>
//             <div className="flex flex-wrap items-center gap-4 pt-4">
//               <button className="px-8 py-3.5 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white font-medium text-sm rounded-full shadow-lg transition-all duration-300 cursor-pointer flex items-center gap-2">
//                 Join Today <span>→</span>
//               </button>
//               {/* <button className="px-8 py-3.5 bg-transparent border border-gray-700 hover:border-gray-500 text-white font-medium text-sm rounded-full transition-all duration-300 cursor-pointer flex items-center gap-2">
//                 View Curriculum 💻
//               </button> */}
//             </div>
//           </div>

//           <div className="relative flex justify-center">
//             {/* <div className="w-full max-w-lg bg-black/30 border border-white/10 rounded-2xl p-8 backdrop-blur-md shadow-2xl flex flex-col items-center justify-center text-center space-y-4"> */}
//             {/* <div className="w-20 h-20 rounded-full bg-blue-600/20 border border-blue-500/30 flex items-center justify-center"> */}
//             {/* <svg className="w-10 h-10 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                   <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
//                 </svg>
//               </div>
//               <h3 className="text-xl font-bold text-white">Full-Stack Web Engineering</h3>
//               <p className="text-sm text-gray-400">Build scalable web applications from scratch and deploy them like a pro.</p> */}

//             {/* <img src="/pro/web development.gif" className="w-[100%]"/> */}
//             <svg
//               xmlns="http://www.w3.org/2000/svg"
//               viewBox="0 0 500 500"
//               width="100%"
//               height="100%"
//             >
//               <path
//                 d="M100 400 C60 400 50 300 80 230 C110 160 130 180 160 140 C190 100 240 80 280 110 C320 140 350 100 400 150 C450 200 440 320 410 370 C380 420 320 400 280 405 C240 410 140 400 100 400 Z"
//                 fill="#EBF0FF"
//               />

//               <rect
//                 x="60"
//                 y="408"
//                 width="380"
//                 height="4"
//                 rx="2"
//                 fill="#CBD5E1"
//               />

//               <path
//                 d="M180 400 C180 340 210 320 250 320 C290 320 320 340 320 400 Z"
//                 fill="#3B82F6"
//               />

//               <circle cx="250" cy="270" r="45" fill="#FFD1C1" />

//               <circle cx="205" cy="275" r="8" fill="#FFD1C1" />
//               <circle cx="295" cy="275" r="8" fill="#FFD1C1" />

//               <path
//                 d="M210 250 C210 210 250 190 280 210 C300 220 305 250 305 270 C290 250 270 230 250 235 C230 240 215 250 210 250 Z"
//                 fill="#8B4513"
//               />

//               <rect
//                 x="175"
//                 y="320"
//                 width="150"
//                 height="90"
//                 rx="6"
//                 fill="#1E3A8A"
//               />
//               <rect
//                 x="190"
//                 y="335"
//                 width="120"
//                 height="65"
//                 rx="2"
//                 fill="#3B82F6"
//               />
//               <circle cx="250" cy="365" r="6" fill="#93C5FD" />

//               <g transform="translate(140, 210)">
//                 <rect width="60" height="40" rx="6" fill="#2563EB" />
//                 <text
//                   x="30"
//                   y="26"
//                   fill="#FFFFFF"
//                   font-family="Arial, sans-serif"
//                   font-weight="bold"
//                   font-size="14"
//                   text-anchor="middle"
//                 >
//                   HTML
//                 </text>
//               </g>

//               <g transform="translate(260, 160)">
//                 <rect width="50" height="35" rx="4" fill="#EF4444" />
//                 <text
//                   x="25"
//                   y="23"
//                   fill="#FFFFFF"
//                   font-family="Arial, sans-serif"
//                   font-weight="bold"
//                   font-size="14"
//                   text-anchor="middle"
//                 >
//                   CSS
//                 </text>
//               </g>

//               <g transform="translate(100, 310)">
//                 <rect width="55" height="40" rx="4" fill="#10B981" />
//                 <text
//                   x="27"
//                   y="26"
//                   fill="#FFFFFF"
//                   font-family="Arial, sans-serif"
//                   font-weight="bold"
//                   font-size="14"
//                   text-anchor="middle"
//                 >
//                   JS
//                 </text>
//               </g>

//               <g transform="translate(350, 330)">
//                 <rect width="55" height="35" rx="4" fill="#FBBF24" />
//                 <text
//                   x="27"
//                   y="23"
//                   fill="#FFFFFF"
//                   font-family="Arial, sans-serif"
//                   font-weight="bold"
//                   font-size="12"
//                   text-anchor="middle"
//                 >
//                   CODE
//                 </text>
//               </g>

//               <g transform="translate(225, 110)">
//                 <circle cx="25" cy="25" r="25" fill="#FFFFFF" />
//                 <path d="M25 25 L40 10 A25 25 0 0 1 43 25 Z" fill="#EA4335" />
//                 <path d="M25 25 L43 25 A25 25 0 0 1 20 45 Z" fill="#FBBC05" />
//                 <path d="M25 25 L20 45 A25 25 0 0 1 10 15 Z" fill="#34A853" />
//                 <path d="M25 25 L10 15 A25 25 0 0 1 40 10 Z" fill="#4285F4" />
//                 <circle cx="25" cy="25" r="9" fill="#FFFFFF" />
//                 <circle cx="25" cy="25" r="5" fill="#4285F4" />
//               </g>

//               <g transform="translate(195, 230)">
//                 <text
//                   x="0"
//                   y="20"
//                   fill="#2563EB"
//                   font-family="monospace"
//                   font-weight="bold"
//                   font-size="20"
//                 >
//                   &lt;/&gt;
//                 </text>
//               </g>

//               <g transform="translate(310, 220)">
//                 <rect
//                   width="65"
//                   height="80"
//                   rx="6"
//                   fill="#FFFFFF"
//                   stroke="#E2E8F0"
//                   stroke-width="2"
//                 />
//                 <rect
//                   x="8"
//                   y="10"
//                   width="49"
//                   height="8"
//                   rx="2"
//                   fill="#3B82F6"
//                 />
//                 <line
//                   x1="8"
//                   y1="28"
//                   x2="50"
//                   y2="28"
//                   stroke="#64748B"
//                   stroke-width="3"
//                   stroke-linecap="round"
//                 />
//                 <line
//                   x1="8"
//                   y1="38"
//                   x2="55"
//                   y2="38"
//                   stroke="#94A3B8"
//                   stroke-width="2"
//                   stroke-linecap="round"
//                 />
//                 <line
//                   x1="8"
//                   y1="46"
//                   x2="45"
//                   y2="46"
//                   stroke="#94A3B8"
//                   stroke-width="2"
//                   stroke-linecap="round"
//                 />
//                 <line
//                   x1="8"
//                   y1="54"
//                   x2="52"
//                   y2="54"
//                   stroke="#94A3B8"
//                   stroke-width="2"
//                   stroke-linecap="round"
//                 />
//                 <line
//                   x1="8"
//                   y1="62"
//                   x2="35"
//                   y2="62"
//                   stroke="#94A3B8"
//                   stroke-width="2"
//                   stroke-linecap="round"
//                 />
//               </g>

//               <g transform="translate(300, 140)">
//                 <rect width="60" height="45" rx="4" fill="#1E293B" />
//                 <rect x="8" y="8" width="44" height="6" rx="2" fill="#3B82F6" />
//                 <line
//                   x1="8"
//                   y1="20"
//                   x2="52"
//                   y2="20"
//                   stroke="#94A3B8"
//                   stroke-width="2"
//                   stroke-linecap="round"
//                 />
//                 <line
//                   x1="8"
//                   y1="26"
//                   x2="40"
//                   y2="26"
//                   stroke="#94A3B8"
//                   stroke-width="2"
//                   stroke-linecap="round"
//                 />
//                 <line
//                   x1="8"
//                   y1="32"
//                   x2="48"
//                   y2="32"
//                   stroke="#94A3B8"
//                   stroke-width="2"
//                   stroke-linecap="round"
//                 />
//               </g>
//             </svg>
//             {/* </div> */}
//           </div>
//         </div>
//       </section>

//       {/* SECTION 2: KEY HIGHLIGHTS (Scrolling Left) */}
//       <section className="w-full py-12 px-6 md:px-16 border-b border-blue-950 bg-[#060913]">
//         <div className="max-w-7xl mx-auto text-center space-y-8">
//           <h2 className="text-2xl md:text-3xl font-bold text-white tracking-wide">
//             Key Highlights
//           </h2>

//           <div className="w-full overflow-hidden">
//             <div
//               className="flex transition-transform duration-700 ease-in-out"
//               style={{
//                 transform: `translateX(-${highlightIndex * (100 / 3)}%)`,
//               }}
//             >
//               {extendedHighlights.map((item, idx) => (
//                 <div
//                   key={idx}
//                   className="w-full md:w-1/3 flex-shrink-0 px-3 box-border"
//                 >
//                   <div className="bg-[#0b1026] border border-blue-950 p-6 rounded-2xl shadow-lg flex flex-col items-center text-center space-y-4 h-full">
//                     <div
//                       className={`w-12 h-12 rounded-full ${item.bgColor} border ${item.borderColor} flex items-center justify-center`}
//                     >
//                       {item.icon}
//                     </div>
//                     <div>
//                       <h3 className="text-white font-bold text-base">
//                         {item.title}
//                       </h3>
//                       <p className="text-gray-400 text-sm mt-1">{item.value}</p>
//                     </div>
//                   </div>
//                 </div>
//               ))}
//             </div>
//           </div>
//         </div>
//       </section>

//       {/* SECTION 3: CAREER LEARNING TRACKS (Scrolling Right - Opposite Direction) */}
//       <section className="w-full py-20 px-6 md:px-16 border-b border-blue-950">
//         <div className="max-w-7xl mx-auto space-y-8">
//           <div className="flex items-center justify-center gap-3">
//             <span className="text-2xl">🚀</span>
//             <h2 className="text-3xl md:text-4xl font-bold text-white tracking-wide">
//               Career Learning Tracks
//             </h2>
//           </div>

//           <div className="w-full overflow-hidden">
//             <div
//               className="flex transition-transform duration-700 ease-in-out"
//               style={{ transform: `translateX(-${trackIndex * (100 / 3)}%)` }}
//             >
//               {extendedTracks.map((track, idx) => (
//                 <div
//                   key={idx}
//                   className="w-full md:w-1/3 flex-shrink-0 px-3 box-border"
//                 >
//                   <div className="bg-[#0b1026] border border-blue-950 rounded-2xl p-6 flex flex-col justify-between text-left shadow-xl h-full">
//                     <div>
//                       <span
//                         className={`inline-block px-3 py-1 rounded-full text-[10px] font-bold uppercase border mb-4 ${track.badgeColor}`}
//                       >
//                         {track.level}
//                       </span>
//                       <h3 className="text-white font-extrabold text-xl mb-2">
//                         {track.duration}
//                       </h3>
//                       <p className="text-gray-400 text-xs leading-relaxed mb-6">
//                         {track.focus}
//                       </p>
//                     </div>
//                     <div>
//                       <p className="text-emerald-400 text-xs font-semibold mb-4">
//                         {track.projects}
//                       </p>
//                       <button className="w-full py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-semibold text-xs transition-colors shadow-lg cursor-pointer">
//                         Enroll Now
//                       </button>
//                     </div>
//                   </div>
//                 </div>
//               ))}
//             </div>
//           </div>
//         </div>
//       </section>

//       {/* SECTION 4: COURSE OFFERINGS */}
//       <section className="w-full py-20 px-6 md:px-16">
//         <div className="max-w-7xl mx-auto space-y-12">
//           <div className="text-center space-y-3">
//             <h2 className="text-3xl md:text-4xl font-bold text-white tracking-wide">
//               Course Offering
//             </h2>
//             <p className="text-gray-400 text-sm">
//               Transform your career with our comprehensive tech education
//               program
//             </p>
//           </div>

//           <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
//             <div className="bg-[#0b1026] border border-blue-950 hover:border-blue-800/60 p-8 rounded-2xl shadow-lg transition-all duration-300 space-y-4">
//               <div className="w-12 h-12 rounded-full bg-green-500/10 border border-green-500/20 flex items-center justify-center text-green-400 text-xl">
//                 📁
//               </div>
//               <h3 className="text-white font-bold text-lg">
//                 Real-World Projects
//               </h3>
//               <p className="text-gray-400 text-sm leading-relaxed">
//                 Build production-grade web applications that showcase your
//                 frontend and backend expertise to top employers.
//               </p>
//             </div>

//             <div className="bg-[#0b1026] border border-blue-950 hover:border-blue-800/60 p-8 rounded-2xl shadow-lg transition-all duration-300 space-y-4">
//               <div className="w-12 h-12 rounded-full bg-yellow-500/10 border border-yellow-500/20 flex items-center justify-center text-yellow-400 text-xl">
//                 🏅
//               </div>
//               <h3 className="text-white font-bold text-lg">
//                 Skill-Based Assessments
//               </h3>
//               <p className="text-gray-400 text-sm leading-relaxed">
//                 Regular coding evaluations and quizzes to track your programming
//                 progress and pinpoint improvement areas.
//               </p>
//             </div>

//             <div className="bg-[#0b1026] border border-blue-950 hover:border-blue-800/60 p-8 rounded-2xl shadow-lg transition-all duration-300 space-y-4">
//               <div className="w-12 h-12 rounded-full bg-blue-500/10 border border-blue-500/20 flex items-center justify-center text-blue-400 text-xl">
//                 ⚡
//               </div>
//               <h3 className="text-white font-bold text-lg">Hands-on Coding</h3>
//               <p className="text-gray-400 text-sm leading-relaxed">
//                 Practice with real-world coding challenges and debugging
//                 sessions to master core problem-solving skills.
//               </p>
//             </div>
//           </div>
//         </div>
//       </section>
//     </div>
//   );
// }


// import { useState, useEffect } from "react";

// const learningTracks = [
//   {
//     id: 1,
//     level: "BEGINNER",
//     badgeColor: "bg-cyan-500/10 text-cyan-400 border-cyan-500/20",
//     duration: "1 Month",
//     focus: "Visual focus: Color theory, Typography & Iconography",
//     projects: "4-6 Projects",
//   },
//   {
//     id: 2,
//     level: "INTERMEDIATE",
//     badgeColor: "bg-amber-500/10 text-amber-400 border-amber-500/20",
//     duration: "6 Weeks",
//     focus: "UX focus: User Personas, Empathy Maps & Wireframing",
//     projects: "6-8 Projects",
//   },
//   {
//     id: 3,
//     level: "ADVANCED",
//     badgeColor: "bg-purple-500/10 text-purple-400 border-purple-500/20",
//     duration: "2 Months",
//     focus: "Prototype focus: Smart Animate, Components & Auto-Layout.",
//     projects: "8-12 Projects",
//   },
//   {
//     id: 4,
//     level: "PRO SPECIALIZATION",
//     badgeColor: "bg-rose-500/10 text-rose-400 border-rose-500/20",
//     duration: "3-4 Months",
//     focus: "MERN focus: Case Studies, Design Systems & Handoffs.",
//     projects: "12-15 Projects",
//   },
// ];

// const highlights = [
//   {
//     id: 1,
//     title: "Duration",
//     value: "Flexible Options",
//     icon: (
//       <svg
//         className="w-6 h-6 text-blue-400"
//         fill="none"
//         stroke="currentColor"
//         viewBox="0 0 24 24"
//       >
//         <path
//           strokeLinecap="round"
//           strokeLinejoin="round"
//           strokeWidth={2}
//           d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
//         />
//       </svg>
//     ),
//     bgColor: "bg-blue-500/10",
//     borderColor: "border-blue-500/20",
//   },
//   {
//     id: 2,
//     title: "Mode",
//     value: "Online / Self-paced / Live Classes",
//     icon: (
//       <svg
//         className="w-6 h-6 text-green-400"
//         fill="none"
//         stroke="currentColor"
//         viewBox="0 0 24 24"
//       >
//         <path
//           strokeLinecap="round"
//           strokeLinejoin="round"
//           strokeWidth={2}
//           d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
//         />
//       </svg>
//     ),
//     bgColor: "bg-green-500/10",
//     borderColor: "border-green-500/20",
//   },
//   {
//     id: 3,
//     title: "Projects",
//     value: "10+ Hands-on Projects",
//     icon: (
//       <svg
//         className="w-6 h-6 text-purple-400"
//         fill="none"
//         stroke="currentColor"
//         viewBox="0 0 24 24"
//       >
//         <path
//           strokeLinecap="round"
//           strokeLinejoin="round"
//           strokeWidth={2}
//           d="M3 7v10a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-6l-2-2H5a2 2 0 00-2 2z"
//         />
//       </svg>
//     ),
//     bgColor: "bg-purple-500/10",
//     borderColor: "border-purple-500/20",
//   },
//   {
//     id: 4,
//     title: "Certification",
//     value: "Yes (Industry Recognized)",
//     icon: (
//       <svg
//         className="w-6 h-6 text-orange-400"
//         fill="none"
//         stroke="currentColor"
//         viewBox="0 0 24 24"
//       >
//         <path
//           strokeLinecap="round"
//           strokeLinejoin="round"
//           strokeWidth={2}
//           d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
//         />
//       </svg>
//     ),
//     bgColor: "bg-orange-500/10",
//     borderColor: "border-orange-500/20",
//   },
// ];

// export default function UiuxDevCourse() {
//   // Scroll to top on component mount
//   useEffect(() => {
//     window.scrollTo({
//       top: 0,
//       left: 0,
//       behavior: "instant",
//     });
//   }, []);

//   const [highlightIndex, setHighlightIndex] = useState(0);
//   const [trackIndex, setTrackIndex] = useState(0);

//   // Slider 1: Moves Left infinitely
//   useEffect(() => {
//     const timer = setInterval(() => {
//       setHighlightIndex((prev) => (prev + 1) % highlights.length);
//     }, 3000);
//     return () => clearInterval(timer);
//   }, []);

//   // Slider 2: Moves Right infinitely
//   useEffect(() => {
//     const timer = setInterval(() => {
//       setTrackIndex(
//         (prev) => (prev - 1 + learningTracks.length) % learningTracks.length,
//       );
//     }, 3000);
//     return () => clearInterval(timer);
//   }, []);

//   // Duplicate arrays to create a seamless infinite loop visual track
//   const extendedHighlights = [...highlights, ...highlights];
//   const extendedTracks = [...learningTracks, ...learningTracks];

//   return (
//     <div className="w-full bg-[#070b19] text-gray-300 font-sans min-h-screen">
//       {/* SECTION 1: HERO SECTION */}
//       <section className="w-full py-20 px-6 md:px-16 border-b border-blue-950">
//         <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
//           <div className="space-y-6">
//             <div className="inline-flex items-center gap-2 bg-blue-950/60 border border-blue-800/55 px-4 py-1.5 rounded-full text-xs text-blue-400 font-medium">
//               <span>🏆</span> #1 Rated Ui Ux Development Bootcamp in 2026
//             </div>
//             <h1 className="text-4xl md:text-5xl font-extrabold text-white tracking-wide leading-tight">
//               Best Ui Ux Development Course
//             </h1>
//             <p className="text-gray-400 text-base leading-relaxed">
//               Kickstart your career with our comprehensive Ui Ux Development
//               program! Master Figma, design, wireframe, Canva, and modern
//               full-stack workflows with hands-on projects and expert mentorship.
//             </p>
//             <div className="flex flex-wrap items-center gap-4 pt-4">
//               <button className="px-8 py-3.5 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white font-medium text-sm rounded-full shadow-lg transition-all duration-300 cursor-pointer flex items-center gap-2">
//                 Join Today <span>→</span>
//               </button>
//             </div>
//           </div>

//           <div className="relative flex justify-center">
//             <svg
//               xmlns="http://www.w3.org/2000/svg"
//               viewBox="0 0 500 500"
//               width="100%"
//               height="100%"
//             >
//               <path
//                 d="M100 400 C60 400 50 300 80 230 C110 160 130 180 160 140 C190 100 240 80 280 110 C320 140 350 100 400 150 C450 200 440 320 410 370 C380 420 320 400 280 405 C240 410 140 400 100 400 Z"
//                 fill="#EBF0FF"
//               />

//               <rect
//                 x="60"
//                 y="408"
//                 width="380"
//                 height="4"
//                 rx="2"
//                 fill="#CBD5E1"
//               />

//               <path
//                 d="M180 400 C180 340 210 320 250 320 C290 320 320 340 320 400 Z"
//                 fill="#3B82F6"
//               />

//               <circle cx="250" cy="270" r="45" fill="#FFD1C1" />

//               <circle cx="205" cy="275" r="8" fill="#FFD1C1" />
//               <circle cx="295" cy="275" r="8" fill="#FFD1C1" />

//               <path
//                 d="M210 250 C210 210 250 190 280 210 C300 220 305 250 305 270 C290 250 270 230 250 235 C230 240 215 250 210 250 Z"
//                 fill="#8B4513"
//               />

//               <rect
//                 x="175"
//                 y="320"
//                 width="150"
//                 height="90"
//                 rx="6"
//                 fill="#1E3A8A"
//               />
//               <rect
//                 x="190"
//                 y="335"
//                 width="120"
//                 height="65"
//                 rx="2"
//                 fill="#3B82F6"
//               />
//               <circle cx="250" cy="365" r="6" fill="#93C5FD" />

//               <g transform="translate(140, 210)">
//                 <rect width="60" height="40" rx="6" fill="#2563EB" />
//                 <text
//                   x="30"
//                   y="26"
//                   fill="#FFFFFF"
//                   fontFamily="Arial, sans-serif"
//                   fontWeight="bold"
//                   fontSize="14"
//                   textAnchor="middle"
//                 >
//                   HTML
//                 </text>
//               </g>

//               <g transform="translate(260, 160)">
//                 <rect width="50" height="35" rx="4" fill="#EF4444" />
//                 <text
//                   x="25"
//                   y="23"
//                   fill="#FFFFFF"
//                   fontFamily="Arial, sans-serif"
//                   fontWeight="bold"
//                   fontSize="14"
//                   textAnchor="middle"
//                 >
//                   CSS
//                 </text>
//               </g>

//               <g transform="translate(100, 310)">
//                 <rect width="55" height="40" rx="4" fill="#10B981" />
//                 <text
//                   x="27"
//                   y="26"
//                   fill="#FFFFFF"
//                   fontFamily="Arial, sans-serif"
//                   fontWeight="bold"
//                   fontSize="14"
//                   textAnchor="middle"
//                 >
//                   JS
//                 </text>
//               </g>

//               <g transform="translate(350, 330)">
//                 <rect width="55" height="35" rx="4" fill="#FBBF24" />
//                 <text
//                   x="27"
//                   y="23"
//                   fill="#FFFFFF"
//                   fontFamily="Arial, sans-serif"
//                   fontWeight="bold"
//                   fontSize="12"
//                   textAnchor="middle"
//                 >
//                   CODE
//                 </text>
//               </g>

//               <g transform="translate(225, 110)">
//                 <circle cx="25" cy="25" r="25" fill="#FFFFFF" />
//                 <path d="M25 25 L40 10 A25 25 0 0 1 43 25 Z" fill="#EA4335" />
//                 <path d="M25 25 L43 25 A25 25 0 0 1 20 45 Z" fill="#FBBC05" />
//                 <path d="M25 25 L20 45 A25 25 0 0 1 10 15 Z" fill="#34A853" />
//                 <path d="M25 25 L10 15 A25 25 0 0 1 40 10 Z" fill="#4285F4" />
//                 <circle cx="25" cy="25" r="9" fill="#FFFFFF" />
//                 <circle cx="25" cy="25" r="5" fill="#4285F4" />
//               </g>

//               <g transform="translate(195, 230)">
//                 <text
//                   x="0"
//                   y="20"
//                   fill="#2563EB"
//                   fontFamily="monospace"
//                   fontWeight="bold"
//                   fontSize="20"
//                 >
//                   &lt;/&gt;
//                 </text>
//               </g>

//               <g transform="translate(310, 220)">
//                 <rect
//                   width="65"
//                   height="80"
//                   rx="6"
//                   fill="#FFFFFF"
//                   stroke="#E2E8F0"
//                   strokeWidth="2"
//                 />
//                 <rect
//                   x="8"
//                   y="10"
//                   width="49"
//                   height="8"
//                   rx="2"
//                   fill="#3B82F6"
//                 />
//                 <line
//                   x1="8"
//                   y1="28"
//                   x2="50"
//                   y2="28"
//                   stroke="#64748B"
//                   strokeWidth="3"
//                   strokeLinecap="round"
//                 />
//                 <line
//                   x1="8"
//                   y1="38"
//                   x2="55"
//                   y2="38"
//                   stroke="#94A3B8"
//                   strokeWidth="2"
//                   strokeLinecap="round"
//                 />
//                 <line
//                   x1="8"
//                   y1="46"
//                   x2="45"
//                   y2="46"
//                   stroke="#94A3B8"
//                   strokeWidth="2"
//                   strokeLinecap="round"
//                 />
//                 <line
//                   x1="8"
//                   y1="54"
//                   x2="52"
//                   y2="54"
//                   stroke="#94A3B8"
//                   strokeWidth="2"
//                   strokeLinecap="round"
//                 />
//                 <line
//                   x1="8"
//                   y1="62"
//                   x2="35"
//                   y2="62"
//                   stroke="#94A3B8"
//                   strokeWidth="2"
//                   strokeLinecap="round"
//                 />
//               </g>

//               <g transform="translate(300, 140)">
//                 <rect width="60" height="45" rx="4" fill="#1E293B" />
//                 <rect x="8" y="8" width="44" height="6" rx="2" fill="#3B82F6" />
//                 <line
//                   x1="8"
//                   y1="20"
//                   x2="52"
//                   y2="20"
//                   stroke="#94A3B8"
//                   strokeWidth="2"
//                   strokeLinecap="round"
//                 />
//                 <line
//                   x1="8"
//                   y1="26"
//                   x2="40"
//                   y2="26"
//                   stroke="#94A3B8"
//                   strokeWidth="2"
//                   strokeLinecap="round"
//                 />
//                 <line
//                   x1="8"
//                   y1="32"
//                   x2="48"
//                   y2="32"
//                   stroke="#94A3B8"
//                   strokeWidth="2"
//                   strokeLinecap="round"
//                 />
//               </g>
//             </svg>
//           </div>
//         </div>
//       </section>

//       {/* SECTION 2: KEY HIGHLIGHTS (Scrolling Left) */}
//       <section className="w-full py-12 px-6 md:px-16 border-b border-blue-950 bg-[#060913]">
//         <div className="max-w-7xl mx-auto text-center space-y-8">
//           <h2 className="text-2xl md:text-3xl font-bold text-white tracking-wide">
//             Key Highlights
//           </h2>

//           <div className="w-full overflow-hidden">
//             <div
//               className="flex transition-transform duration-700 ease-in-out"
//               style={{
//                 transform: `translateX(-${highlightIndex * (100 / 3)}%)`,
//               }}
//             >
//               {extendedHighlights.map((item, idx) => (
//                 <div
//                   key={idx}
//                   className="w-full md:w-1/3 flex-shrink-0 px-3 box-border"
//                 >
//                   <div className="bg-[#0b1026] border border-blue-950 p-6 rounded-2xl shadow-lg flex flex-col items-center text-center space-y-4 h-full">
//                     <div
//                       className={`w-12 h-12 rounded-full ${item.bgColor} border ${item.borderColor} flex items-center justify-center`}
//                     >
//                       {item.icon}
//                     </div>
//                     <div>
//                       <h3 className="text-white font-bold text-base">
//                         {item.title}
//                       </h3>
//                       <p className="text-gray-400 text-sm mt-1">{item.value}</p>
//                     </div>
//                   </div>
//                 </div>
//               ))}
//             </div>
//           </div>
//         </div>
//       </section>

//       {/* SECTION 3: CAREER LEARNING TRACKS (Scrolling Right) */}
//       <section className="w-full py-20 px-6 md:px-16 border-b border-blue-950">
//         <div className="max-w-7xl mx-auto space-y-8">
//           <div className="flex items-center justify-center gap-3">
//             <span className="text-2xl">🚀</span>
//             <h2 className="text-3xl md:text-4xl font-bold text-white tracking-wide">
//               Career Learning Tracks
//             </h2>
//           </div>

//           <div className="w-full overflow-hidden">
//             <div
//               className="flex transition-transform duration-700 ease-in-out"
//               style={{ transform: `translateX(-${trackIndex * (100 / 3)}%)` }}
//             >
//               {extendedTracks.map((track, idx) => (
//                 <div
//                   key={idx}
//                   className="w-full md:w-1/3 flex-shrink-0 px-3 box-border"
//                 >
//                   <div className="bg-[#0b1026] border border-blue-950 rounded-2xl p-6 flex flex-col justify-between text-left shadow-xl h-full">
//                     <div>
//                       <span
//                         className={`inline-block px-3 py-1 rounded-full text-[10px] font-bold uppercase border mb-4 ${track.badgeColor}`}
//                       >
//                         {track.level}
//                       </span>
//                       <h3 className="text-white font-extrabold text-xl mb-2">
//                         {track.duration}
//                       </h3>
//                       <p className="text-gray-400 text-xs leading-relaxed mb-6">
//                         {track.focus}
//                       </p>
//                     </div>
//                     <div>
//                       <p className="text-emerald-400 text-xs font-semibold mb-4">
//                         {track.projects}
//                       </p>
//                       <button className="w-full py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-semibold text-xs transition-colors shadow-lg cursor-pointer">
//                         Enroll Now
//                       </button>
//                     </div>
//                   </div>
//                 </div>
//               ))}
//             </div>
//           </div>
//         </div>
//       </section>

//       {/* SECTION 4: COURSE OFFERINGS */}
//       <section className="w-full py-20 px-6 md:px-16">
//         <div className="max-w-7xl mx-auto space-y-12">
//           <div className="text-center space-y-3">
//             <h2 className="text-3xl md:text-4xl font-bold text-white tracking-wide">
//               Course Offering
//             </h2>
//             <p className="text-gray-400 text-sm">
//               Transform your career with our comprehensive tech education
//               program
//             </p>
//           </div>

//           <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
//             <div className="bg-[#0b1026] border border-blue-950 hover:border-blue-800/60 p-8 rounded-2xl shadow-lg transition-all duration-300 space-y-4">
//               <div className="w-12 h-12 rounded-full bg-green-500/10 border border-green-500/20 flex items-center justify-center text-green-400 text-xl">
//                 📁
//               </div>
//               <h3 className="text-white font-bold text-lg">
//                 Real-World Projects
//               </h3>
//               <p className="text-gray-400 text-sm leading-relaxed">
//                 Build production-grade web applications that showcase your
//                 frontend and backend expertise to top employers.
//               </p>
//             </div>

//             <div className="bg-[#0b1026] border border-blue-950 hover:border-blue-800/60 p-8 rounded-2xl shadow-lg transition-all duration-300 space-y-4">
//               <div className="w-12 h-12 rounded-full bg-yellow-500/10 border border-yellow-500/20 flex items-center justify-center text-yellow-400 text-xl">
//                 🏅
//               </div>
//               <h3 className="text-white font-bold text-lg">
//                 Skill-Based Assessments
//               </h3>
//               <p className="text-gray-400 text-sm leading-relaxed">
//                 Regular coding evaluations and quizzes to track your programming
//                 progress and pinpoint improvement areas.
//               </p>
//             </div>

//             <div className="bg-[#0b1026] border border-blue-950 hover:border-blue-800/60 p-8 rounded-2xl shadow-lg transition-all duration-300 space-y-4">
//               <div className="w-12 h-12 rounded-full bg-blue-500/10 border border-blue-500/20 flex items-center justify-center text-blue-400 text-xl">
//                 ⚡
//               </div>
//               <h3 className="text-white font-bold text-lg">Hands-on Coding</h3>
//               <p className="text-gray-400 text-sm leading-relaxed">
//                 Practice with real-world coding challenges and debugging
//                 sessions to master core problem-solving skills.
//               </p>
//             </div>
//           </div>
//         </div>
//       </section>
//     </div>
//   );
// }





import { useState, useEffect } from "react";
// If using react-router-dom, uncomment the line below:
// import { Link } from "react-router-dom";

const learningTracks = [
  {
    id: 1,
    level: "BEGINNER",
    badgeColor: "bg-cyan-500/10 text-cyan-400 border-cyan-500/20",
    duration: "1 Month",
    focus: "Design Thinking, User Research & Wireframing Fundamentals",
    projects: "4-6 Projects",
  },
  {
    id: 2,
    level: "INTERMEDIATE",
    badgeColor: "bg-amber-500/10 text-amber-400 border-amber-500/20",
    duration: "6 Weeks",
    focus: "Advanced Figma, Interactive Prototyping & Design Systems",
    projects: "6-8 Projects",
  },
  {
    id: 3,
    level: "ADVANCED",
    badgeColor: "bg-purple-500/10 text-purple-400 border-purple-500/20",
    duration: "2 Months",
    focus: "User Testing, Information Architecture & Micro-Interactions",
    projects: "8-12 Projects",
  },
  {
    id: 4,
    level: "PRO SPECIALIZATION",
    badgeColor: "bg-rose-500/10 text-rose-400 border-rose-500/20",
    duration: "3-4 Months",
    focus: "Design Handoff, Portfolio Building & Agency-Ready Projects.",
    projects: "12-15 Projects",
  },
];

const highlights = [
  {
    id: 1,
    title: "Duration",
    value: "Flexible Options",
    icon: (
      <svg
        className="w-6 h-6 text-blue-400"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
        />
      </svg>
    ),
    bgColor: "bg-blue-500/10",
    borderColor: "border-blue-500/20",
  },
  {
    id: 2,
    title: "Mode",
    value: "Online / Self-paced / Live Classes",
    icon: (
      <svg
        className="w-6 h-6 text-green-400"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
        />
      </svg>
    ),
    bgColor: "bg-green-500/10",
    borderColor: "border-green-500/20",
  },
  {
    id: 3,
    title: "Projects",
    value: "10+ Hands-on Case Studies",
    icon: (
      <svg
        className="w-6 h-6 text-purple-400"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M3 7v10a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-6l-2-2H5a2 2 0 00-2 2z"
        />
      </svg>
    ),
    bgColor: "bg-purple-500/10",
    borderColor: "border-purple-500/20",
  },
  {
    id: 4,
    title: "Certification",
    value: "Yes (Industry Recognized)",
    icon: (
      <svg
        className="w-6 h-6 text-orange-400"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
        />
      </svg>
    ),
    bgColor: "bg-orange-500/10",
    borderColor: "border-orange-500/20",
  },
];

const BackArrowIcon = () => (
  <svg
    width="18"
    height="18"
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      d="M19 12H5M5 12L12 19M5 12L12 5"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export default function UIUXDesignCourse() {
  // Scroll to top on component mount
  useEffect(() => {
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: "instant",
    });
  }, []);

  const [highlightIndex, setHighlightIndex] = useState(0);
  const [trackIndex, setTrackIndex] = useState(0);

  // Slider 1: Moves Left infinitely
  useEffect(() => {
    const timer = setInterval(() => {
      setHighlightIndex((prev) => (prev + 1) % highlights.length);
    }, 3000);
    return () => clearInterval(timer);
  }, []);

  // Slider 2: Moves Right infinitely
  useEffect(() => {
    const timer = setInterval(() => {
      setTrackIndex(
        (prev) => (prev - 1 + learningTracks.length) % learningTracks.length,
      );
    }, 3000);
    return () => clearInterval(timer);
  }, []);

  const extendedHighlights = [...highlights, ...highlights];
  const extendedTracks = [...learningTracks, ...learningTracks];

  return (
    <div className="w-full bg-[#070b19] text-gray-300 font-sans min-h-screen">
      {/* SECTION 1: HERO SECTION */}
      <section className="w-full py-20 px-6 md:px-16 border-b border-blue-950">
        <div className="max-w-7xl mx-auto">
          
          {/* Back Button Navigation */}
          <div className="mb-10">
            {/* Replace with <Link to="/"> if using React Router */}
            <a
              href="/"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-blue-900/50 bg-blue-950/30 text-gray-300 hover:text-white hover:bg-blue-900/40 hover:border-blue-700 transition-all duration-300 text-sm font-medium"
            >
              <BackArrowIcon />
              <span>Back to Home</span>
            </a>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <div className="inline-flex items-center gap-2 bg-blue-950/60 border border-blue-800/55 px-4 py-1.5 rounded-full text-xs text-blue-400 font-medium">
                <span>🏆</span> #1 Rated UI/UX Design Bootcamp in 2026
              </div>
              <h1 className="text-4xl md:text-5xl font-extrabold text-white tracking-wide leading-tight">
                Best UI/UX Design Program
              </h1>
              <p className="text-gray-400 text-base leading-relaxed">
                Kickstart your career with our comprehensive UI/UX Design program!
                Master Figma, User Research and modern product design workflows
                with hands-on case studies and expert mentorship.
              </p>
              <div className="flex flex-wrap items-center gap-4 pt-4">
                <button 
                  onClick={() => window.open('https://docs.google.com/forms/d/e/1FAIpQLSdXa7Gc_0_7_gShb3y_lXc7JU_AJuoKx9iHNPGA493ZJ2u-_Q/viewform?pli=1', '_blank')} 
                  className="px-8 py-3.5 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white font-medium text-sm rounded-full shadow-lg transition-all duration-300 cursor-pointer flex items-center gap-2"
                >
                  Join Today <span>→</span>
                </button>
              </div>
            </div>

            <div className="relative flex justify-center">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 500 500"
                width="100%"
                height="100%"
              >
                <path
                  d="M100 400 C60 400 50 300 80 230 C110 160 130 180 160 140 C190 100 240 80 280 110 C320 140 350 100 400 150 C450 200 440 320 410 370 C380 420 320 400 280 405 C240 410 140 400 100 400 Z"
                  fill="#EBF0FF"
                />

                <rect
                  x="60"
                  y="408"
                  width="380"
                  height="4"
                  rx="2"
                  fill="#CBD5E1"
                />

                <path
                  d="M180 400 C180 340 210 320 250 320 C290 320 320 340 320 400 Z"
                  fill="#3B82F6"
                />

                <circle cx="250" cy="270" r="45" fill="#FFD1C1" />
                <circle cx="205" cy="275" r="8" fill="#FFD1C1" />
                <circle cx="295" cy="275" r="8" fill="#FFD1C1" />

                <path
                  d="M210 250 C210 210 250 190 280 210 C300 220 305 250 305 270 C290 250 270 230 250 235 C230 240 215 250 210 250 Z"
                  fill="#8B4513"
                />

                <rect
                  x="175"
                  y="320"
                  width="150"
                  height="90"
                  rx="6"
                  fill="#1E3A8A"
                />
                <rect
                  x="190"
                  y="335"
                  width="120"
                  height="65"
                  rx="2"
                  fill="#3B82F6"
                />
                <circle cx="250" cy="365" r="6" fill="#93C5FD" />

                <g transform="translate(140, 210)">
                  <rect width="65" height="40" rx="6" fill="#2563EB" />
                  <text
                    x="32"
                    y="26"
                    fill="#FFFFFF"
                    fontFamily="Arial, sans-serif"
                    fontWeight="bold"
                    fontSize="13"
                    textAnchor="middle"
                  >
                    Figma
                  </text>
                </g>

                <g transform="translate(260, 160)">
                  <rect width="60" height="35" rx="4" fill="#EF4444" />
                  <text
                    x="30"
                    y="23"
                    fill="#FFFFFF"
                    fontFamily="Arial, sans-serif"
                    fontWeight="bold"
                    fontSize="12"
                    textAnchor="middle"
                  >
                    Sketch
                  </text>
                </g>

                <g transform="translate(100, 310)">
                  <rect width="65" height="40" rx="4" fill="#10B981" />
                  <text
                    x="32"
                    y="26"
                    fill="#FFFFFF"
                    fontFamily="Arial, sans-serif"
                    fontWeight="bold"
                    fontSize="12"
                    textAnchor="middle"
                  >
                    Research
                  </text>
                </g>

                <g transform="translate(350, 330)">
                  <rect width="65" height="35" rx="4" fill="#FBBF24" />
                  <text
                    x="32"
                    y="23"
                    fill="#FFFFFF"
                    fontFamily="Arial, sans-serif"
                    fontWeight="bold"
                    fontSize="11"
                    textAnchor="middle"
                  >
                    Wireframe
                  </text>
                </g>

                <g transform="translate(225, 110)">
                  <circle cx="25" cy="25" r="25" fill="#FFFFFF" />
                  <path d="M25 25 L40 10 A25 25 0 0 1 43 25 Z" fill="#EA4335" />
                  <path d="M25 25 L43 25 A25 25 0 0 1 20 45 Z" fill="#FBBC05" />
                  <path d="M25 25 L20 45 A25 25 0 0 1 10 15 Z" fill="#34A853" />
                  <path d="M25 25 L10 15 A25 25 0 0 1 40 10 Z" fill="#4285F4" />
                  <circle cx="25" cy="25" r="9" fill="#FFFFFF" />
                  <circle cx="25" cy="25" r="5" fill="#4285F4" />
                </g>

                <g transform="translate(310, 220)">
                  <rect
                    width="65"
                    height="80"
                    rx="6"
                    fill="#FFFFFF"
                    stroke="#E2E8F0"
                    strokeWidth="2"
                  />
                  <rect
                    x="8"
                    y="10"
                    width="49"
                    height="8"
                    rx="2"
                    fill="#3B82F6"
                  />
                  <line
                    x1="8"
                    y1="28"
                    x2="50"
                    y2="28"
                    stroke="#64748B"
                    strokeWidth="3"
                    strokeLinecap="round"
                  />
                  <line
                    x1="8"
                    y1="38"
                    x2="55"
                    y2="38"
                    stroke="#94A3B8"
                    strokeWidth="2"
                    strokeLinecap="round"
                  />
                  <line
                    x1="8"
                    y1="46"
                    x2="45"
                    y2="46"
                    stroke="#94A3B8"
                    strokeWidth="2"
                    strokeLinecap="round"
                  />
                  <line
                    x1="8"
                    y1="54"
                    x2="52"
                    y2="54"
                    stroke="#94A3B8"
                    strokeWidth="2"
                    strokeLinecap="round"
                  />
                  <line
                    x1="8"
                    y1="62"
                    x2="35"
                    y2="62"
                    stroke="#94A3B8"
                    strokeWidth="2"
                    strokeLinecap="round"
                  />
                </g>
              </svg>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2: KEY HIGHLIGHTS (Scrolling Left) */}
      <section className="w-full py-12 px-6 md:px-16 border-b border-blue-950 bg-[#060913]">
        <div className="max-w-7xl mx-auto text-center space-y-8">
          <h2 className="text-2xl md:text-3xl font-bold text-white tracking-wide">
            Key Highlights
          </h2>

          <div className="w-full overflow-hidden">
            <div
              className="flex transition-transform duration-700 ease-in-out"
              style={{
                transform: `translateX(-${highlightIndex * (100 / 3)}%)`,
              }}
            >
              {extendedHighlights.map((item, idx) => (
                <div
                  key={idx}
                  className="w-full md:w-1/3 flex-shrink-0 px-3 box-border"
                >
                  <div className="bg-[#0b1026] border border-blue-950 p-6 rounded-2xl shadow-lg flex flex-col items-center text-center space-y-4 h-full">
                    <div
                      className={`w-12 h-12 rounded-full ${item.bgColor} border ${item.borderColor} flex items-center justify-center`}
                    >
                      {item.icon}
                    </div>
                    <div>
                      <h3 className="text-white font-bold text-base">
                        {item.title}
                      </h3>
                      <p className="text-gray-400 text-sm mt-1">{item.value}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 3: CAREER LEARNING TRACKS (Scrolling Right) */}
      <section className="w-full py-20 px-6 md:px-16 border-b border-blue-950">
        <div className="max-w-7xl mx-auto space-y-8">
          <div className="flex items-center justify-center gap-3">
            <span className="text-2xl">🚀</span>
            <h2 className="text-3xl md:text-4xl font-bold text-white tracking-wide">
              Career Learning Tracks
            </h2>
          </div>

          <div className="w-full overflow-hidden">
            <div
              className="flex transition-transform duration-700 ease-in-out"
              style={{ transform: `translateX(-${trackIndex * (100 / 3)}%)` }}
            >
              {extendedTracks.map((track, idx) => (
                <div
                  key={idx}
                  className="w-full md:w-1/3 flex-shrink-0 px-3 box-border"
                >
                  <div className="bg-[#0b1026] border border-blue-950 rounded-2xl p-6 flex flex-col justify-between text-left shadow-xl h-full">
                    <div>
                      <span
                        className={`inline-block px-3 py-1 rounded-full text-[10px] font-bold uppercase border mb-4 ${track.badgeColor}`}
                      >
                        {track.level}
                      </span>
                      <h3 className="text-white font-extrabold text-xl mb-2">
                        {track.duration}
                      </h3>
                      <p className="text-gray-400 text-xs leading-relaxed mb-6">
                        {track.focus}
                      </p>
                    </div>
                    <div>
                      <p className="text-emerald-400 text-xs font-semibold mb-4">
                        {track.projects}
                      </p>
                      <button
                        onClick={() =>
                          window.open(
                            "https://docs.google.com/forms/d/e/1FAIpQLSdXa7Gc_0_7_gShb3y_lXc7JU_AJuoKx9iHNPGA493ZJ2u-_Q/viewform?pli=1",
                            "_blank",
                          )
                        }
                        className="w-full py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-semibold text-xs transition-colors shadow-lg cursor-pointer"
                      >
                        Enroll Now
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 4: COURSE OFFERINGS */}
      <section className="w-full py-20 px-6 md:px-16">
        <div className="max-w-7xl mx-auto space-y-12">
          <div className="text-center space-y-3">
            <h2 className="text-3xl md:text-4xl font-bold text-white tracking-wide">
              Course Offering
            </h2>
            <p className="text-gray-400 text-sm">
              Transform your career with our comprehensive tech education
              program
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-[#0b1026] border border-blue-950 hover:border-blue-800/60 p-8 rounded-2xl shadow-lg transition-all duration-300 space-y-4">
              <div className="w-12 h-12 rounded-full bg-green-500/10 border border-green-500/20 flex items-center justify-center text-green-400 text-xl">
                📁
              </div>
              <h3 className="text-white font-bold text-lg">
                Real-World Projects
              </h3>
              <p className="text-gray-400 text-sm leading-relaxed">
                Build portfolio-ready case studies that showcase your user
                research and visual design expertise to top hiring managers.
              </p>
            </div>

            <div className="bg-[#0b1026] border border-blue-950 hover:border-blue-800/60 p-8 rounded-2xl shadow-lg transition-all duration-300 space-y-4">
              <div className="w-12 h-12 rounded-full bg-yellow-500/10 border border-yellow-500/20 flex items-center justify-center text-yellow-400 text-xl">
                🏅
              </div>
              <h3 className="text-white font-bold text-lg">
                Skill-Based Assessments
              </h3>
              <p className="text-gray-400 text-sm leading-relaxed">
                Regular design reviews and critiques to track your progress and
                pinpoint areas for creative improvement.
              </p>
            </div>

            <div className="bg-[#0b1026] border border-blue-950 hover:border-blue-800/60 p-8 rounded-2xl shadow-lg transition-all duration-300 space-y-4">
              <div className="w-12 h-12 rounded-full bg-blue-500/10 border border-blue-500/20 flex items-center justify-center text-blue-400 text-xl">
                ⚡
              </div>
              <h3 className="text-white font-bold text-lg">
                Hands-on Prototyping
              </h3>
              <p className="text-gray-400 text-sm leading-relaxed">
                Practice with interactive design challenges and wireframing
                exercises to master core problem-solving workflows.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
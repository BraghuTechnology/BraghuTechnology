
// import { useState, useEffect } from "react";
// import { Link } from "react-router-dom";

// const courses = [
//   {
//     id: 1,
//     name: "Web Development",
//     niche: "Build Modern Websites & Apps",
//     link: "/internship-programs",
//     image:
//       "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=400&h=300&fit=crop",
//     icon: (
//       <svg
//         className="w-5 h-5"
//         fill="none"
//         stroke="currentColor"
//         viewBox="0 0 24 24"
//       >
//         <path
//           strokeLinecap="round"
//           strokeLinejoin="round"
//           strokeWidth={2}
//           d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4"
//         />
//       </svg>
//     ),
//   },
//   {
//     id: 2,
//     name: "Data Science",
//     niche: "Analyze Data And Build ML Models",
//     link: "/internship-programs",
//     image:
//       "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=400&h=300&fit=crop",
//     icon: (
//       <svg
//         className="w-5 h-5"
//         fill="none"
//         stroke="currentColor"
//         viewBox="0 0 24 24"
//       >
//         <path
//           strokeLinecap="round"
//           strokeLinejoin="round"
//           strokeWidth={2}
//           d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"
//         />
//       </svg>
//     ),
//   },
//   {
//     id: 3,
//     name: "UI/UX Design",
//     niche: "Design User-Friendly Digital Experiences",
//     link: "/internship-programs",
//     image:
//       "https://images.unsplash.com/photo-1561070791-2526d30994b5?w=400&h=300&fit=crop",
//     icon: (
//       <svg
//         className="w-5 h-5"
//         fill="none"
//         stroke="currentColor"
//         viewBox="0 0 24 24"
//       >
//         <path
//           strokeLinecap="round"
//           strokeLinejoin="round"
//           strokeWidth={2}
//           d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01"
//         />
//       </svg>
//     ),
//   },
//   {
//     id: 4,
//     name: "Mobile App Development",
//     niche: "Build Android And iOS Applications",
//     link: "/internship-programs",
//     image:
//       "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=400&h=300&fit=crop",
//     icon: (
//       <svg
//         className="w-5 h-5"
//         fill="none"
//         stroke="currentColor"
//         viewBox="0 0 24 24"
//       >
//         <path
//           strokeLinecap="round"
//           strokeLinejoin="round"
//           strokeWidth={2}
//           d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z"
//         />
//       </svg>
//     ),
//   },
// ];

// const CourseCard = ({ course }) => {
//   return (
//     <div
//       className="group relative w-full rounded-2xl overflow-hidden bg-gradient-to-b from-[#3b2f6a] to-[#1e1635] border border-white/10 shadow-xl hover:shadow-2xl hover:shadow-purple-500/20 transition-all duration-300 hover:-translate-y-1"
//       id="programs"
//     >
//       <div className="relative h-[140px] overflow-hidden">
//         <img
//           src={course.image}
//           alt={course.name}
//           className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
//         />
//         <div className="absolute inset-0 bg-gradient-to-t from-[#1e1635] via-transparent to-transparent" />
//         <div className="absolute top-3 left-3 w-9 h-9 rounded-lg bg-white/10 backdrop-blur-sm flex items-center justify-center text-white/90 border border-white/10">
//           {course.icon}
//         </div>
//       </div>
//       <div className="p-5 pt-3">
//         <h3 className="text-white font-semibold text-lg leading-tight mb-1">
//           {course.name}
//         </h3>
//         <p className="text-white/50 text-xs leading-relaxed mb-4">
//           {course.niche}
//         </p>
//         <div className="flex items-center gap-2.5">
//           <Link
//             to={course.link}
//             className="flex-1 py-2 px-3 rounded-full bg-white text-[#1e1635] text-xs font-semibold hover:bg-white/90 transition-colors duration-200 flex items-center justify-center gap-1.5"
//           >
//             Explore
//             <svg
//               className="w-3.5 h-3.5"
//               fill="none"
//               stroke="currentColor"
//               viewBox="0 0 24 24"
//             >
//               <path
//                 strokeLinecap="round"
//                 strokeLinejoin="round"
//                 strokeWidth={2.5}
//                 d="M17 8l4 4m0 0l-4 4m4-4H3"
//               />
//             </svg>
//           </Link>
//           <button
//             onClick={() =>
//               window.open(
//                 "https://docs.google.com/forms/d/e/1FAIpQLSdXa7Gc_0_7_gShb3y_lXc7JU_AJuoKx9iHNPGA493ZJ2u-_Q/viewform?pli=1",
//                 "_blank"
//               )
//             }
//             className="flex-1 py-2 px-3 rounded-full bg-white/10 text-white text-xs font-semibold border border-white/20 hover:bg-white/20 transition-colors duration-200"
//           >
//             Enroll Now
//           </button>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default function ExploreDetails() {
//   const [activeProject, setActiveProject] = useState(0);
//   const projects = [
//     {
//       title: "Building Tomorrow's Landmarks",
//       client: "NIRMAL DEVELOPERS",
//       image: "/projects/nirmal.jpg",
//     },
//     {
//       title: "INVISIBLE SAFETY NETS",
//       client: "VR-enterprises",
//       image: "/projects/vr.png",
//     },
//     {
//       title: "Nanda Aluminium",
//       client: "Premium Glass & Aluminium",
//       image: "/projects/nanda.jpg",
//     },
//   ];

//   useEffect(() => {
//     const timer = setInterval(() => {
//       setActiveProject((prev) => (prev + 1) % projects.length);
//     }, 3500);
//     return () => clearInterval(timer);
//   }, []);

//   return (
//     <>
//       <style>{`
//         @import url('https://fonts.googleapis.com/css2?family=Nunito:wght@600&display=swap');
//         @keyframes revealUpBehind { 0% { transform: translateY(30%); opacity: 0; } 100% { transform: translateY(0); opacity: 0.95; } }
//         .animate-reveal-behind { animation: revealUpBehind 1.2s cubic-bezier(0.16, 1, 0.3, 1) forwards; }
//       `}</style>

//       <section
//         id="explore"
//         className="relative min-h-screen text-white pt-60 md:pt-70 pb-16 px-4 md:px-6 flex flex-col justify-between bg-cover bg-[center_bottom] bg-no-repeat overflow-hidden"
//         style={{
//           backgroundColor: "#020215",
//         }}
//       >
//         <div className="max-w-7xl mx-auto w-full flex flex-col items-center">
//           <div className="w-full flex justify-between items-center px-4 mb-6">
//             <div className="flex flex-col gap-2">
//               <span className="bg-white/10 backdrop-blur-md px-4 py-1.5 rounded-full text-xs font-medium tracking-wider text-white w-fit border border-white/10">
//                 INNOVATIVE
//               </span>
//               <span className="bg-white/10 backdrop-blur-md px-4 py-1.5 rounded-full text-xs font-medium tracking-wider text-white w-fit border border-white/10 ml-6">
//                 IT-SOLUTIONS
//               </span>
//             </div>
//             <div className="flex flex-col gap-2 items-end">
//               <span className="bg-white/10 backdrop-blur-md px-4 py-1.5 rounded-full text-xs font-medium tracking-wider text-white w-fit border border-white/10">
//                 PROGRAM
//               </span>
//               <span className="bg-white/10 backdrop-blur-md px-4 py-1.5 rounded-full text-xs font-medium tracking-wider text-white w-fit border border-white/10 mr-6">
//                 PRODUCTS
//               </span>
//             </div>
//           </div>

//           <div className="max-w-7xl mx-auto w-full text-center relative flex flex-col items-center">
//             <div className="w-full h-[1px] bg-[#8388FF] mt-4" />
//             <h1
//               className="absolute left-0 right-0 pointer-events-none select-none z-0 animate-reveal-behind text-center overflow-hidden top-8 sm:top-6"
//               style={{
//                 fontSize: "clamp(4rem, 15vw, 18rem)",
//                 fontWeight: 200,
//                 fontFamily: "MuseoModerno",
//                 lineHeight: 1,
//                 color: "rgba(255,255,255,.92)",
//               }}
//             >
//               EXPLORE
//             </h1>

//             <div className="relative w-[90%] sm:w-[380px] md:w-[420px] aspect-[1.5/1] z-20 mt-24 md:mt-36">
//               <div className="absolute inset-0 bg-zinc-800 rounded-xl shadow-2xl opacity-40 transform -rotate-6 -translate-x-6 scale-95 hidden sm:block"></div>
//               <div className="absolute inset-0 bg-zinc-800 rounded-xl shadow-2xl opacity-70 transform -rotate-3 -translate-x-3 scale-98 hidden sm:block"></div>
//               <div className="absolute inset-0 bg-zinc-900 border border-zinc-600/80 rounded-xl shadow-2xl overflow-hidden transform rotate-2">
//                 <div className="h-6 bg-zinc-800/90 flex items-center justify-between px-3 border-b border-zinc-700/50">
//                   <div className="flex gap-1.5">
//                     <div className="w-2 h-2 rounded-full bg-red-500"></div>
//                     <div className="w-2 h-2 rounded-full bg-yellow-500"></div>
//                     <div className="w-2 h-2 rounded-full bg-green-500"></div>
//                   </div>
//                 </div>
//                 <div className="relative w-full h-[calc(100%-24px)] text-left bg-zinc-950">
//                   {projects.map((proj, idx) => (
//                     <div
//                       key={idx}
//                       className={`absolute inset-0 p-6 flex flex-col justify-between transition-opacity duration-700 ${idx === activeProject ? "opacity-100" : "opacity-0"}`}
//                       style={{
//                         backgroundImage: `linear-gradient(to bottom, rgba(0, 0, 0, 0.25) 0%, rgba(0, 0, 0, 0.85) 100%), url(${proj.image})`,
//                         backgroundSize: "cover",
//                         backgroundPosition: "center",
//                       }}
//                     >
//                       <h3 className="text-xl font-extrabold text-white">
//                         {proj.title}
//                       </h3>
//                       <div className="flex items-baseline gap-2">
//                         <span className="text-2xl font-black">{proj.count}</span>
//                         <span className="text-[10px] uppercase">
//                           Projects Completed
//                         </span>
//                       </div>
//                     </div>
//                   ))}
//                 </div>
//               </div>
//             </div>

//             <div className="flex flex-col md:flex-row items-center justify-between gap-8 w-full max-w-6xl mx-auto px-6 mt-10 md:-mt-16 z-30">
//               <div className="text-center md:text-left text-zinc-400 font-nunito text-xl md:text-[25px] tracking-wide w-full">
//                 Ideas, Strategy, Impact
//               </div>
//               <div className="text-center md:text-right text-zinc-400 text-lg md:text-[20px] font-nunito max-w-sm leading-relaxed w-full -mr-6">
//                 Explore our perspective on branding, design, technology and
//                 everything that shapes meaningful experience.
//               </div>
//             </div>

//             <div className="w-full h-[1px] bg-[#8388FF] my-8 md:my-12" />

//             <div className="w-full max-w-6xl mx-auto px-6 z-30">
//               <div className="flex flex-col sm:flex-row gap-6 justify-center items-center mt-6 mb-12 z-20">
//                 {/* <button
//                   onClick={() => {
//                     const section = document.getElementById("contactus");
//                     if (section) {
//                       section.scrollIntoView({ behavior: "smooth" });
//                     }
//                   }}
//                   className="group relative overflow-hidden font-sans font-semibold text-[#1e1b4b] transition-colors duration-300 hover:text-white"
//                   style={{
//                     width: "190px",
//                     height: "65px",
//                     borderRadius: "100px",
//                     padding: "28px 40px",
//                     backgroundColor: "#ffffff",
//                     display: "flex",
//                     alignItems: "center",
//                     justifyContent: "center",
//                   }}
//                 >
//                   <div
//                     className="absolute inset-0 transition-[clip-path] duration-700 ease-out [clip-path:circle(0%_at_0%_0%)] group-hover:[clip-path:circle(150%_at_0%_0%)] -mt-2"
//                     style={{
//                       background: "linear-gradient(90deg, #6d28d9, #9333ea)",
//                     }}
//                   ></div>
//                   <span className="relative z-10 whitespace-nowrap text-[20px]">
//                     Book A Call
//                   </span>
//                 </button> */}
//                 <Link
//               to="/#contactus"
//               className="group relative inline-flex items-center justify-center bg-white text-[#2032B8] font-bold py-4 px-10 rounded-full shadow-[0_10px_35px_rgba(0,0,0,0.25)] transition-colors duration-300 hover:text-white overflow-hidden cursor-pointer tracking-wide no-underline active:scale-95 touch-manipulation"
//             >
//               <div className="absolute inset-0 transition-[clip-path] duration-700 ease-out [clip-path:circle(0%_at_0%_50%)] group-hover:[clip-path:circle(150%_at_0%_50%)] group-active:[clip-path:circle(150%_at_0%_50%)] bg-gradient-to-r from-[#6d28d9] to-[#9333ea]" />
//               <span className="relative z-10 text-base whitespace-nowrap font-['Nunito',sans-serif]">
//                 Book A Call
//               </span>
//             </Link>
//             <Link
//               to="/internship-programs"
//               className="group relative inline-flex items-center justify-center bg-white text-[#2032B8] font-bold py-4 px-10 rounded-full shadow-[0_10px_35px_rgba(0,0,0,0.25)] transition-colors duration-300 hover:text-white overflow-hidden cursor-pointer tracking-wide no-underline active:scale-95 touch-manipulation"
//             >
//               <div className="absolute inset-0 transition-[clip-path] duration-700 ease-out [clip-path:circle(0%_at_0%_50%)] group-hover:[clip-path:circle(150%_at_0%_50%)] group-active:[clip-path:circle(150%_at_0%_50%)] bg-gradient-to-r from-[#6d28d9] to-[#9333ea]" />
//               <span className="relative z-10 text-base whitespace-nowrap font-['Nunito',sans-serif]">
//                 See All Services
//               </span>
//             </Link>

//                 {/* <button
//                   className="bg-transparent border border-zinc-700 text-zinc-200 font-sans font-semibold hover:bg-white/5 transition-all backdrop-blur-sm"
//                   style={{
//                     width: "250px",
//                     height: "65px",
//                     borderRadius: "100px",
//                     padding: "28px 40px",
//                     display: "flex",
//                     alignItems: "center",
//                     justifyContent: "center",
//                   }}
//                 >
//                   <span className="relative z-10 whitespace-nowrap text-[20px]">
//                     See All Services
//                   </span>
//                 </button> */}
//               </div>
//             </div>

//             <div className="max-w-6xl mx-auto w-full mt-6 z-20 px-4">
//               <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
//                 {courses.map((course) => (
//                   <CourseCard key={course.id} course={course} />
//                 ))}
//               </div>
//             </div>
//           </div>
//         </div>
//       </section>
//     </>
//   );
// }


// import { useState, useEffect } from "react";
// import { Link } from "react-router-dom";

// const courses = [
//   {
//     id: 1,
//     name: "Real Estate Property Marketplace",
//     niche: "A feature-rich property listing and management platform offering advanced neighborhood search filters, mortgage calculation tools, and direct agent communication for homebuyers and realtors.",
//     link: "https://nirmaldevelopers.netlify.app/",
//     image: "/projects/nirmal.jpg",
//     bgGradient: "from-blue-600/20 to-indigo-900/40",
//   },
//   {
//     id: 2,
//     name: "Architectural Aluminium & Glass Solutions",
//     niche: "A specialized industrial showcase platform featuring custom facade engineering, structural glazing catalogues, sliding door systems, and automated quotation tools for commercial and residential contractors.",
//     link: "https://nandaaluminium.netlify.app/",
//     image: "/projects/nanda.jpg",
//     bgGradient: "from-cyan-600/20 to-slate-900/40",
//   },
//   {
//     id: 3,
//     name: "Architectural Aluminium & Glass Solutions",
//     niche: "A specialized industrial showcase platform featuring custom facade engineering, structural glazing catalogues, sliding door systems, and automated quotation tools for commercial and residential contractors.",
//     link: "https://vrenterprises-official.netlify.app/",
//     image: "/projects/vr.png",
//     bgGradient: "from-cyan-600/20 to-slate-900/40",
//   },
//   {
//     id: 4,
//     name: "Modern Ergonomic Furniture & Living Suite",
//     niche: "A curated digital storefront and interior design showcase offering customizable modular seating, ergonomic office setups, and sustainable wooden decor collections for modern homes and corporate spaces.",
//     link: "https://gs-homeliness.onrender.com/",
//     image: "/projects/homeliness.jpg",
//     bgGradient: "from-amber-600/20 to-stone-900/40",
//   },
// ];

// const CourseCard = ({ course }) => {
//   return (
//     <div
//       className="group relative w-full rounded-2xl overflow-hidden bg-gradient-to-b from-[#3b2f6a] to-[#1e1635] border border-white/10 shadow-xl hover:shadow-2xl hover:shadow-purple-500/20 transition-all duration-300 hover:-translate-y-1"
//       id="programs"
//     >
//       <div className="relative h-[140px] overflow-hidden">
//         <img
//           src={course.image}
//           alt={course.name}
//           className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
//         />
//         <div className="absolute inset-0 bg-gradient-to-t from-[#1e1635] via-transparent to-transparent" />
//       </div>
//       <div className="p-5 pt-3">
//         <h3 className="text-white font-semibold text-lg leading-tight mb-1">
//           {course.name}
//         </h3>
//         <p className="text-white/50 text-xs leading-relaxed mb-4 line-clamp-3">
//           {course.niche}
//         </p>
//         <div className="flex items-center gap-2.5">
//           <button
//             onClick={() =>
//               course.link !== "#" && window.open(course.link, "_blank")
//             }
//             disabled={course.link === "#"}
//             className="w-full py-2.5 px-4 rounded-full bg-white text-[#1e1635] text-xs font-semibold hover:bg-white/90 transition-colors duration-200 flex items-center justify-center gap-1.5 disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
//           >
//             Live Demo
//             <svg
//               className="w-3.5 h-3.5"
//               fill="none"
//               stroke="currentColor"
//               viewBox="0 0 24 24"
//             >
//               <path
//                 strokeLinecap="round"
//                 strokeLinejoin="round"
//                 strokeWidth={2.5}
//                 d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
//               />
//             </svg>
//           </button>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default function ExploreDetails() {
//   const [activeProject, setActiveProject] = useState(0);
//   const projects = [
//     {
//       title: "NIRMAL DEVELOPERS",
//       client: "Building Tomorrow's Landmarks",
//       image: "/projects/nirmal.jpg",
//     },
//     {
//       title: "VR-enterprises",
//       client: "INVISIBLE SAFETY NETS",
//       image: "/projects/vr.png",
//     },
//     {
//       title: "Nanda Aluminium",
//       client: "Premium Glass & Aluminium",
//       image: "/projects/nanda.jpg",
//     },
//     {
//       title: "GS Homeliness",
//       client: "Brings premium furniture and full-home customisation",
//       image: "/projects/homeliness.jpg",
//     },
//   ];

//   useEffect(() => {
//     const timer = setInterval(() => {
//       setActiveProject((prev) => (prev + 1) % projects.length);
//     }, 3500);
//     return () => clearInterval(timer);
//   }, []);

//   return (
//     <>
//       <style>{`
//         @import url('https://fonts.googleapis.com/css2?family=Nunito:wght@600&display=swap');
//         @keyframes revealUpBehind { 0% { transform: translateY(30%); opacity: 0; } 100% { transform: translateY(0); opacity: 0.95; } }
//         .animate-reveal-behind { animation: revealUpBehind 1.2s cubic-bezier(0.16, 1, 0.3, 1) forwards; }
//       `}</style>

//       <section
//         id="explore"
//         className="relative min-h-screen text-white pt-60 md:pt-70 pb-16 px-4 md:px-6 flex flex-col justify-between bg-cover bg-[center_bottom] bg-no-repeat overflow-hidden"
//         style={{
//           backgroundColor: "#020215",
//         }}
//       >
//         <div className="max-w-7xl mx-auto w-full flex flex-col items-center">
//           <div className="w-full flex justify-between items-center px-4 mb-6">
//             <div className="flex flex-col gap-2">
//               <span className="bg-white/10 backdrop-blur-md px-4 py-1.5 rounded-full text-xs font-medium tracking-wider text-white w-fit border border-white/10">
//                 INNOVATIVE
//               </span>
//               <span className="bg-white/10 backdrop-blur-md px-4 py-1.5 rounded-full text-xs font-medium tracking-wider text-white w-fit border border-white/10 ml-6">
//                 IT-SOLUTIONS
//               </span>
//             </div>
//             <div className="flex flex-col gap-2 items-end">
//               <span className="bg-white/10 backdrop-blur-md px-4 py-1.5 rounded-full text-xs font-medium tracking-wider text-white w-fit border border-white/10">
//                 PROGRAM
//               </span>
//               <span className="bg-white/10 backdrop-blur-md px-4 py-1.5 rounded-full text-xs font-medium tracking-wider text-white w-fit border border-white/10 mr-6">
//                 PRODUCTS
//               </span>
//             </div>
//           </div>

//           <div className="max-w-7xl mx-auto w-full text-center relative flex flex-col items-center">
//             <div className="w-full h-[1px] bg-[#8388FF] mt-4" />
//             <h1
//               className="absolute left-0 right-0 pointer-events-none select-none z-0 animate-reveal-behind text-center overflow-hidden top-8 sm:top-6"
//               style={{
//                 fontSize: "clamp(4rem, 15vw, 18rem)",
//                 fontWeight: 200,
//                 fontFamily: "MuseoModerno",
//                 lineHeight: 1,
//                 color: "rgba(255,255,255,.92)",
//               }}
//             >
//               EXPLORE
//             </h1>

//             <div className="relative w-[90%] sm:w-[380px] md:w-[420px] aspect-[1.5/1] z-20 mt-24 md:mt-36">
//               <div className="absolute inset-0 bg-zinc-800 rounded-xl shadow-2xl opacity-40 transform -rotate-6 -translate-x-6 scale-95 hidden sm:block"></div>
//               <div className="absolute inset-0 bg-zinc-800 rounded-xl shadow-2xl opacity-70 transform -rotate-3 -translate-x-3 scale-98 hidden sm:block"></div>
//               <div className="absolute inset-0 bg-zinc-900 border border-zinc-600/80 rounded-xl shadow-2xl overflow-hidden transform rotate-2">
//                 <div className="h-6 bg-zinc-800/90 flex items-center justify-between px-3 border-b border-zinc-700/50">
//                   <div className="flex gap-1.5">
//                     <div className="w-2 h-2 rounded-full bg-red-500"></div>
//                     <div className="w-2 h-2 rounded-full bg-yellow-500"></div>
//                     <div className="w-2 h-2 rounded-full bg-green-500"></div>
//                   </div>
//                 </div>
//                 <div className="relative w-full h-[calc(100%-24px)] text-left bg-zinc-950">
//                   {projects.map((proj, idx) => (
//                     <div
//                       key={idx}
//                       className={`absolute inset-0 p-6 flex flex-col justify-between transition-opacity duration-700 ${idx === activeProject ? "opacity-100" : "opacity-0"}`}
//                       style={{
//                         backgroundImage: `linear-gradient(to bottom, rgba(0, 0, 0, 0.25) 0%, rgba(0, 0, 0, 0.85) 100%), url(${proj.image})`,
//                         backgroundSize: "cover",
//                         backgroundPosition: "center",
//                       }}
//                     >
//                       <h3 className="text-xl font-extrabold text-white">
//                         {proj.title}
//                       </h3>
//                       <h5 className="text-xl font-extrabold text-white">
//                         {proj.client}
//                       </h5>
//                       <div className="flex items-baseline gap-2">
//                         <span className="text-2xl font-black">{proj.count}</span>
//                         <span className="text-[10px] uppercase">
//                           Projects Completed
//                         </span>
//                       </div>
//                     </div>
//                   ))}
//                 </div>
//               </div>
//             </div>

//             <div className="flex flex-col md:flex-row items-center justify-between gap-8 w-full max-w-6xl mx-auto px-6 mt-10 md:-mt-16 z-30">
//               <div className="text-center md:text-left text-zinc-400 font-nunito text-xl md:text-[25px] tracking-wide w-full">
//                 Ideas, Strategy, Impact
//               </div>
//               <div className="text-center md:text-right text-zinc-400 text-lg md:text-[20px] font-nunito max-w-sm leading-relaxed w-full -mr-6">
//                 Explore our perspective on branding, design, technology and
//                 everything that shapes meaningful experience.
//               </div>
//             </div>

//             <div className="w-full h-[1px] bg-[#8388FF] my-8 md:my-12" />

//             <div className="w-full max-w-6xl mx-auto px-6 z-30">
//               <div className="flex flex-col sm:flex-row gap-6 justify-center items-center mt-6 mb-12 z-20">
//                 <Link
//                   to="/#contactus"
//                   className="group relative inline-flex items-center justify-center bg-white text-[#2032B8] font-bold py-4 px-10 rounded-full shadow-[0_10px_35px_rgba(0,0,0,0.25)] transition-colors duration-300 hover:text-white overflow-hidden cursor-pointer tracking-wide no-underline active:scale-95 touch-manipulation"
//                 >
//                   <div className="absolute inset-0 transition-[clip-path] duration-700 ease-out [clip-path:circle(0%_at_0%_50%)] group-hover:[clip-path:circle(150%_at_0%_50%)] group-active:[clip-path:circle(150%_at_0%_50%)] bg-gradient-to-r from-[#6d28d9] to-[#9333ea]" />
//                   <span className="relative z-10 text-base whitespace-nowrap font-['Nunito',sans-serif]">
//                     Book A Call
//                   </span>
//                 </Link>
//               </div>
//             </div>

//             <div className="max-w-6xl mx-auto w-full mt-6 z-20 px-4">
//               <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
//                 {courses.map((course) => (
//                   <CourseCard key={course.id} course={course} />
//                 ))}
//               </div>
//             </div>
//           </div>
//         </div>
//       </section>
//     </>
//   );
// }

// import { useState, useEffect } from "react";
// import { Link } from "react-router-dom";

// const courses = [
//   {
//     id: 1,
//     name: "Real Estate Property Marketplace",
//     niche: "A feature-rich property listing and management platform offering advanced neighborhood search filters, mortgage calculation tools, and direct agent communication for homebuyers and realtors.",
//     link: "https://nirmaldevelopers.netlify.app/",
//     image: "/projects/nirmal.jpg",
//     bgGradient: "from-blue-600/20 to-indigo-900/40",
//   },
//   {
//     id: 2,
//     name: "Architectural Aluminium & Glass Solutions",
//     niche: "A specialized industrial showcase platform featuring custom facade engineering, structural glazing catalogues, sliding door systems, and automated quotation tools for commercial and residential contractors.",
//     link: "https://nandaaluminium.netlify.app/",
//     image: "/projects/nanda.jpg",
//     bgGradient: "from-cyan-600/20 to-slate-900/40",
//   },
//   {
//     id: 3,
//     name: "Architectural Aluminium & Glass Solutions",
//     niche: "A specialized industrial showcase platform featuring custom facade engineering, structural glazing catalogues, sliding door systems, and automated quotation tools for commercial and residential contractors.",
//     link: "https://vrenterprises-official.netlify.app/",
//     image: "/projects/vr.png",
//     bgGradient: "from-cyan-600/20 to-slate-900/40",
//   },
//   {
//     id: 4,
//     name: "Modern Ergonomic Furniture & Living Suite",
//     niche: "A curated digital storefront and interior design showcase offering customizable modular seating, ergonomic office setups, and sustainable wooden decor collections for modern homes and corporate spaces.",
//     link: "https://gs-homeliness.onrender.com/",
//     image: "/projects/homeliness.jpg",
//     bgGradient: "from-amber-600/20 to-stone-900/40",
//   },
//  {
//     id: 5,
//     name: "DN Shoppy",
//     niche: "An exquisite digital boutique and showcase platform featuring handcrafted fine jewellery, artisanal leather goods, and premium lifestyle accessories with immersive high-resolution galleries and secure inquiry tools.",
//     link: "https://dnshoppy.onrender.com/",
//     image: "/projects/dnshoppy.jpg",
//     bgGradient: "from-rose-600/20 to-amber-900/40",
//   },
//  {
//     id: 6,
//     name: "Novel Enterprises Industrial Solutions",
//     niche: "A specialized manufacturing and supply showcase portal delivering high-quality material handling equipment and customized industrial solutions for commercial and enterprise operations.",
//     link: "https://novelmhe.com/",
//     image: "/projects/novel.jpg",
//     bgGradient: "from-purple-600/20 to-violet-900/40",
//   },
//   {
//     id: 7,
//     name: "Patil Engineering Works",
//     niche: "A specialized custom fabrication and advanced boiler works portal showcasing over two decades of precision engineering expertise, bespoke industrial solutions, and state-of-the-art manufacturing facilities.",
//     link: "https://patilengineeringworks.netlify.app/",
//     image: "/projects/patil.jpg",
//     bgGradient: "from-amber-600/20 to-stone-900/40",
//   },
//   {
//     id: 8,
//     name: "SJR Tyres Industrial Solutions",
//     niche: "A global manufacturing showcase portal highlighting a decade of precision-engineered tyres built for agriculture, commercial transport, and rigorous off-road applications.",
//     link: "https://sj-rfrontend-vann.vercel.app/",
//     image: "/projects/SJR.jpg",
//     bgGradient: "from-sky-600/20 to-blue-900/40",
//   },
//  {
//     id: 9,
//     name: "Invoices & Quotation Generation Suite",
//     niche: "A streamlined financial management and billing platform offering automated quotation builders, customizable invoice templates, tax calculation tools, and secure payment tracking for businesses.",
//     link: "https://billpro-2.onrender.com/",
//     image: "/projects/invoices.jpg",
//     bgGradient: "from-orange-600/20 to-amber-900/40",
//   }
// ];

// const CourseCard = ({ course }) => {
//   return (
//     <div
//       className="group relative w-full rounded-2xl overflow-hidden bg-gradient-to-b from-[#3b2f6a] to-[#1e1635] border border-white/10 shadow-xl hover:shadow-2xl hover:shadow-purple-500/20 transition-all duration-300 hover:-translate-y-1"
//       id="programs"
//     >
//       <div className="relative h-[140px] overflow-hidden">
//         <img
//           src={course.image}
//           alt={course.name}
//           className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
//         />
//         <div className="absolute inset-0 bg-gradient-to-t from-[#1e1635] via-transparent to-transparent" />
//       </div>
//       <div className="p-5 pt-3">
//         <h3 className="text-white font-semibold text-lg leading-tight mb-1">
//           {course.name}
//         </h3>
//         <p className="text-white/50 text-xs leading-relaxed mb-4 line-clamp-3">
//           {course.niche}
//         </p>
//         <div className="flex items-center gap-2.5">
//           <button
//             onClick={() =>
//               course.link !== "#" && window.open(course.link, "_blank")
//             }
//             disabled={course.link === "#"}
//             className="w-full py-2.5 px-4 rounded-full bg-white text-[#1e1635] text-xs font-semibold hover:bg-white/90 transition-colors duration-200 flex items-center justify-center gap-1.5 disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
//           >
//             Live Demo
//             <svg
//               className="w-3.5 h-3.5"
//               fill="none"
//               stroke="currentColor"
//               viewBox="0 0 24 24"
//             >
//               <path
//                 strokeLinecap="round"
//                 strokeLinejoin="round"
//                 strokeWidth={2.5}
//                 d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
//               />
//             </svg>
//           </button>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default function ExploreDetails() {
//   const [activeProject, setActiveProject] = useState(0);
//   const projects = [
//     {
//       title: "NIRMAL DEVELOPERS",
//       client: "Building Tomorrow's Landmarks",
//       image: "/projects/nirmal.jpg",
//     },
//     {
//       title: "VR-enterprises",
//       client: "INVISIBLE SAFETY NETS",
//       image: "/projects/vr.png",
//     },
//     {
//       title: "Nanda Aluminium",
//       client: "Premium Glass & Aluminium",
//       image: "/projects/nanda.jpg",
//     },
//     {
//       title: "GS Homeliness",
//       client: "Brings premium furniture and full-home customisation",
//       image: "/projects/homeliness.jpg",
//     },
//   ];

//   useEffect(() => {
//     const timer = setInterval(() => {
//       setActiveProject((prev) => (prev + 1) % projects.length);
//     }, 3500);
//     return () => clearInterval(timer);
//   }, []);

//   return (
//     <>
//       <style>{`
//         @import url('https://fonts.googleapis.com/css2?family=Nunito:wght@600&display=swap');
//         @keyframes revealUpBehind { 0% { transform: translateY(30%); opacity: 0; } 100% { transform: translateY(0); opacity: 0.95; } }
//         .animate-reveal-behind { animation: revealUpBehind 1.2s cubic-bezier(0.16, 1, 0.3, 1) forwards; }
//       `}</style>

//       <section
//         id="explore"
//         className="relative min-h-screen text-white pt-35 md:pt-70 pb-16 px-4 md:px-6 flex flex-col justify-between bg-cover bg-[center_bottom] bg-no-repeat overflow-hidden"
//         style={{
//           backgroundColor: "#020215",
//         }}
//       >
//         <div className="max-w-7xl mx-auto w-full flex flex-col items-center">
//           <div className="w-full flex justify-between items-center px-4 mb-6">
//             <div className="flex flex-col gap-2">
//               <span className="bg-white/10 backdrop-blur-md px-4 py-1.5 rounded-full text-xs font-medium tracking-wider text-white w-fit border border-white/10">
//                 INNOVATIVE
//               </span>
//               <span className="bg-white/10 backdrop-blur-md px-4 py-1.5 rounded-full text-xs font-medium tracking-wider text-white w-fit border border-white/10 ml-6">
//                 IT-SOLUTIONS
//               </span>
//             </div>
//             <div className="flex flex-col gap-2 items-end">
//               <span className="bg-white/10 backdrop-blur-md px-4 py-1.5 rounded-full text-xs font-medium tracking-wider text-white w-fit border border-white/10">
//                 PROGRAM
//               </span>
//               <span className="bg-white/10 backdrop-blur-md px-4 py-1.5 rounded-full text-xs font-medium tracking-wider text-white w-fit border border-white/10 mr-6">
//                 PRODUCTS
//               </span>
//             </div>
//           </div>

//           <div className="max-w-7xl mx-auto w-full text-center relative flex flex-col items-center">
//             <div className="w-full h-[1px] bg-[#8388FF] mt-4" />
//             <h1
//               className="absolute left-0 right-0 pointer-events-none select-none z-0 animate-reveal-behind text-center overflow-hidden top-8 sm:top-6"
//               style={{
//                 fontSize: "clamp(4rem, 15vw, 18rem)",
//                 fontWeight: 200,
//                 fontFamily: "MuseoModerno",
//                 lineHeight: 1,
//                 color: "rgba(255,255,255,.92)",
//               }}
//             >
//               EXPLORE
//             </h1>

//             <div className="relative w-[90%] sm:w-[380px] md:w-[420px] aspect-[1.5/1] z-20 mt-24 md:mt-36">
//               <div className="absolute inset-0 bg-zinc-800 rounded-xl shadow-2xl opacity-40 transform -rotate-6 -translate-x-6 scale-95 hidden sm:block"></div>
//               <div className="absolute inset-0 bg-zinc-800 rounded-xl shadow-2xl opacity-70 transform -rotate-3 -translate-x-3 scale-98 hidden sm:block"></div>
//               <div className="absolute inset-0 bg-zinc-900 border border-zinc-600/80 rounded-xl shadow-2xl overflow-hidden transform rotate-2">
//                 <div className="h-6 bg-zinc-800/90 flex items-center justify-between px-3 border-b border-zinc-700/50">
//                   <div className="flex gap-1.5">
//                     <div className="w-2 h-2 rounded-full bg-red-500"></div>
//                     <div className="w-2 h-2 rounded-full bg-yellow-500"></div>
//                     <div className="w-2 h-2 rounded-full bg-green-500"></div>
//                   </div>
//                 </div>
//                 <div className="relative w-full h-[calc(100%-24px)] text-left bg-zinc-950">
//                   {projects.map((proj, idx) => (
//                     <div
//                       key={idx}
//                       className={`absolute inset-0 p-6 flex flex-col justify-between transition-opacity duration-700 ${idx === activeProject ? "opacity-100" : "opacity-0"}`}
//                       style={{
//                         backgroundImage: `linear-gradient(to bottom, rgba(0, 0, 0, 0.25) 0%, rgba(0, 0, 0, 0.85) 100%), url(${proj.image})`,
//                         backgroundSize: "cover",
//                         backgroundPosition: "center",
//                       }}
//                     >
//                       {/* Wrapped title and client together in a flex container with controlled spacing */}
//                       <div className="flex flex-col gap-1.5">
//                         <h3 className="text-xl font-extrabold text-white">
//                           {proj.title}
//                         </h3>
//                         <h5 className="text-sm font-medium text-zinc-300">
//                           {proj.client}
//                         </h5>
//                       </div>

//                       <div className="flex items-baseline gap-2">
//                         <span className="text-2xl font-black">{proj.count}</span>
//                         <span className="text-[10px] uppercase">
//                           Projects Completed
//                         </span>
//                       </div>
//                     </div>
//                   ))}
//                 </div>
//               </div>
//             </div>

//             <div className="flex flex-col md:flex-row items-center justify-between gap-8 w-full max-w-6xl mx-auto px-6 mt-10 md:-mt-16 z-30">
//               <div className="text-center md:text-left text-zinc-400 font-nunito text-xl md:text-[25px] tracking-wide w-full">
//                 Ideas, Strategy, Impact
//               </div>
//               <div className="text-center md:text-right text-zinc-400 text-lg md:text-[20px] font-nunito max-w-sm leading-relaxed w-full -mr-6">
//                 Explore our perspective on branding, design, technology and
//                 everything that shapes meaningful experience.
//               </div>
//             </div>

//             <div className="w-full h-[1px] bg-[#8388FF] my-8 md:my-12" />

//             <div className="w-full max-w-6xl mx-auto px-6 z-30">
//               <div className="flex flex-col sm:flex-row gap-6 justify-center items-center mt-6 mb-12 z-20">
//                 <Link
//                   to="/#contactus"
//                   className="group relative inline-flex items-center justify-center bg-white text-[#2032B8] font-bold py-4 px-10 rounded-full shadow-[0_10px_35px_rgba(0,0,0,0.25)] transition-colors duration-300 hover:text-white overflow-hidden cursor-pointer tracking-wide no-underline active:scale-95 touch-manipulation"
//                 >
//                   <div className="absolute inset-0 transition-[clip-path] duration-700 ease-out [clip-path:circle(0%_at_0%_50%)] group-hover:[clip-path:circle(150%_at_0%_50%)] group-active:[clip-path:circle(150%_at_0%_50%)] bg-gradient-to-r from-[#6d28d9] to-[#9333ea]" />
//                   <span className="relative z-10 text-base whitespace-nowrap font-['Nunito',sans-serif]">
//                     Book A Call
//                   </span>
//                 </Link>
//               </div>
//             </div>

//             <div className="max-w-6xl mx-auto w-full mt-6 z-20 px-4">
//               <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
//                 {courses.map((course) => (
//                   <CourseCard key={course.id} course={course} />
//                 ))}
//               </div>
//             </div>
//           </div>
//         </div>
//       </section>
//     </>
//   );
// }


import { useState, useEffect } from "react";
import { Link } from "react-router-dom";

const courses = [
  {
    id: 1,
    name: "Real Estate Property Marketplace",
    niche: "A feature-rich property listing and management platform offering advanced neighborhood search filters, mortgage calculation tools, and direct agent communication for homebuyers and realtors.",
    link: "https://nirmaldevelopers.netlify.app/",
    image: "/projects/nirmal.jpg",
    bgGradient: "from-blue-600/20 to-indigo-900/40",
  },
  {
    id: 2,
    name: "Architectural Aluminium & Glass Solutions",
    niche: "A specialized industrial showcase platform featuring custom facade engineering, structural glazing catalogues, sliding door systems, and automated quotation tools for commercial and residential contractors.",
    link: "https://nandaaluminium.netlify.app/",
    image: "/projects/nanda.jpg",
    bgGradient: "from-cyan-600/20 to-slate-900/40",
  },
  {
    id: 3,
    name: "Architectural Aluminium & Glass Solutions",
    niche: "A specialized industrial showcase platform featuring custom facade engineering, structural glazing catalogues, sliding door systems, and automated quotation tools for commercial and residential contractors.",
    link: "https://vrenterprises-official.netlify.app/",
    image: "/projects/vr.png",
    bgGradient: "from-cyan-600/20 to-slate-900/40",
  },
  {
    id: 4,
    name: "Modern Ergonomic Furniture & Living Suite",
    niche: "A curated digital storefront and interior design showcase offering customizable modular seating, ergonomic office setups, and sustainable wooden decor collections for modern homes and corporate spaces.",
    link: "https://gs-homeliness.onrender.com/",
    image: "/projects/homeliness.jpg",
    bgGradient: "from-amber-600/20 to-stone-900/40",
  },
  {
    id: 5,
    name: "DN Shoppy",
    niche: "An exquisite digital boutique and showcase platform featuring handcrafted fine jewellery, artisanal leather goods, and premium lifestyle accessories with immersive high-resolution galleries and secure inquiry tools.",
    link: "https://dnshoppy.onrender.com/",
    image: "/projects/dnshoppy.jpg",
    bgGradient: "from-rose-600/20 to-amber-900/40",
  },
  {
    id: 6,
    name: "Novel Enterprises Industrial Solutions",
    niche: "A specialized manufacturing and supply showcase portal delivering high-quality material handling equipment and customized industrial solutions for commercial and enterprise operations.",
    link: "https://novelmhe.com/",
    image: "/projects/novel.jpg",
    bgGradient: "from-purple-600/20 to-violet-900/40",
  },
  {
    id: 7,
    name: "Patil Engineering Works",
    niche: "A specialized custom fabrication and advanced boiler works portal showcasing over two decades of precision engineering expertise, bespoke industrial solutions, and state-of-the-art manufacturing facilities.",
    link: "https://patilengineeringworks.netlify.app/",
    image: "/projects/patil.jpg",
    bgGradient: "from-amber-600/20 to-stone-900/40",
  },
  {
    id: 8,
    name: "SJR Tyres Industrial Solutions",
    niche: "A global manufacturing showcase portal highlighting a decade of precision-engineered tyres built for agriculture, commercial transport, and rigorous off-road applications.",
    link: "https://sj-rfrontend-vann.vercel.app/",
    image: "/projects/SJR.jpg",
    bgGradient: "from-sky-600/20 to-blue-900/40",
  },
  {
    id: 9,
    name: "Invoices & Quotation Generation Suite",
    niche: "A streamlined financial management and billing platform offering automated quotation builders, customizable invoice templates, tax calculation tools, and secure payment tracking for businesses.",
    link: "https://billpro-2.onrender.com/",
    image: "/projects/invoices.jpg",
    bgGradient: "from-orange-600/20 to-amber-900/40",
  }
];

const CourseCard = ({ course }) => {
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <div
      className="group relative w-full rounded-2xl overflow-hidden bg-gradient-to-b from-[#3b2f6a] to-[#1e1635] border border-white/10 shadow-xl hover:shadow-2xl hover:shadow-purple-500/20 transition-all duration-300 hover:-translate-y-1 flex flex-col justify-between"
      id="programs"
    >
      <div>
        <div className="relative h-[140px] overflow-hidden">
          <img
            src={course.image}
            alt={course.name}
            loading="lazy"
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#1e1635] via-transparent to-transparent" />
        </div>
        <div className="p-5 pt-3">
          <h3 className="text-white font-semibold text-lg leading-tight mb-1">
            {course.name}
          </h3>
          <p className={`text-white/50 text-xs leading-relaxed mb-3 ${isExpanded ? "" : "line-clamp-3"}`}>
            {course.niche}
          </p>
          
          <button
            onClick={() => setIsExpanded(!isExpanded)}
            className="text-purple-300 hover:text-white text-xs font-semibold mb-4 transition-colors duration-200 cursor-pointer block underline underline-offset-2"
          >
            {isExpanded ? "View Less" : "View More"}
          </button>
        </div>
      </div>

      <div className="p-5 pt-0">
        <div className="flex items-center gap-2.5">
          <button
            onClick={() =>
              course.link !== "#" && window.open(course.link, "_blank")
            }
            disabled={course.link === "#"}
            className="group/btn relative w-full py-2.5 px-4 rounded-full bg-white text-[#1e1635] text-xs font-semibold hover:text-white transition-colors duration-300 overflow-hidden cursor-pointer flex items-center justify-center gap-1.5 disabled:opacity-50 disabled:cursor-not-allowed shadow-md"
          >
            <div className="absolute inset-0 transition-[clip-path] duration-700 ease-out [clip-path:circle(0%_at_0%_50%)] group-hover/btn:[clip-path:circle(150%_at_0%_50%)] group-active/btn:[clip-path:circle(150%_at_0%_50%)] bg-gradient-to-r from-[#6d28d9] to-[#9333ea]" />
            <span className="relative z-10 flex items-center gap-1.5 font-['Nunito',sans-serif]">
              Live Demo
              <svg
                className="w-3.5 h-3.5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2.5}
                  d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
                />
              </svg>
            </span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default function ExploreDetails() {
  const [activeProject, setActiveProject] = useState(0);
  const [showAllCourses, setShowAllCourses] = useState(false);

  const projects = [
    {
      title: "NIRMAL DEVELOPERS",
      client: "Building Tomorrow's Landmarks",
      image: "/projects/nirmal.jpg",
    },
    {
      title: "VR-enterprises",
      client: "INVISIBLE SAFETY NETS",
      image: "/projects/vr.png",
    },
    {
      title: "Nanda Aluminium",
      client: "Premium Glass & Aluminium",
      image: "/projects/nanda.jpg",
    },
    {
      title: "GS Homeliness",
      client: "Brings premium furniture and full-home customisation",
      image: "/projects/homeliness.jpg",
    },
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveProject((prev) => (prev + 1) % projects.length);
    }, 3500);
    return () => clearInterval(timer);
  }, []);

  const displayedCourses = showAllCourses ? courses : courses.slice(0, 4);

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Nunito:wght@600&display=swap');
        @keyframes revealUpBehind { 0% { transform: translateY(30%); opacity: 0; } 100% { transform: translateY(0); opacity: 0.95; } }
        .animate-reveal-behind { animation: revealUpBehind 1.2s cubic-bezier(0.16, 1, 0.3, 1) forwards; }
      `}</style>

      <section
        id="explore"
        className="relative min-h-screen text-white pt-35 md:pt-70 pb-16 px-4 md:px-6 flex flex-col justify-between bg-cover bg-[center_bottom] bg-no-repeat overflow-hidden"
        style={{
          backgroundColor: "#020215",
        }}
      >
        <div className="max-w-7xl mx-auto w-full flex flex-col items-center">
          <div className="w-full flex justify-between items-center px-4 mb-6">
            <div className="flex flex-col gap-2">
              <span className="bg-white/10 backdrop-blur-md px-4 py-1.5 rounded-full text-xs font-medium tracking-wider text-white w-fit border border-white/10">
                INNOVATIVE
              </span>
              <span className="bg-white/10 backdrop-blur-md px-4 py-1.5 rounded-full text-xs font-medium tracking-wider text-white w-fit border border-white/10 ml-6">
                IT-SOLUTIONS
              </span>
            </div>
            <div className="flex flex-col gap-2 items-end">
              <span className="bg-white/10 backdrop-blur-md px-4 py-1.5 rounded-full text-xs font-medium tracking-wider text-white w-fit border border-white/10">
                PROGRAM
              </span>
              <span className="bg-white/10 backdrop-blur-md px-4 py-1.5 rounded-full text-xs font-medium tracking-wider text-white w-fit border border-white/10 mr-6">
                PRODUCTS
              </span>
            </div>
          </div>

          <div className="max-w-7xl mx-auto w-full text-center relative flex flex-col items-center">
            <div className="w-full h-[1px] bg-[#8388FF] mt-4" />
            <h1
              className="absolute left-0 right-0 pointer-events-none select-none z-0 animate-reveal-behind text-center overflow-hidden top-8 sm:top-6"
              style={{
                fontSize: "clamp(4rem, 15vw, 18rem)",
                fontWeight: 200,
                fontFamily: "MuseoModerno",
                lineHeight: 1,
                color: "rgba(255,255,255,.92)",
              }}
            >
              EXPLORE
            </h1>

            <div className="relative w-[90%] sm:w-[380px] md:w-[420px] aspect-[1.5/1] z-20 mt-24 md:mt-36">
              <div className="absolute inset-0 bg-zinc-800 rounded-xl shadow-2xl opacity-40 transform -rotate-6 -translate-x-6 scale-95 hidden sm:block"></div>
              <div className="absolute inset-0 bg-zinc-800 rounded-xl shadow-2xl opacity-70 transform -rotate-3 -translate-x-3 scale-98 hidden sm:block"></div>
              <div className="absolute inset-0 bg-zinc-900 border border-zinc-600/80 rounded-xl shadow-2xl overflow-hidden transform rotate-2">
                <div className="h-6 bg-zinc-800/90 flex items-center justify-between px-3 border-b border-zinc-700/50">
                  <div className="flex gap-1.5">
                    <div className="w-2 h-2 rounded-full bg-red-500"></div>
                    <div className="w-2 h-2 rounded-full bg-yellow-500"></div>
                    <div className="w-2 h-2 rounded-full bg-green-500"></div>
                  </div>
                </div>
                <div className="relative w-full h-[calc(100%-24px)] text-left bg-zinc-950">
                  {projects.map((proj, idx) => (
                    <div
                      key={idx}
                      className={`absolute inset-0 p-6 flex flex-col justify-between transition-opacity duration-700 ${idx === activeProject ? "opacity-100" : "opacity-0"}`}
                      style={{
                        backgroundImage: `linear-gradient(to bottom, rgba(0, 0, 0, 0.25) 0%, rgba(0, 0, 0, 0.85) 100%), url(${proj.image})`,
                        backgroundSize: "cover",
                        backgroundPosition: "center",
                      }}
                    >
                      <div className="flex flex-col gap-1.5">
                        <h3 className="text-xl font-extrabold text-white">
                          {proj.title}
                        </h3>
                        <h5 className="text-sm font-medium text-zinc-300">
                          {proj.client}
                        </h5>
                      </div>

                      <div className="flex items-baseline gap-2">
                        <span className="text-2xl font-black">{proj.count}</span>
                        <span className="text-[10px] uppercase">
                          Projects Completed
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="flex flex-col md:flex-row items-center justify-between gap-8 w-full max-w-6xl mx-auto px-6 mt-10 md:-mt-16 z-30">
              <div className="text-center md:text-left text-zinc-400 font-nunito text-xl md:text-[25px] tracking-wide w-full">
                Ideas, Strategy, Impact
              </div>
              <div className="text-center md:text-right text-zinc-400 text-lg md:text-[20px] font-nunito max-w-sm leading-relaxed w-full -mr-6">
                Explore our perspective on branding, design, technology and
                everything that shapes meaningful experience.
              </div>
            </div>

            <div className="w-full h-[1px] bg-[#8388FF] my-8 md:my-12" />

            <div className="w-full max-w-6xl mx-auto px-6 z-30">
              <div className="flex flex-col sm:flex-row gap-6 justify-center items-center mt-6 mb-12 z-20">
                <Link
                  to="/#contactus"
                  className="group relative inline-flex items-center justify-center bg-white text-[#2032B8] font-bold py-4 px-10 rounded-full shadow-[0_10px_35px_rgba(0,0,0,0.25)] transition-colors duration-300 hover:text-white overflow-hidden cursor-pointer tracking-wide no-underline active:scale-95 touch-manipulation"
                >
                  <div className="absolute inset-0 transition-[clip-path] duration-700 ease-out [clip-path:circle(0%_at_0%_50%)] group-hover:[clip-path:circle(150%_at_0%_50%)] group-active:[clip-path:circle(150%_at_0%_50%)] bg-gradient-to-r from-[#6d28d9] to-[#9333ea]" />
                  <span className="relative z-10 text-base whitespace-nowrap font-['Nunito',sans-serif]">
                    Book A Call
                  </span>
                </Link>
              </div>
            </div>

            <div className="max-w-6xl mx-auto w-full mt-6 z-20 px-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {displayedCourses.map((course) => (
                  <CourseCard key={course.id} course={course} />
                ))}
              </div>

              {courses.length > 4 && (
                <div className="flex justify-center mt-12">
                  <button
                    onClick={() => setShowAllCourses(!showAllCourses)}
                    className="group relative inline-flex items-center justify-center bg-white text-[#2032B8] font-bold py-3.5 px-8 rounded-full shadow-[0_10px_35px_rgba(0,0,0,0.25)] transition-colors duration-300 hover:text-white overflow-hidden cursor-pointer tracking-wide no-underline active:scale-95 touch-manipulation"
                  >
                    <div className="absolute inset-0 transition-[clip-path] duration-700 ease-out [clip-path:circle(0%_at_0%_50%)] group-hover:[clip-path:circle(150%_at_0%_50%)] group-active:[clip-path:circle(150%_at_0%_50%)] bg-gradient-to-r from-[#6d28d9] to-[#9333ea]" />
                    <span className="relative z-10 text-sm whitespace-nowrap font-['Nunito',sans-serif]">
                      {showAllCourses ? "View Less Projects" : "View More Projects"}
                    </span>
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
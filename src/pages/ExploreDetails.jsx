
// import { useState, useEffect } from "react";
// import { Link } from "react-router-dom";

// const courses = [
//   {
//     id: 1,
//     name: "Real Estate Property Marketplace",
//     niche: "A feature-rich property listing and management platform offering advanced neighborhood search filters, mortgage calculation tools, and direct agent communication for homebuyers and realtors.",
//     link: "https://nirmaldevelopers.netlify.app/",
//     image: "/projects/nirmal.jpg",
//   },
//   {
//     id: 2,
//     name: "Architectural Aluminium & Glass Solutions",
//     niche: "A specialized industrial showcase platform featuring custom facade engineering, structural glazing catalogues, sliding door systems, and automated quotation tools for commercial and residential contractors.",
//     link: "https://nandaaluminium.netlify.app/",
//     image: "/projects/nanda.jpg",
//   },
//   {
//     id: 3,
//     name: "Architectural Aluminium & Glass Solutions",
//     niche: "A specialized industrial showcase platform featuring custom facade engineering, structural glazing catalogues, sliding door systems, and automated quotation tools for commercial and residential contractors.",
//     link: "https://vrenterprises-official.netlify.app/",
//     image: "/projects/vr.png",
//   },
//   {
//     id: 4,
//     name: "Modern Ergonomic Furniture & Living Suite",
//     niche: "A curated digital storefront and interior design showcase offering customizable modular seating, ergonomic office setups, and sustainable wooden decor collections for modern homes and corporate spaces.",
//     link: "https://gs-homeliness.onrender.com/",
//     image: "/projects/homeliness.jpg",
//   },
//   {
//     id: 5,
//     name: "DN Shoppy",
//     niche: "An exquisite digital boutique and showcase platform featuring handcrafted fine jewellery, artisanal leather goods, and premium lifestyle accessories with immersive high-resolution galleries and secure inquiry tools.",
//     link: "https://dnshoppy.onrender.com/",
//     image: "/projects/dnshoppy.jpg",
//   },
//   {
//     id: 6,
//     name: "Novel Enterprises Industrial Solutions",
//     niche: "A specialized manufacturing and supply showcase portal delivering high-quality material handling equipment and customized industrial solutions for commercial and enterprise operations.",
//     link: "https://novelmhe.com/",
//     image: "/projects/novel.jpg",
//   },
//   {
//     id: 7,
//     name: "Patil Engineering Works",
//     niche: "A specialized custom fabrication and advanced boiler works portal showcasing over two decades of precision engineering expertise, bespoke industrial solutions, and state-of-the-art manufacturing facilities.",
//     link: "https://patilengineeringworks.netlify.app/",
//     image: "/projects/patil.jpg",
//   },
//   {
//     id: 8,
//     name: "SJR Tyres Industrial Solutions",
//     niche: "A global manufacturing showcase portal highlighting a decade of precision-engineered tyres built for agriculture, commercial transport, and rigorous off-road applications.",
//     link: "https://sj-rfrontend-vann.vercel.app/",
//     image: "/projects/SJR.jpg",
//   },
//   {
//     id: 9,
//     name: "Invoices & Quotation Generation Suite",
//     niche: "A streamlined financial management and billing platform offering automated quotation builders, customizable invoice templates, tax calculation tools, and secure payment tracking for businesses.",
//     link: "https://billpro-2.onrender.com/",
//     image: "/projects/invoices.jpg",
//   }
// ];

// const CourseCard = ({ course }) => {
//   const [isExpanded, setIsExpanded] = useState(false);

//   return (
//     <div
//       className="group relative w-full rounded-2xl overflow-hidden bg-gradient-to-b from-[#3b2f6a] to-[#1e1635] border border-white/10 shadow-xl hover:shadow-2xl hover:shadow-purple-500/25 transition-all duration-300 hover:-translate-y-1 flex flex-col justify-between"
//       id="programs"
//     >
//       <div>
//         <div className="relative h-36 sm:h-40 overflow-hidden">
//           <img
//             src={course.image}
//             alt={course.name}
//             loading="lazy"
//             className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
//           />
//           <div className="absolute inset-0 bg-gradient-to-t from-[#1e1635] via-transparent to-transparent" />
//         </div>
//         <div className="p-4 sm:p-5 pt-3">
//           <h3 className="text-white font-semibold text-base sm:text-lg leading-tight mb-1.5">
//             {course.name}
//           </h3>
//           <p className={`text-white/60 text-xs sm:text-sm leading-relaxed mb-2 ${isExpanded ? "" : "line-clamp-3"}`}>
//             {course.niche}
//           </p>

//           <button
//             onClick={() => setIsExpanded(!isExpanded)}
//             className="text-purple-300 hover:text-white text-xs font-semibold mb-3 transition-colors duration-200 cursor-pointer block underline underline-offset-2 touch-manipulation"
//           >
//             {isExpanded ? "View Less" : "View More"}
//           </button>
//         </div>
//       </div>

//       <div className="p-4 sm:p-5 pt-0">
//         <div className="flex items-center gap-2.5">
//           <button
//             onClick={() =>
//               course.link !== "#" && window.open(course.link, "_blank")
//             }
//             disabled={course.link === "#"}
//             className="group/btn relative w-full py-2.5 px-4 rounded-full bg-white text-[#1e1635] text-xs sm:text-sm font-semibold hover:text-white transition-colors duration-300 overflow-hidden cursor-pointer flex items-center justify-center gap-1.5 disabled:opacity-50 disabled:cursor-not-allowed shadow-md touch-manipulation"
//           >
//             <div className="absolute inset-0 transition-[clip-path] duration-700 ease-out [clip-path:circle(0%_at_0%_50%)] group-hover/btn:[clip-path:circle(150%_at_0%_50%)] group-active/btn:[clip-path:circle(150%_at_0%_50%)] bg-gradient-to-r from-[#6d28d9] to-[#9333ea]" />
//             <span className="relative z-10 flex items-center gap-1.5 font-['Nunito',sans-serif]">
//               Live Demo
//               <svg
//                 className="w-3.5 h-3.5"
//                 fill="none"
//                 stroke="currentColor"
//                 viewBox="0 0 24 24"
//               >
//                 <path
//                   strokeLinecap="round"
//                   strokeLinejoin="round"
//                   strokeWidth={2.5}
//                   d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
//                 />
//               </svg>
//             </span>
//           </button>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default function ExploreDetails() {
//   const [activeProject, setActiveProject] = useState(0);
//   const [showAllCourses, setShowAllCourses] = useState(false);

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

//   const displayedCourses = showAllCourses ? courses : courses.slice(0, 4);

//   return (
//     <>
//       <style>{`
//         @import url('https://fonts.googleapis.com/css2?family=Nunito:wght@600&display=swap');
//         @keyframes revealUpBehind { 0% { transform: translateY(30%); opacity: 0; } 100% { transform: translateY(0); opacity: 0.95; } }
//         .animate-reveal-behind { animation: revealUpBehind 1.2s cubic-bezier(0.16, 1, 0.3, 1) forwards; }
//       `}</style>

//       <section
//         id="explore"
//         className="relative min-h-screen text-white pt-24 sm:pt-36 md:pt-75 pb-16 px-4 sm:px-6 flex flex-col justify-between bg-cover bg-[center_bottom] bg-no-repeat overflow-hidden"
//         style={{
//           backgroundColor: "#020215",
//         }}
//       >
//         <div className="max-w-7xl mx-auto w-full flex flex-col items-center">
//           {/* Top Badge Headings */}
//           <div className="w-full flex justify-between items-center px-2 sm:px-4 mb-4 sm:mb-6">
//             <div className="flex flex-col gap-1.5 sm:gap-2">
//               <span className="bg-white/10 backdrop-blur-md px-3 sm:px-4 py-1.5 rounded-full text-[10px] sm:text-xs font-medium tracking-wider text-white w-fit border border-white/10">
//                 INNOVATIVE
//               </span>
//               <span className="bg-white/10 backdrop-blur-md px-3 sm:px-4 py-1.5 rounded-full text-[10px] sm:text-xs font-medium tracking-wider text-white w-fit border border-white/10 ml-4 sm:ml-6">
//                 IT-SOLUTIONS
//               </span>
//             </div>
//             <div className="flex flex-col gap-1.5 sm:gap-2 items-end">
//               <span className="bg-white/10 backdrop-blur-md px-3 sm:px-4 py-1.5 rounded-full text-[10px] sm:text-xs font-medium tracking-wider text-white w-fit border border-white/10">
//                 PROGRAM
//               </span>
//               <span className="bg-white/10 backdrop-blur-md px-3 sm:px-4 py-1.5 rounded-full text-[10px] sm:text-xs font-medium tracking-wider text-white w-fit border border-white/10 mr-4 sm:mr-6">
//                 PRODUCTS
//               </span>
//             </div>
//           </div>

//           <div className="max-w-7xl mx-auto w-full text-center relative flex flex-col items-center">
//             <div className="w-full h-[1px] bg-[#8388FF] mt-2 sm:mt-4" />

//             <h1
//               className="absolute left-0 right-0 pointer-events-none select-none z-0 animate-reveal-behind text-center overflow-hidden top-4 sm:top-6"
//               style={{
//                 fontSize: "clamp(3.5rem, 14vw, 18rem)",
//                 fontWeight: 200,
//                 fontFamily: "MuseoModerno",
//                 lineHeight: 1,
//                 color: "rgba(255,255,255,.92)",
//               }}
//             >
//               EXPLORE
//             </h1>

//             {/* Active Project Mockup Card */}
//             <div className="relative w-[92%] sm:w-[380px] md:w-[420px] aspect-[1.5/1] z-25 mt-20 sm:mt-28 md:mt-36">
//               <div className="absolute inset-0 bg-zinc-800 rounded-xl shadow-2xl opacity-40 transform -rotate-6 -translate-x-6 scale-95 hidden sm:block"></div>
//               <div className="absolute inset-0 bg-zinc-800 rounded-xl shadow-2xl opacity-70 transform -rotate-3 -translate-x-3 scale-98 hidden sm:block"></div>
//               <div className="absolute inset-0 bg-zinc-900 border border-zinc-600/80 rounded-xl shadow-2xl overflow-hidden transform rotate-0 sm:rotate-2">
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
//                       className={`absolute inset-0 p-4 sm:p-6 flex flex-col justify-between transition-opacity duration-700 ${idx === activeProject ? "opacity-100" : "opacity-0"}`}
//                       style={{
//                         backgroundImage: `linear-gradient(to bottom, rgba(0, 0, 0, 0.3) 0%, rgba(0, 0, 0, 0.85) 100%), url(${proj.image})`,
//                         backgroundSize: "cover",
//                         backgroundPosition: "center",
//                       }}
//                     >
//                       <div className="flex flex-col gap-1">
//                         <h3 className="text-lg sm:text-xl font-extrabold text-white tracking-wide">
//                           {proj.title}
//                         </h3>
//                         <h5 className="text-xs sm:text-sm font-medium text-zinc-300">
//                           {proj.client}
//                         </h5>
//                       </div>

//                       <div className="flex items-baseline gap-2">
//                         <span className="text-[10px] uppercase text-zinc-300 tracking-wider">
//                           Featured Showcase Product
//                         </span>
//                       </div>
//                     </div>
//                   ))}
//                 </div>
//               </div>
//             </div>

//             {/* Subtext description section */}
//             <div className="flex flex-col md:flex-row items-center justify-between gap-4 sm:gap-8 w-full max-w-6xl mx-auto px-4 sm:px-6 mt-12 sm:mt-16 md:-mt-16 z-30">
//               <div className="text-center md:text-left text-zinc-400 font-nunito text-lg sm:text-xl md:text-[25px] tracking-wide w-full">
//                 Ideas, Strategy, Impact
//               </div>
//               <div className="text-center md:text-right text-zinc-400 text-sm sm:text-base md:text-[20px] font-nunito max-w-sm leading-relaxed w-full">
//                 Explore our perspective on branding, design, technology and
//                 everything that shapes meaningful experience.
//               </div>
//             </div>

//             <div className="w-full h-[1px] bg-[#8388FF] my-8 sm:my-12" />

//             {/* Call to action button */}
//             <div className="w-full max-w-6xl mx-auto px-4 sm:px-6 z-30">
//               <div className="flex flex-col sm:flex-row gap-6 justify-center items-center mt-2 mb-8 sm:mb-12 z-20">
//                 <Link
//                   to="/#contactus"
//                   className="group relative inline-flex items-center justify-center bg-white text-[#2032B8] font-bold py-3.5 sm:py-4 px-8 sm:px-10 rounded-full shadow-[0_10px_35px_rgba(0,0,0,0.25)] transition-colors duration-300 hover:text-white overflow-hidden cursor-pointer tracking-wide no-underline active:scale-95 touch-manipulation"
//                 >
//                   <div className="absolute inset-0 transition-[clip-path] duration-700 ease-out [clip-path:circle(0%_at_0%_50%)] group-hover:[clip-path:circle(150%_at_0%_50%)] group-active:[clip-path:circle(150%_at_0%_50%)] bg-gradient-to-r from-[#6d28d9] to-[#9333ea]" />
//                   <span className="relative z-10 text-sm sm:text-base whitespace-nowrap font-['Nunito',sans-serif]">
//                     Book A Call
//                   </span>
//                 </Link>
//               </div>
//             </div>

//             {/* Course Cards / Projects Grid */}
//             <div className="max-w-6xl mx-auto w-full mt-2 z-20 px-2 sm:px-4">
//               <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
//                 {displayedCourses.map((course) => (
//                   <CourseCard key={course.id} course={course} />
//                 ))}
//               </div>

//               {courses.length > 4 && (
//                 <div className="flex justify-center mt-10 sm:mt-12">
//                   <button
//                     onClick={() => setShowAllCourses(!showAllCourses)}
//                     className="group relative inline-flex items-center justify-center bg-white text-[#2032B8] font-bold py-3.5 px-8 rounded-full shadow-[0_10px_35px_rgba(0,0,0,0.25)] transition-colors duration-300 hover:text-white overflow-hidden cursor-pointer tracking-wide no-underline active:scale-95 touch-manipulation"
//                   >
//                     <div className="absolute inset-0 transition-[clip-path] duration-700 ease-out [clip-path:circle(0%_at_0%_50%)] group-hover:[clip-path:circle(150%_at_0%_50%)] group-active:[clip-path:circle(150%_at_0%_50%)] bg-gradient-to-r from-[#6d28d9] to-[#9333ea]" />
//                     <span className="relative z-10 text-sm whitespace-nowrap font-['Nunito',sans-serif]">
//                       {showAllCourses ? "View Less Projects" : "View More Projects"}
//                     </span>
//                   </button>
//                 </div>
//               )}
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
//     niche:
//       "A feature-rich property listing and management platform offering advanced neighborhood search filters, mortgage calculation tools, and direct agent communication for homebuyers and realtors.",
//     link: "https://nirmaldevelopers.netlify.app/",
//     image: "/projects/nirmal.jpg",
//   },
//   {
//     id: 2,
//     name: "Architectural Aluminium & Glass Solutions",
//     niche:
//       "A specialized industrial showcase platform featuring custom facade engineering, structural glazing catalogues, sliding door systems, and automated quotation tools for commercial and residential contractors.",
//     link: "https://nandaaluminium.netlify.app/",
//     image: "/projects/nanda.jpg",
//   },
//   {
//     id: 3,
//     name: "Architectural Aluminium & Glass Solutions",
//     niche:
//       "A specialized industrial showcase platform featuring custom facade engineering, structural glazing catalogues, sliding door systems, and automated quotation tools for commercial and residential contractors.",
//     link: "https://vrenterprises-official.netlify.app/",
//     image: "/projects/vr.png",
//   },
//   {
//     id: 4,
//     name: "Modern Ergonomic Furniture & Living Suite",
//     niche:
//       "A curated digital storefront and interior design showcase offering customizable modular seating, ergonomic office setups, and sustainable wooden decor collections for modern homes and corporate spaces.",
//     link: "https://gs-homeliness.onrender.com/",
//     image: "/projects/homeliness.jpg",
//   },
//   {
//     id: 5,
//     name: "DN Shoppy",
//     niche:
//       "An exquisite digital boutique and showcase platform featuring handcrafted fine jewellery, artisanal leather goods, and premium lifestyle accessories with immersive high-resolution galleries and secure inquiry tools.",
//     link: "https://dnshoppy.onrender.com/",
//     image: "/projects/dnshoppy.jpg",
//   },
//   {
//     id: 6,
//     name: "Novel Enterprises Industrial Solutions",
//     niche:
//       "A specialized manufacturing and supply showcase portal delivering high-quality material handling equipment and customized industrial solutions for commercial and enterprise operations.",
//     link: "https://novelmhe.com/",
//     image: "/projects/novel.jpg",
//   },
//   {
//     id: 7,
//     name: "Patil Engineering Works",
//     niche:
//       "A specialized custom fabrication and advanced boiler works portal showcasing over two decades of precision engineering expertise, bespoke industrial solutions, and state-of-the-art manufacturing facilities.",
//     link: "https://patilengineeringworks.netlify.app/",
//     image: "/projects/patil.jpg",
//   },
//   {
//     id: 8,
//     name: "SJR Tyres Industrial Solutions",
//     niche:
//       "A global manufacturing showcase portal highlighting a decade of precision-engineered tyres built for agriculture, commercial transport, and rigorous off-road applications.",
//     link: "https://sj-rfrontend-vann.vercel.app/",
//     image: "/projects/SJR.jpg",
//   },
//   {
//     id: 9,
//     name: "Invoices & Quotation Generation Suite",
//     niche:
//       "A streamlined financial management and billing platform offering automated quotation builders, customizable invoice templates, tax calculation tools, and secure payment tracking for businesses.",
//     link: "https://billpro-2.onrender.com/",
//     image: "/projects/invoices.jpg",
//   },
// ];

// const CourseCard = ({ course }) => {
//   const [isExpanded, setIsExpanded] = useState(false);

//   return (
//     <div
//       className="group relative w-full rounded-2xl overflow-hidden bg-gradient-to-b from-[#3b2f6a] to-[#1e1635] border border-white/10 shadow-xl hover:shadow-2xl hover:shadow-purple-500/25 transition-all duration-300 hover:-translate-y-1 flex flex-col justify-between"
//       id="programs"
//     >
//       <div>
//         <div className="relative h-36 sm:h-40 overflow-hidden">
//           <img
//             src={course.image}
//             alt={course.name}
//             loading="lazy"
//             className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
//           />
//           <div className="absolute inset-0 bg-gradient-to-t from-[#1e1635] via-transparent to-transparent" />
//         </div>
//         <div className="p-4 sm:p-5 pt-3">
//           <h3 className="text-white font-semibold text-base sm:text-lg leading-tight mb-1.5">
//             {course.name}
//           </h3>
//           <p
//             className={`text-white/60 text-xs sm:text-sm leading-relaxed mb-2 ${isExpanded ? "" : "line-clamp-3"}`}
//           >
//             {course.niche}
//           </p>

//           <button
//             onClick={() => setIsExpanded(!isExpanded)}
//             className="text-purple-300 hover:text-white text-xs font-semibold mb-3 transition-colors duration-200 cursor-pointer block underline underline-offset-2 touch-manipulation"
//           >
//             {isExpanded ? "View Less" : "View More"}
//           </button>
//         </div>
//       </div>

//       <div className="p-4 sm:p-5 pt-0">
//         <div className="flex items-center gap-2.5">
//           <button
//             onClick={() =>
//               course.link !== "#" && window.open(course.link, "_blank")
//             }
//             disabled={course.link === "#"}
//             className="group/btn relative w-full py-2.5 px-4 rounded-full bg-white text-[#1e1635] text-xs sm:text-sm font-semibold hover:text-white transition-colors duration-300 overflow-hidden cursor-pointer flex items-center justify-center gap-1.5 disabled:opacity-50 disabled:cursor-not-allowed shadow-md touch-manipulation"
//           >
//             <div className="absolute inset-0 transition-[clip-path] duration-700 ease-out [clip-path:circle(0%_at_0%_50%)] group-hover/btn:[clip-path:circle(150%_at_0%_50%)] group-active/btn:[clip-path:circle(150%_at_0%_50%)] bg-gradient-to-r from-[#6d28d9] to-[#9333ea]" />
//             <span className="relative z-10 flex items-center gap-1.5 font-['Nunito',sans-serif]">
//               Live Demo
//               <svg
//                 className="w-3.5 h-3.5"
//                 fill="none"
//                 stroke="currentColor"
//                 viewBox="0 0 24 24"
//               >
//                 <path
//                   strokeLinecap="round"
//                   strokeLinejoin="round"
//                   strokeWidth={2.5}
//                   d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
//                 />
//               </svg>
//             </span>
//           </button>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default function ExploreDetails() {
//   const [activeProject, setActiveProject] = useState(0);
//   const [showAllCourses, setShowAllCourses] = useState(false);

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

//   const displayedCourses = showAllCourses ? courses : courses.slice(0, 4);

//   return (
//     <>
//       <style>{`
//         @import url('https://fonts.googleapis.com/css2?family=Nunito:wght@600&display=swap');
//         @keyframes revealUpBehind { 0% { transform: translateY(30%); opacity: 0; } 100% { transform: translateY(0); opacity: 0.95; } }
//         .animate-reveal-behind { animation: revealUpBehind 1.2s cubic-bezier(0.16, 1, 0.3, 1) forwards; }
//       `}</style>

//       <section
//         id="explore"
//         className="relative min-h-screen text-white pt-24 sm:pt-36 md:pt-32 pb-16 px-4 sm:px-6 flex flex-col justify-between bg-cover bg-[center_bottom] bg-no-repeat overflow-hidden"
//         style={{
//           backgroundColor: "#020215",
//         }}
//       >
//         <div className="max-w-7xl mx-auto w-full flex flex-col items-center">
//           {/* Top Badge Headings */}
//           <div className="w-full flex justify-between items-center px-2 sm:px-4 mb-4 sm:mb-6">
//             <div className="flex flex-col gap-1.5 sm:gap-2">
//               <span className="bg-white/10 backdrop-blur-md px-3 sm:px-4 py-1.5 rounded-full text-[10px] sm:text-xs font-medium tracking-wider text-white w-fit border border-white/10">
//                 INNOVATIVE
//               </span>
//               <span className="bg-white/10 backdrop-blur-md px-3 sm:px-4 py-1.5 rounded-full text-[10px] sm:text-xs font-medium tracking-wider text-white w-fit border border-white/10 ml-4 sm:ml-6">
//                 IT-SOLUTIONS
//               </span>
//             </div>
//             <div className="flex flex-col gap-1.5 sm:gap-2 items-end">
//               <span className="bg-white/10 backdrop-blur-md px-3 sm:px-4 py-1.5 rounded-full text-[10px] sm:text-xs font-medium tracking-wider text-white w-fit border border-white/10">
//                 PROGRAM
//               </span>
//               <span className="bg-white/10 backdrop-blur-md px-3 sm:px-4 py-1.5 rounded-full text-[10px] sm:text-xs font-medium tracking-wider text-white w-fit border border-white/10 mr-4 sm:mr-6">
//                 PRODUCTS
//               </span>
//             </div>
//           </div>

//           <div className="max-w-7xl mx-auto w-full text-center relative flex flex-col items-center">
//             <div className="w-full h-[1px] bg-[#8388FF] mt-2 sm:mt-4" />

//             <h1
//               className="absolute left-0 right-0 pointer-events-none select-none z-0 animate-reveal-behind text-center overflow-hidden top-4 sm:top-6"
//               style={{
//                 fontSize: "clamp(3.5rem, 14vw, 18rem)",
//                 fontWeight: 200,
//                 fontFamily: "MuseoModerno",
//                 lineHeight: 1,
//                 color: "rgba(255,255,255,.92)",
//               }}
//             >
//               EXPLORE
//             </h1>

//             {/* Active Project Mockup Card */}
//             <div className="relative w-[92%] sm:w-[380px] md:w-[420px] aspect-[1.5/1] z-25 mt-20 sm:mt-28 md:mt-36 ">
//               <div className="absolute inset-0 bg-zinc-800 rounded-xl shadow-2xl opacity-40 transform -rotate-6 -translate-x-6 scale-95 hidden sm:block"></div>
//               <div className="absolute inset-0 bg-zinc-800 rounded-xl shadow-2xl opacity-70 transform -rotate-3 -translate-x-3 scale-98 hidden sm:block"></div>
//               <div className="absolute inset-0 bg-zinc-900 border border-zinc-600/80 rounded-xl shadow-2xl overflow-hidden transform rotate-0 sm:rotate-2">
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
//                       className={`absolute inset-0 p-4 sm:p-6 flex flex-col justify-between transition-opacity duration-700 ${idx === activeProject ? "opacity-100" : "opacity-0"}`}
//                       style={{
//                         backgroundImage: `linear-gradient(to bottom, rgba(0, 0, 0, 0.3) 0%, rgba(0, 0, 0, 0.85) 100%), url(${proj.image})`,
//                         backgroundSize: "cover",
//                         backgroundPosition: "center",
//                       }}
//                     >
//                       <div className="flex flex-col gap-1">
//                         <h3 className="text-lg sm:text-xl font-extrabold text-white tracking-wide">
//                           {proj.title}
//                         </h3>
//                         <h5 className="text-xs sm:text-sm font-medium text-zinc-300">
//                           {proj.client}
//                         </h5>
//                       </div>

//                       <div className="flex items-baseline gap-2">
//                         <span className="text-[10px] uppercase text-zinc-300 tracking-wider">
//                           Featured Showcase Product
//                         </span>
//                       </div>
//                     </div>
//                   ))}
//                 </div>
//               </div>
//             </div>

//             {/* Subtext description section */}
//             <div className="flex flex-col md:flex-row items-center justify-between gap-4 sm:gap-8 w-full max-w-6xl mx-auto px-4 sm:px-6 mt-12 sm:mt-16 md:-mt-16 z-30">
//               <div className="text-center md:text-left text-zinc-400 font-nunito text-lg sm:text-xl md:text-[25px] tracking-wide w-full">
//                 Ideas, Strategy, Impact
//               </div>
//               <div className="text-center md:text-right text-zinc-400 text-sm sm:text-base md:text-[20px] font-nunito max-w-sm leading-relaxed w-full -px-[18px]">
//                 Explore our perspective on branding, design, technology and
//                 everything that shapes meaningful experience.
//               </div>
            
//             </div>

//             <div className="w-full h-[1px] bg-[#8388FF] my-8 sm:my-12" />

//             {/* Call to action button */}
//             <div className="w-full max-w-6xl mx-auto px-4 sm:px-6 z-30">
//               <div className="flex flex-col sm:flex-row gap-6 justify-center items-center mt-2 mb-8 sm:mb-12 z-20">
//                 <Link
//                   to="/#contactus"
//                   className="group relative inline-flex items-center justify-center bg-white text-[#2032B8] font-bold py-3.5 sm:py-4 px-8 sm:px-10 rounded-full shadow-[0_10px_35px_rgba(0,0,0,0.25)] transition-colors duration-300 hover:text-white overflow-hidden cursor-pointer tracking-wide no-underline active:scale-95 touch-manipulation"
//                 >
//                   <div className="absolute inset-0 transition-[clip-path] duration-700 ease-out [clip-path:circle(0%_at_0%_50%)] group-hover:[clip-path:circle(150%_at_0%_50%)] group-active:[clip-path:circle(150%_at_0%_50%)] bg-gradient-to-r from-[#6d28d9] to-[#9333ea]" />
//                   <span className="relative z-10 text-sm sm:text-base whitespace-nowrap font-['Nunito',sans-serif]">
//                     Book A Call
//                   </span>
//                 </Link>
//               </div>
//             </div>

//             {/* Course Cards / Projects Grid */}
//             <div className="max-w-6xl mx-auto w-full mt-2 z-20 px-2 sm:px-4">
//               <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
//                 {displayedCourses.map((course) => (
//                   <CourseCard key={course.id} course={course} />
//                 ))}
//               </div>

//               {courses.length > 4 && (
//                 <div className="flex justify-center mt-10 sm:mt-12">
//                   <button
//                     onClick={() => setShowAllCourses(!showAllCourses)}
//                     className="group relative inline-flex items-center justify-center bg-white text-[#2032B8] font-bold py-3.5 px-8 rounded-full shadow-[0_10px_35px_rgba(0,0,0,0.25)] transition-colors duration-300 hover:text-white overflow-hidden cursor-pointer tracking-wide no-underline active:scale-95 touch-manipulation"
//                   >
//                     <div className="absolute inset-0 transition-[clip-path] duration-700 ease-out [clip-path:circle(0%_at_0%_50%)] group-hover:[clip-path:circle(150%_at_0%_50%)] group-active:[clip-path:circle(150%_at_0%_50%)] bg-gradient-to-r from-[#6d28d9] to-[#9333ea]" />
//                     <span className="relative z-10 text-sm whitespace-nowrap font-['Nunito',sans-serif]">
//                       {showAllCourses
//                         ? "View Less Projects"
//                         : "View More Projects"}
//                     </span>
//                   </button>
//                 </div>
//               )}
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
    niche:
      "A feature-rich property listing and management platform offering advanced neighborhood search filters, mortgage calculation tools, and direct agent communication for homebuyers and realtors.",
    link: "https://nirmaldevelopers.netlify.app/",
    image: "/projects/nirmal.jpg",
  },
  {
    id: 2,
    name: "Architectural Aluminium & Glass Solutions",
    niche:
      "A specialized industrial showcase platform featuring custom facade engineering, structural glazing catalogues, sliding door systems, and automated quotation tools for commercial and residential contractors.",
    link: "https://nandaaluminium.netlify.app/",
    image: "/projects/nanda.jpg",
  },
  {
    id: 3,
    name: "Architectural Aluminium & Glass Solutions",
    niche:
      "A specialized industrial showcase platform featuring custom facade engineering, structural glazing catalogues, sliding door systems, and automated quotation tools for commercial and residential contractors.",
    link: "https://vrenterprises-official.netlify.app/",
    image: "/projects/vr.png",
  },
  {
    id: 4,
    name: "Modern Ergonomic Furniture & Living Suite",
    niche:
      "A curated digital storefront and interior design showcase offering customizable modular seating, ergonomic office setups, and sustainable wooden decor collections for modern homes and corporate spaces.",
    link: "https://gs-homeliness.onrender.com/",
    image: "/projects/homeliness.jpg",
  },
  {
    id: 5,
    name: "DN Shoppy",
    niche:
      "An exquisite digital boutique and showcase platform featuring handcrafted fine jewellery, artisanal leather goods, and premium lifestyle accessories with immersive high-resolution galleries and secure inquiry tools.",
    link: "https://dnshoppy.onrender.com/",
    image: "/projects/dnshoppy.jpg",
  },
  {
    id: 6,
    name: "Novel Enterprises Industrial Solutions",
    niche:
      "A specialized manufacturing and supply showcase portal delivering high-quality material handling equipment and customized industrial solutions for commercial and enterprise operations.",
    link: "https://novelmhe.com/",
    image: "/projects/novel.jpg",
  },
  {
    id: 7,
    name: "Patil Engineering Works",
    niche:
      "A specialized custom fabrication and advanced boiler works portal showcasing over two decades of precision engineering expertise, bespoke industrial solutions, and state-of-the-art manufacturing facilities.",
    link: "https://patilengineeringworks.netlify.app/",
    image: "/projects/patil.jpg",
  },
  {
    id: 8,
    name: "SJR Tyres Industrial Solutions",
    niche:
      "A global manufacturing showcase portal highlighting a decade of precision-engineered tyres built for agriculture, commercial transport, and rigorous off-road applications.",
    link: "https://sj-rfrontend-vann.vercel.app/",
    image: "/projects/SJR.jpg",
  },
  {
    id: 9,
    name: "Invoices & Quotation Generation Suite",
    niche:
      "A streamlined financial management and billing platform offering automated quotation builders, customizable invoice templates, tax calculation tools, and secure payment tracking for businesses.",
    link: "https://billpro-2.onrender.com/",
    image: "/projects/invoices.jpg",
  },
];

const CourseCard = ({ course }) => {
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <div
      className="group relative w-full rounded-2xl overflow-hidden bg-gradient-to-b from-[#3b2f6a] to-[#1e1635] border border-white/10 shadow-xl hover:shadow-2xl hover:shadow-purple-500/25 transition-all duration-300 hover:-translate-y-1 flex flex-col justify-between"
      id="programs"
    >
      <div>
        <div className="relative h-36 sm:h-40 overflow-hidden">
          <img
            src={course.image}
            alt={course.name}
            loading="lazy"
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#1e1635] via-transparent to-transparent" />
        </div>
        <div className="p-4 sm:p-5 pt-3">
          <h3 className="text-white font-semibold text-base sm:text-lg leading-tight mb-1.5">
            {course.name}
          </h3>
          <p
            className={`text-white/60 text-xs sm:text-sm leading-relaxed mb-2 ${isExpanded ? "" : "line-clamp-3"}`}
          >
            {course.niche}
          </p>

          <button
            onClick={() => setIsExpanded(!isExpanded)}
            className="text-purple-300 hover:text-white text-xs font-semibold mb-3 transition-colors duration-200 cursor-pointer block underline underline-offset-2 touch-manipulation"
          >
            {isExpanded ? "View Less" : "View More"}
          </button>
        </div>
      </div>

      <div className="p-4 sm:p-5 pt-0">
        <div className="flex items-center gap-2.5">
          <button
            onClick={() =>
              course.link !== "#" && window.open(course.link, "_blank")
            }
            disabled={course.link === "#"}
            className="group/btn relative w-full py-2.5 px-4 rounded-full bg-white text-[#1e1635] text-xs sm:text-sm font-semibold hover:text-white transition-colors duration-300 overflow-hidden cursor-pointer flex items-center justify-center gap-1.5 disabled:opacity-50 disabled:cursor-not-allowed shadow-md touch-manipulation"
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
        className="relative min-h-screen text-white pt-24 sm:pt-36 md:pt-32 pb-16 px-4 sm:px-6 flex flex-col justify-between bg-cover bg-[center_bottom] bg-no-repeat overflow-hidden"
        style={{
          backgroundColor: "#020215",
        }}
      >
        <div className="max-w-7xl mx-auto w-full flex flex-col items-center">
          {/* Top Badge Headings */}
          <div className="w-full flex justify-between items-center px-2 sm:px-4 mb-4 sm:mb-6">
            <div className="flex flex-col gap-1.5 sm:gap-2">
              <span className="bg-white/10 backdrop-blur-md px-3 sm:px-4 py-1.5 rounded-full text-[10px] sm:text-xs font-medium tracking-wider text-white w-fit border border-white/10">
                INNOVATIVE
              </span>
              <span className="bg-white/10 backdrop-blur-md px-3 sm:px-4 py-1.5 rounded-full text-[10px] sm:text-xs font-medium tracking-wider text-white w-fit border border-white/10 ml-4 sm:ml-6">
                IT-SOLUTIONS
              </span>
            </div>
            <div className="flex flex-col gap-1.5 sm:gap-2 items-end">
              <span className="bg-white/10 backdrop-blur-md px-3 sm:px-4 py-1.5 rounded-full text-[10px] sm:text-xs font-medium tracking-wider text-white w-fit border border-white/10">
                PROGRAM
              </span>
              <span className="bg-white/10 backdrop-blur-md px-3 sm:px-4 py-1.5 rounded-full text-[10px] sm:text-xs font-medium tracking-wider text-white w-fit border border-white/10 mr-4 sm:mr-6">
                PRODUCTS
              </span>
            </div>
          </div>

          <div className="max-w-7xl mx-auto w-full text-center relative flex flex-col items-center">
            <div className="w-full h-[1px] bg-[#8388FF] mt-2 sm:mt-4" />

            <h1
              className="absolute left-0 right-0 pointer-events-none select-none z-0 animate-reveal-behind text-center overflow-hidden top-4 sm:top-6"
              style={{
                fontSize: "clamp(3.5rem, 14vw, 18rem)",
                fontWeight: 200,
                fontFamily: "MuseoModerno",
                lineHeight: 1,
                color: "rgba(255,255,255,.92)",
              }}
            >
              EXPLORE
            </h1>

            {/* Middle Section: Left Text, Center Carousel, Right Text */}
            <div className="w-full grid grid-cols-1 md:grid-cols-3 items-center gap-8 max-w-7xl mx-auto px-4 sm:px-6 mt-16 sm:mt-24 z-30">
              
              {/* Left Subtext */}
              <div className="text-center md:text-left text-zinc-400 font-nunito text-lg sm:text-xl md:text-[25px] tracking-wide">
                Ideas, Strategy, Impact
              </div>

              {/* Active Project Mockup Card (Center) */}
              <div className="flex justify-center">
                <div className="relative w-[92%] sm:w-[380px] md:w-[420px] aspect-[1.5/1] z-25">
                  <div className="absolute inset-0 bg-zinc-800 rounded-xl shadow-2xl opacity-40 transform -rotate-6 -translate-x-6 scale-95 hidden sm:block"></div>
                  <div className="absolute inset-0 bg-zinc-800 rounded-xl shadow-2xl opacity-70 transform -rotate-3 -translate-x-3 scale-98 hidden sm:block"></div>
                  <div className="absolute inset-0 bg-zinc-900 border border-zinc-600/80 rounded-xl shadow-2xl overflow-hidden transform rotate-0 sm:rotate-2">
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
                          className={`absolute inset-0 p-4 sm:p-6 flex flex-col justify-between transition-opacity duration-700 ${idx === activeProject ? "opacity-100" : "opacity-0"}`}
                          style={{
                            backgroundImage: `linear-gradient(to bottom, rgba(0, 0, 0, 0.3) 0%, rgba(0, 0, 0, 0.85) 100%), url(${proj.image})`,
                            backgroundSize: "cover",
                            backgroundPosition: "center",
                          }}
                        >
                          <div className="flex flex-col gap-1">
                            <h3 className="text-lg sm:text-xl font-extrabold text-white tracking-wide">
                              {proj.title}
                            </h3>
                            <h5 className="text-xs sm:text-sm font-medium text-zinc-300">
                              {proj.client}
                            </h5>
                          </div>

                          <div className="flex items-baseline gap-2">
                            <span className="text-[10px] uppercase text-zinc-300 tracking-wider">
                              Featured Showcase Product
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Right Subtext Paragraph */}
              <div className="text-center md:text-right text-zinc-400 text-sm sm:text-base md:text-[20px] font-nunito leading-relaxed">
                Explore our perspective on branding, design, technology and
                everything that shapes meaningful experience.
              </div>

            </div>

            <div className="w-full h-[1px] bg-[#8388FF] my-8 sm:my-12" />

            {/* Call to action button */}
            <div className="w-full max-w-6xl mx-auto px-4 sm:px-6 z-30">
              <div className="flex flex-col sm:flex-row gap-6 justify-center items-center mt-2 mb-8 sm:mb-12 z-20">
                <Link
                  to="/#contactus"
                  className="group relative inline-flex items-center justify-center bg-white text-[#2032B8] font-bold py-3.5 sm:py-4 px-8 sm:px-10 rounded-full shadow-[0_10px_35px_rgba(0,0,0,0.25)] transition-colors duration-300 hover:text-white overflow-hidden cursor-pointer tracking-wide no-underline active:scale-95 touch-manipulation"
                >
                  <div className="absolute inset-0 transition-[clip-path] duration-700 ease-out [clip-path:circle(0%_at_0%_50%)] group-hover:[clip-path:circle(150%_at_0%_50%)] group-active:[clip-path:circle(150%_at_0%_50%)] bg-gradient-to-r from-[#6d28d9] to-[#9333ea]" />
                  <span className="relative z-10 text-sm sm:text-base whitespace-nowrap font-['Nunito',sans-serif]">
                    Book A Call
                  </span>
                </Link>
              </div>
            </div>

            {/* Course Cards / Projects Grid */}
            <div className="max-w-6xl mx-auto w-full mt-2 z-20 px-2 sm:px-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
                {displayedCourses.map((course) => (
                  <CourseCard key={course.id} course={course} />
                ))}
              </div>

              {courses.length > 4 && (
                <div className="flex justify-center mt-10 sm:mt-12">
                  <button
                    onClick={() => setShowAllCourses(!showAllCourses)}
                    className="group relative inline-flex items-center justify-center bg-white text-[#2032B8] font-bold py-3.5 px-8 rounded-full shadow-[0_10px_35px_rgba(0,0,0,0.25)] transition-colors duration-300 hover:text-white overflow-hidden cursor-pointer tracking-wide no-underline active:scale-95 touch-manipulation"
                  >
                    <div className="absolute inset-0 transition-[clip-path] duration-700 ease-out [clip-path:circle(0%_at_0%_50%)] group-hover:[clip-path:circle(150%_at_0%_50%)] group-active:[clip-path:circle(150%_at_0%_50%)] bg-gradient-to-r from-[#6d28d9] to-[#9333ea]" />
                    <span className="relative z-10 text-sm whitespace-nowrap font-['Nunito',sans-serif]">
                      {showAllCourses
                        ? "View Less Projects"
                        : "View More Projects"}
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
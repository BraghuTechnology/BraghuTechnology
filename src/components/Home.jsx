// import { Link } from 'react-router-dom';

// export default function Home() {
//   return (
//     <div className="min-h-screen text-white flex flex-col relative overflow-hidden bg-[url('/header/bg-section.jpeg')] bg-cover bg-center">
//       {/* Dark overlay to ensure text contrast and readability */}
//       <div className="absolute inset-0 bg-[#030712]/45 pointer-events-none" />

//       {/* Hero Header Section */}
//       <main className="flex-grow flex items-center justify-center px-4 sm:px-6 lg:px-8 py-20 relative z-10">
//         <div className="max-w-5xl mx-auto text-center flex flex-col items-center">
//           {/* Top Badge Tag */}
//           <div className="inline-flex items-center space-x-2 px-4 py-1.5 rounded-full bg-[#2B32D9]/30 border border-[#6150CF]/40 text-blue-200 text-xs sm:text-sm font-medium tracking-wide shadow-[0_0_20px_rgba(43,50,217,0.2)] mb-8 backdrop-blur-md mt-6">
//             <span>✱</span>
//             <span>#1 CHOICE FOR VIRTUAL INTERNSHIP PROGRAMS</span>
//           </div>

//           {/* Main Headline with Uppercase Transformation */}
//           <h1 className="text-5xl sm:text-7xl lg:text-[90px] leading-[100%] tracking-[0%] uppercase mb-6 drop-shadow-sm">
//             <span className="block text-white font-['Nunito']">build projects</span>
//             <span className="block text-white my-3 font-['Nunito']">prove skills</span>
//             <span className="block bg-gradient-to-r from-[#EE8856] via-rose-500 to-[#6150CF] bg-clip-text text-transparent pb-2 font-black text-4xl sm:text-6xl lg:text-[80px] font-['Nunito']">
//               GET CERTIFIED
//             </span>
//           </h1>

//           {/* Subtitle / Description */}
//           <p className="max-w-2xl text-gray-200 text-base sm:text-lg font-normal leading-relaxed mb-10 opacity-90 drop-shadow">
//             Braghu offers self-paced internships built around practical
//             projects, structured assessments, and verifiable certifications,
//             designed for independent learners.
//           </p>

//           {/* Call to Action Buttons Container */}
//           <div className="flex flex-col sm:flex-row items-center justify-center gap-4 w-full sm:w-auto">
//             {/* Start Your Internship Button */}
//             <Link
//               to="/internship-programs"
//               className="group relative inline-flex items-center justify-center bg-white text-[#2032B8] font-bold py-4 px-10 rounded-full shadow-[0_10px_35px_rgba(0,0,0,0.25)] transition-colors duration-300 hover:text-white overflow-hidden cursor-pointer tracking-wide mx-auto lg:mx-0 no-underline active:scale-95 touch-manipulation"
//             >
//               <div className="absolute inset-0 transition-[clip-path] duration-700 ease-out [clip-path:circle(0%_at_0%_50%)] group-hover:[clip-path:circle(150%_at_0%_50%)] group-active:[clip-path:circle(150%_at_0%_50%)] bg-gradient-to-r from-[#6d28d9] to-[#9333ea]" />
//               <span className="relative z-10 text-base whitespace-nowrap font-['Nunito',sans-serif]">Start Your Internship</span>
//             </Link>

//             {/* View Clients Button */}
//             <Link
//               to="/clients"
//               className="group relative inline-flex items-center justify-center bg-gradient-to-r from-[#FF6B00] to-[#FF0055] text-white font-bold py-4 px-10 rounded-full shadow-[0_10px_35px_rgba(255,107,0,0.3)] transition-colors duration-300 hover:text-white overflow-hidden cursor-pointer tracking-wide mx-auto lg:mx-0 no-underline active:scale-95 touch-manipulation"
//             >
//               <div className="absolute inset-0 transition-[clip-path] duration-700 ease-out [clip-path:circle(0%_at_0%_50%)] group-hover:[clip-path:circle(150%_at_0%_50%)] group-active:[clip-path:circle(150%_at_0%_50%)] bg-gradient-to-r from-[#6d28d9] to-[#9333ea]" />
//               <span className="relative z-10 text-base whitespace-nowrap font-['Nunito',sans-serif]">Explore Client Views</span>
//             </Link>
//           </div>
//         </div>
//       </main>
//     </div>
//   );
// }

// import { Link } from "react-router-dom";
// import Navbar from "./Navbar";

// export default function Home() {
//   return (
//     <div className="min-h-screen text-white flex flex-col relative overflow-hidden bg-[url('/header/bg-section.jpeg')] bg-cover bg-center">
//       {/* Dark overlay to ensure text contrast and readability */}
//       <div className="absolute inset-0 bg-[#030712]/45 pointer-events-none" />

//       {/* Navigation Component */}
//       <Navbar />

//       {/* Hero Header Section */}
//       <main className="flex-grow flex items-center px-6 sm:px-12 lg:px-16 py-12 relative z-10">
//         <div className="max-w-7xl mx-auto w-full flex flex-col items-start pt-12">
//           {/* Top Badge Tag */}
//           <div className="w-full flex justify-center">
//             <div className="inline-flex items-center space-x-2 px-4 py-1.5 rounded-full bg-[#2B32D9]/30 border border-[#6150CF]/40 text-blue-200 text-xs sm:text-sm font-medium tracking-wide shadow-[0_0_20px_rgba(43,50,217,0.2)] mb-8 backdrop-blur-md">
//               <span>✱</span>
//               <span>#1 CHOICE FOR VIRTUAL INTERNSHIP PROGRAMS</span>
//             </div>
//           </div>

//           {/* Main Headline with Exact Staggered Layout as Shown in Reference Image */}
//           <h1 className="text-4xl sm:text-6xl lg:text-[85px] leading-[1.15] tracking-[0%] uppercase mb-6 drop-shadow-sm font-['Nunito']  w-full text-left">
//             <span className="block text-white font-['Nunito']">
//               BUILD PROJECTS
//             </span>
//             <span className="block text-white text-center my-2 font-['Nunito']">
//               PROVE SKILLS
//             </span>{" "}
//             <span className="block text-white text-right w-full font-['Nunito']">
//               GET CERTIFIED
//             </span>
//           </h1>

//           {/* Subtitle / Description */}
//           <p className="max-w-2xl text-gray-200 text-base sm:text-lg font-normal leading-relaxed mb-10 opacity-90 drop-shadow text-center mx-auto">
//             Braghu offers self-paced internships built around practical
//             projects, structured assessments, and verifiable certifications,
//             designed for independent learners.
//           </p>

//           {/* Call to Action Buttons Container */}
//           <div className="flex flex-col sm:flex-row items-center justify-center gap-4 w-full">
//             {/* Start Your Internship Button */}
//             <Link
//               to="/internship-programs"
//               className="group relative inline-flex items-center justify-center bg-white text-[#2032B8] font-bold py-4 px-10 rounded-full shadow-[0_10px_35px_rgba(0,0,0,0.25)] transition-colors duration-300 hover:text-white overflow-hidden cursor-pointer tracking-wide no-underline active:scale-95 touch-manipulation"
//             >
//               <div className="absolute inset-0 transition-[clip-path] duration-700 ease-out [clip-path:circle(0%_at_0%_50%)] group-hover:[clip-path:circle(150%_at_0%_50%)] group-active:[clip-path:circle(150%_at_0%_50%)] bg-gradient-to-r from-[#6d28d9] to-[#9333ea]" />
//               <span className="relative z-10 text-base whitespace-nowrap font-['Nunito',sans-serif]">
//                 Start Your Internship
//               </span>
//             </Link>

//             {/* View Clients Button */}
//             <Link
//               to="/clients"
//               className="group relative inline-flex items-center justify-center bg-white text-[#2032B8] font-bold py-4 px-10 rounded-full shadow-[0_10px_35px_rgba(0,0,0,0.25)] transition-colors duration-300 hover:text-white overflow-hidden cursor-pointer tracking-wide no-underline active:scale-95 touch-manipulation"
//             >
//               <div className="absolute inset-0 transition-[clip-path] duration-700 ease-out [clip-path:circle(0%_at_0%_50%)] group-hover:[clip-path:circle(150%_at_0%_50%)] group-active:[clip-path:circle(150%_at_0%_50%)] bg-gradient-to-r from-[#6d28d9] to-[#9333ea]" />
//               <span className="relative z-10 text-base whitespace-nowrap font-['Nunito',sans-serif]">
//                 Explore Client Views
//               </span>
//             </Link>
//           </div>
//         </div>
//       </main>
//     </div>
//   );
// }


// import { Link } from "react-router-dom";
// import Navbar from "./Navbar";

// export default function Home() {
//   return (
//     <div className="min-h-screen text-white flex flex-col relative overflow-hidden bg-[url('/header/bg-section.jpeg')] bg-cover bg-center">
//       {/* Dark overlay to ensure text contrast and readability */}
//       <div className="absolute inset-0 bg-[#030712]/45 pointer-events-none" />

//       {/* Navigation Component */}
//       <Navbar />

//       {/* Hero Header Section - Added pt-28 (or mt-20) to push content below the absolute/tall navbar */}
//       <main className="flex-grow flex items-center px-6 sm:px-12 lg:px-16 py-12 pt-32 sm:pt-36 relative z-10">
//         <div className="max-w-7xl mx-auto w-full flex flex-col items-start pt-12">
//           {/* Top Badge Tag */}
//           <div className="w-full flex justify-center">
//             <div className="inline-flex items-center space-x-2 px-4 py-1.5 rounded-full bg-[#2B32D9]/30 border border-[#6150CF]/40 text-blue-200 text-xs sm:text-sm font-medium tracking-wide shadow-[0_0_20px_rgba(43,50,217,0.2)] mb-8 backdrop-blur-md">
//               <span>✱</span>
//               <span>#1 CHOICE FOR VIRTUAL INTERNSHIP PROGRAMS</span>
//             </div>
//           </div>

//           {/* Main Headline with Exact Staggered Layout as Shown in Reference Image */}
//           <h1 className="text-4xl sm:text-6xl lg:text-[85px] leading-[1.15] tracking-[0%] uppercase mb-6 drop-shadow-sm font-['Nunito']  w-full text-left">
//             <span className="block text-white font-['Nunito']">
//               BUILD PROJECTS
//             </span>
//             <span className="block text-white text-center my-2 font-['Nunito']">
//               PROVE SKILLS
//             </span>{" "}
//             <span className="block text-white text-right w-full font-['Nunito']">
//               GET CERTIFIED
//             </span>
//           </h1>

//           {/* Subtitle / Description */}
//           <p className="max-w-2xl text-gray-200 text-base sm:text-lg font-normal leading-relaxed mb-10 opacity-90 drop-shadow text-center mx-auto">
//             Braghu offers self-paced internships built around practical
//             projects, structured assessments, and verifiable certifications,
//             designed for independent learners.
//           </p>

//           {/* Call to Action Buttons Container */}
//           <div className="flex flex-col sm:flex-row items-center justify-center gap-4 w-full">
//             {/* Start Your Internship Button */}
//             <Link
//               to="/internship-programs"
//               className="group relative inline-flex items-center justify-center bg-white text-[#2032B8] font-bold py-4 px-10 rounded-full shadow-[0_10px_35px_rgba(0,0,0,0.25)] transition-colors duration-300 hover:text-white overflow-hidden cursor-pointer tracking-wide no-underline active:scale-95 touch-manipulation"
//             >
//               <div className="absolute inset-0 transition-[clip-path] duration-700 ease-out [clip-path:circle(0%_at_0%_50%)] group-hover:[clip-path:circle(150%_at_0%_50%)] group-active:[clip-path:circle(150%_at_0%_50%)] bg-gradient-to-r from-[#6d28d9] to-[#9333ea]" />
//               <span className="relative z-10 text-base whitespace-nowrap font-['Nunito',sans-serif]">
//                 Start Your Internship
//               </span>
//             </Link>

//             {/* View Clients Button */}
//             <Link
//               to="/exploreProjects"
//               className="group relative inline-flex items-center justify-center bg-white text-[#2032B8] font-bold py-4 px-10 rounded-full shadow-[0_10px_35px_rgba(0,0,0,0.25)] transition-colors duration-300 hover:text-white overflow-hidden cursor-pointer tracking-wide no-underline active:scale-95 touch-manipulation"
//             >
//               <div className="absolute inset-0 transition-[clip-path] duration-700 ease-out [clip-path:circle(0%_at_0%_50%)] group-hover:[clip-path:circle(150%_at_0%_50%)] group-active:[clip-path:circle(150%_at_0%_50%)] bg-gradient-to-r from-[#6d28d9] to-[#9333ea]" />
//               <span className="relative z-10 text-base whitespace-nowrap font-['Nunito',sans-serif]">
//                 Explore Case Studies
//               </span>
//             </Link>
//           </div>
//         </div>
//       </main>
//     </div>
//   );
// }

// import { Link } from "react-router-dom";
// import Navbar from "./Navbar";

// export default function Home() {
//   return (
//     <div className="min-h-screen text-white flex flex-col relative overflow-hidden bg-[url('/header/bg-section.jpeg')] bg-cover bg-center">
//       {/* Dark overlay to ensure text contrast and readability */}
//       <div className="absolute inset-0 bg-[#030712]/45 pointer-events-none" />

//       {/* Navigation Component */}
//       <Navbar />

//       {/* Hero Header Section - Added pt-28 (or mt-20) to push content below the absolute/tall navbar */}
//       <main className="flex-grow flex items-center px-6 sm:px-12 lg:px-16 py-12 pt-32 sm:pt-36 relative z-10">
//         <div className="max-w-7xl mx-auto w-full flex flex-col items-start pt-12">
//           {/* Main Headline with Exact Staggered Layout as Shown in Reference Image */}
//           <h1 className="text-4xl sm:text-6xl lg:text-[85px] leading-[1.15] tracking-[0%] uppercase mb-6 drop-shadow-sm font-['Nunito']  w-full text-left">
//             <span className="block text-white font-['Nunito']">
//               BUILD PROJECTS
//             </span>
//             <span className="block text-white text-center my-2 font-['Nunito']">
//               PROVE SKILLS
//             </span>{" "}
//             <span className="block text-white text-right w-full font-['Nunito']">
//               GET CERTIFIED
//             </span>
//           </h1>

//           {/* Subtitle / Description */}
//           <p className="max-w-2xl text-gray-200 text-base sm:text-lg font-normal leading-relaxed mb-10 opacity-90 drop-shadow text-center mx-auto">
//             Braghu offers self-paced internships built around practical
//             projects, structured assessments, and verifiable certifications,
//             designed for independent learners.
//           </p>

//           {/* Call to Action Buttons Container */}
//           <div className="flex flex-col sm:flex-row items-center justify-center gap-4 w-full">
//             {/* Start Your Internship Button */}
//             <Link
//               to="/internship-programs"
//               className="group relative inline-flex items-center justify-center bg-white text-[#2032B8] font-bold py-4 px-10 rounded-full shadow-[0_10px_35px_rgba(0,0,0,0.25)] transition-colors duration-300 hover:text-white overflow-hidden cursor-pointer tracking-wide no-underline active:scale-95 touch-manipulation"
//             >
//               <div className="absolute inset-0 transition-[clip-path] duration-700 ease-out [clip-path:circle(0%_at_0%_50%)] group-hover:[clip-path:circle(150%_at_0%_50%)] group-active:[clip-path:circle(150%_at_0%_50%)] bg-gradient-to-r from-[#6d28d9] to-[#9333ea]" />
//               <span className="relative z-10 text-base whitespace-nowrap font-['Nunito',sans-serif]">
//                 Start Your Internship
//               </span>
//             </Link>

//             {/* View Clients Button */}
//             <Link
//               to="/exploreProjects"
//               className="group relative inline-flex items-center justify-center bg-white text-[#2032B8] font-bold py-4 px-10 rounded-full shadow-[0_10px_35px_rgba(0,0,0,0.25)] transition-colors duration-300 hover:text-white overflow-hidden cursor-pointer tracking-wide no-underline active:scale-95 touch-manipulation"
//             >
//               <div className="absolute inset-0 transition-[clip-path] duration-700 ease-out [clip-path:circle(0%_at_0%_50%)] group-hover:[clip-path:circle(150%_at_0%_50%)] group-active:[clip-path:circle(150%_at_0%_50%)] bg-gradient-to-r from-[#6d28d9] to-[#9333ea]" />
//               <span className="relative z-10 text-base whitespace-nowrap font-['Nunito',sans-serif]">
//                 Explore Case Studies
//               </span>
//             </Link>
//           </div>
//         </div>
//       </main>
//     </div>
//   );
// }


// import { Link } from "react-router-dom";
// import Navbar from "./Navbar";

// export default function Home() {
//   return (
//     <div className="min-h-screen text-white flex flex-col relative overflow-hidden bg-[url('/header/bg-section.jpeg')] bg-cover bg-center">
//       <div className="absolute inset-0 bg-[#030712]/45 pointer-events-none" />
//       <Navbar />

//       <main className="flex-grow flex items-center px-6 sm:px-12 lg:px-16 py-12 pt-32 sm:pt-36 relative z-10">
//         <div className="max-w-7xl mx-auto w-full flex flex-col items-start pt-12">
          
//           <h1 className="text-4xl py-6 sm:text-6xl lg:text-[85px] leading-[1.15] tracking-[0%] uppercase mb-6 drop-shadow-sm font-['Nunito'] w-full text-left">
//             <span className="block text-white font-['Nunito']">
//               <span className="inline-block relative pb-2">BUILD PROJECTS<span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-1/2 h-1 bg-white rounded-full" /></span>
//             </span>
//             <span className="block text-white text-center my-2 font-['Nunito']">
//               <span className="inline-block relative pb-2">PROVE SKILLS<span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-1/2 h-1 bg-white rounded-full" /></span>
//             </span>
//             <span className="block text-white text-right w-full font-['Nunito']">
//               <span className="inline-block relative pb-2">GET CERTIFIED<span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-1/2 h-1 bg-white rounded-full" /></span>
//             </span>
//           </h1>

//           <p className="max-w-2xl text-gray-200 text-base sm:text-lg font-normal leading-relaxed mb-10 opacity-90 drop-shadow text-center mx-auto">
//             Braghu offers self-paced internships built around practical projects, structured assessments, and verifiable certifications, designed for independent learners.
//           </p>

//           <div className="flex flex-col sm:flex-row items-center justify-center gap-4 w-full">
//             <Link to="/internship-programs" className="group relative inline-flex items-center justify-center bg-white text-[#2032B8] font-bold py-4 px-10 rounded-full shadow-[0_10px_35px_rgba(0,0,0,0.25)] transition-colors duration-300 hover:text-white overflow-hidden cursor-pointer tracking-wide no-underline active:scale-95 touch-manipulation">
//               <div className="absolute inset-0 transition-[clip-path] duration-700 ease-out [clip-path:circle(0%_at_0%_50%)] group-hover:[clip-path:circle(150%_at_0%_50%)] bg-gradient-to-r from-[#6d28d9] to-[#9333ea]" />
//               <span className="relative z-10 text-base whitespace-nowrap font-['Nunito',sans-serif]">Start Your Internship</span>
//             </Link>

//             <Link to="/exploreProjects" className="group relative inline-flex items-center justify-center bg-white text-[#2032B8] font-bold py-4 px-10 rounded-full shadow-[0_10px_35px_rgba(0,0,0,0.25)] transition-colors duration-300 hover:text-white overflow-hidden cursor-pointer tracking-wide no-underline active:scale-95 touch-manipulation">
//               <div className="absolute inset-0 transition-[clip-path] duration-700 ease-out [clip-path:circle(0%_at_0%_50%)] group-hover:[clip-path:circle(150%_at_0%_50%)] bg-gradient-to-r from-[#6d28d9] to-[#9333ea]" />
//               <span className="relative z-10 text-base whitespace-nowrap font-['Nunito',sans-serif]">Explore Case Studies</span>
//             </Link>
//           </div>

//         </div>
//       </main>
//     </div>
//   );
// }

import { Link } from "react-router-dom";
import Navbar from "./Navbar";

export default function Home() {
  return (
    <div className="min-h-screen text-white flex flex-col relative overflow-hidden bg-[url('/header/bg-section.jpeg')] bg-cover bg-center">
      <div className="absolute inset-0 bg-[#030712]/45 pointer-events-none" />
      <Navbar />

      <main className="flex-grow flex items-center px-4 sm:px-12 lg:px-16 py-4 pt-8 sm:pt-36 relative z-10">
        <div className="max-w-7xl mx-auto w-full flex flex-col items-start pt-0 sm:pt-12">
          
          <h1 className="text-3xl sm:text-6xl lg:text-[85px] leading-[1.15] tracking-[0%] uppercase mb-3 sm:mb-6 drop-shadow-sm font-['Nunito'] w-full text-left">
            <span className="block text-white font-['Nunito']">
              <span className="inline-block relative pb-2">BUILD PROJECTS<span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-1/2 h-1 bg-white rounded-full" /></span>
            </span>
            <span className="block text-white text-center my-1.5 sm:my-2 font-['Nunito']">
              <span className="inline-block relative pb-2">PROVE SKILLS<span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-1/2 h-1 bg-white rounded-full" /></span>
            </span>
            <span className="block text-white text-right w-full font-['Nunito']">
              <span className="inline-block relative pb-2">GET CERTIFIED<span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-1/2 h-1 bg-white rounded-full" /></span>
            </span>
          </h1>

          <p className="max-w-2xl text-gray-200 text-sm sm:text-lg font-normal leading-relaxed mb-6 sm:mb-10 py-12 opacity-90 drop-shadow text-center mx-auto">
            Braghu offers self-paced internships built around practical projects, structured assessments, and verifiable certifications, designed for independent learners.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-4 pb-7 w-full">
            <Link to="/internship-programs" className="group relative inline-flex items-center justify-center bg-white text-[#2032B8] font-bold py-3.5 sm:py-4 px-8 sm:px-10 rounded-full shadow-[0_10px_35px_rgba(0,0,0,0.25)] transition-colors duration-300 hover:text-white overflow-hidden cursor-pointer tracking-wide no-underline active:scale-95 touch-manipulation">
              <div className="absolute inset-0 transition-[clip-path] duration-700 ease-out [clip-path:circle(0%_at_0%_50%)] group-hover:[clip-path:circle(150%_at_0%_50%)] bg-gradient-to-r from-[#6d28d9] to-[#9333ea]" />
              <span className="relative z-10 text-sm sm:text-base whitespace-nowrap font-['Nunito',sans-serif]">Start Your Internship</span>
            </Link>

            <Link to="/exploreProjects" className="group relative inline-flex items-center justify-center bg-white text-[#2032B8] font-bold py-3.5 sm:py-4 px-8 sm:px-10 rounded-full shadow-[0_10px_35px_rgba(0,0,0,0.25)] transition-colors duration-300 hover:text-white overflow-hidden cursor-pointer tracking-wide no-underline active:scale-95 touch-manipulation">
              <div className="absolute inset-0 transition-[clip-path] duration-700 ease-out [clip-path:circle(0%_at_0%_50%)] group-hover:[clip-path:circle(150%_at_0%_50%)] bg-gradient-to-r from-[#6d28d9] to-[#9333ea]" />
              <span className="relative z-10 text-sm sm:text-base whitespace-nowrap font-['Nunito',sans-serif]">Explore Case Studies</span>
            </Link>
          </div>

        </div>
      </main>
    </div>
  );
}
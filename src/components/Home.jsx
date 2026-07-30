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

//           {/* Main Headline with Custom Font Specifications for BUILD PROJECTS & PROVE SKILLS */}
//           <h1 className="font-['Nunito'] font-medium text-5xl sm:text-7xl lg:text-[90px] leading-[100%] tracking-[0%] capitalize mb-6 drop-shadow-sm ">
//             <span className="block text-white">build projects</span>
//             <span className="block text-white my-3">prove skills</span>
//             <span className="block bg-gradient-to-r from-[#EE8856] via-rose-500 to-[#6150CF] bg-clip-text text-transparent pb-2 font-black text-4xl sm:text-6xl lg:text-[80px]">
//               GET CERTIFIED
//             </span>
//           </h1>

//           {/* Subtitle / Description */}
//           <p className="max-w-2xl text-gray-200 text-base sm:text-lg font-normal leading-relaxed mb-10 opacity-90 drop-shadow">
//             Braghu offers self-paced internships built around practical
//             projects, structured assessments, and verifiable certifications,
//             designed for independent learners.
//           </p>

//           {/* Call to Action Button */}
//           <div className="flex items-center justify-center w-full sm:w-auto">
//             <a
//               href="/internship-programs"
//               className="w-full sm:w-auto inline-flex items-center justify-center px-6 py-3.5 sm:px-8 sm:py-4 rounded-xl bg-gradient-to-r from-[#2B32D9] to-[#6150CF] hover:opacity-95 text-white font-semibold text-sm sm:text-base shadow-[0_0_25px_rgba(43,50,217,0.4)] transition-all transform hover:-translate-y-0.5"
//             >
//               <span>Start Your Internship</span>
//               <svg
//                 className="w-4 h-4 sm:w-5 sm:h-5 ml-2 shrink-0"
//                 fill="none"
//                 viewBox="0 0 24 24"
//                 stroke="currentColor"
//               >
//                 <path
//                   strokeLinecap="round"
//                   strokeLinejoin="round"
//                   strokeWidth={2}
//                   d="M14 5l7 7m0 0l-7 7m7-7H3"
//                 />
//               </svg>
//             </a>
//           </div>
//         </div>
//       </main>
//     </div>
//   );
// }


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

//           {/* Main Headline with Custom Font Specifications for BUILD PROJECTS & PROVE SKILLS */}
//           <h1 className="  text-5xl sm:text-7xl lg:text-[90px] leading-[100%] tracking-[0%] capitalize mb-6 drop-shadow-sm">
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
//             {/* Start Your Internship Button (Styled with requested circle-clip animation) */}
//             <Link
//               to="/internship-programs"
//               className="group relative inline-flex items-center justify-center bg-white text-[#2032B8] font-bold py-4 px-10 rounded-full shadow-[0_10px_35px_rgba(0,0,0,0.25)] transition-colors duration-300 hover:text-white overflow-hidden cursor-pointer tracking-wide mx-auto lg:mx-0 no-underline active:scale-95 touch-manipulation"
//             >
//               <div className="absolute inset-0 transition-[clip-path] duration-700 ease-out [clip-path:circle(0%_at_0%_50%)] group-hover:[clip-path:circle(150%_at_0%_50%)] group-active:[clip-path:circle(150%_at_0%_50%)] bg-gradient-to-r from-[#6d28d9] to-[#9333ea]" />
//               <span className="relative z-10 text-base whitespace-nowrap font-['Nunito',sans-serif]">Start Your Internship</span>
//             </Link>

//             {/* View Clients Button (Styled with orange-to-pink gradient background and matching animation) */}
//             <Link
//               to="#testimonials"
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


import { Link } from 'react-router-dom';

export default function Home() {
  return (
    <div className="min-h-screen text-white flex flex-col relative overflow-hidden bg-[url('/header/bg-section.jpeg')] bg-cover bg-center">
      {/* Dark overlay to ensure text contrast and readability */}
      <div className="absolute inset-0 bg-[#030712]/45 pointer-events-none" />

      {/* Hero Header Section */}
      <main className="flex-grow flex items-center justify-center px-4 sm:px-6 lg:px-8 py-20 relative z-10">
        <div className="max-w-5xl mx-auto text-center flex flex-col items-center">
          {/* Top Badge Tag */}
          <div className="inline-flex items-center space-x-2 px-4 py-1.5 rounded-full bg-[#2B32D9]/30 border border-[#6150CF]/40 text-blue-200 text-xs sm:text-sm font-medium tracking-wide shadow-[0_0_20px_rgba(43,50,217,0.2)] mb-8 backdrop-blur-md mt-6">
            <span>✱</span>
            <span>#1 CHOICE FOR VIRTUAL INTERNSHIP PROGRAMS</span>
          </div>

          {/* Main Headline with Uppercase Transformation */}
          <h1 className="text-5xl sm:text-7xl lg:text-[90px] leading-[100%] tracking-[0%] uppercase mb-6 drop-shadow-sm">
            <span className="block text-white font-['Nunito']">build projects</span>
            <span className="block text-white my-3 font-['Nunito']">prove skills</span>
            <span className="block bg-gradient-to-r from-[#EE8856] via-rose-500 to-[#6150CF] bg-clip-text text-transparent pb-2 font-black text-4xl sm:text-6xl lg:text-[80px] font-['Nunito']">
              GET CERTIFIED
            </span>
          </h1>

          {/* Subtitle / Description */}
          <p className="max-w-2xl text-gray-200 text-base sm:text-lg font-normal leading-relaxed mb-10 opacity-90 drop-shadow">
            Braghu offers self-paced internships built around practical
            projects, structured assessments, and verifiable certifications,
            designed for independent learners.
          </p>

          {/* Call to Action Buttons Container */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 w-full sm:w-auto">
            {/* Start Your Internship Button */}
            <Link
              to="/internship-programs"
              className="group relative inline-flex items-center justify-center bg-white text-[#2032B8] font-bold py-4 px-10 rounded-full shadow-[0_10px_35px_rgba(0,0,0,0.25)] transition-colors duration-300 hover:text-white overflow-hidden cursor-pointer tracking-wide mx-auto lg:mx-0 no-underline active:scale-95 touch-manipulation"
            >
              <div className="absolute inset-0 transition-[clip-path] duration-700 ease-out [clip-path:circle(0%_at_0%_50%)] group-hover:[clip-path:circle(150%_at_0%_50%)] group-active:[clip-path:circle(150%_at_0%_50%)] bg-gradient-to-r from-[#6d28d9] to-[#9333ea]" />
              <span className="relative z-10 text-base whitespace-nowrap font-['Nunito',sans-serif]">Start Your Internship</span>
            </Link>

            {/* View Clients Button */}
            <Link
              to="/clients"
              className="group relative inline-flex items-center justify-center bg-gradient-to-r from-[#FF6B00] to-[#FF0055] text-white font-bold py-4 px-10 rounded-full shadow-[0_10px_35px_rgba(255,107,0,0.3)] transition-colors duration-300 hover:text-white overflow-hidden cursor-pointer tracking-wide mx-auto lg:mx-0 no-underline active:scale-95 touch-manipulation"
            >
              <div className="absolute inset-0 transition-[clip-path] duration-700 ease-out [clip-path:circle(0%_at_0%_50%)] group-hover:[clip-path:circle(150%_at_0%_50%)] group-active:[clip-path:circle(150%_at_0%_50%)] bg-gradient-to-r from-[#6d28d9] to-[#9333ea]" />
              <span className="relative z-10 text-base whitespace-nowrap font-['Nunito',sans-serif]">Exploe Client Views</span>
            </Link>
          </div>
        </div>
      </main>
    </div>
  );
}
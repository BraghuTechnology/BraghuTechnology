// import { useState } from "react";


// export default function LandingPage() {



//   const [coords, setCoords] = useState({ x: 0, y: 0 });

//   const handleInteraction = (e) => {
//     const rect = e.currentTarget.getBoundingClientRect();
//     let clientX, clientY;

//     if (e.type.includes("touch")) {
//       clientX = e.touches[0].clientX;
//       clientY = e.touches[0].clientY;
//     } else {
//       clientX = e.clientX;
//       clientY = e.clientY;
//     }

//     const x = clientX - rect.left;
//     const y = clientY - rect.top;
//     setCoords({ x, y });
//   };

//   return (
//     <div
//       className="relative min-h-screen w-full bg-[#0a0a0a] font-sans text-white select-none pb-24"
//       style={{
//         backgroundImage: `url('/home/bg-section.jpeg')`,
//         backgroundSize: "cover",
//         backgroundPosition: "top center",
//         backgroundAttachment: "local",
//         backgroundRepeat: "no-repeat",
//       }}
//     >
//       {/* ─── NAVBAR / HEADER ─── */}
//       {/* <header className="relative z-10 flex flex-col items-start gap-4 md:flex-row md:justify-between md:items-center p-6 md:p-10 md:px-16 md:pt-10 max-w-7xl mx-auto w-full">
//         <div className="flex items-center gap-3">
//           <div className="relative h-12 w-12 flex items-center justify-center">
//             <img
//               src="/logo/logo1.png"
//               alt="B letter"
//               className="w-[70px] h-[62px] md:w-[85px] md:h-[75px] object-contain drop-shadow-2xl"
//             />
//           </div>
//           <div className="flex flex-col justify-center">
//             <img
//               src="/logo/logo4.png"
//               alt="Braghu Logo"
//               className="w-[140px] h-[22px] md:w-[190px] md:h-[30px] object-contain"
//             />
//             <img
//               src="/logo/logo3.png"
//               alt="Braghu Sub-bar"
//               className="w-[135px] h-[5px] md:w-[185px] md:h-[7px] object-contain mt-0.5"
//             />
//           </div>
//         </div>

//         <div className="flex flex-col items-start md:items-end w-full md:w-auto">
//           <div className="flex items-center gap-2 text-[#D7321F] mb-1.5">
//             <span className="w-5 h-[1.5px] bg-[#D7321F]"></span>
//             <span
//               className="text-[15px] md:text-[16px] font-sans font-normal leading-none capitalize tracking-wide"
//               style={{ fontFamily: "'Work Sans', sans-serif" }}
//             >
//               Menu
//             </span>
//           </div>

//           <nav
//             className="flex flex-row flex-wrap md:flex-col items-center md:items-end gap-x-4 gap-y-1.5 md:space-y-2 text-[15px] md:text-[16px] font-sans font-normal text-gray-300/90 leading-none capitalize"
//             style={{ fontFamily: "'Work Sans', sans-serif" }}
//           >
//             <a href="#home" className="group relative pb-0.5 hover:text-[#F66353] transition-colors duration-300">
//               Home
//               <span className="absolute bottom-0 left-0 h-[1.5px] w-0 bg-[#F66353] transition-all duration-300 ease-out group-hover:w-full" />
//             </a>
//             <a href="#explore" className="group relative pb-0.5 hover:text-[#F66353] transition-colors duration-300">
//               Explore
//               <span className="absolute bottom-0 left-0 h-[1.5px] w-0 bg-[#F66353] transition-all duration-300 ease-out group-hover:w-full" />
//             </a>
//             <a href="#programs" className="group relative pb-0.5 hover:text-[#F66353] transition-colors duration-300">
//               Programs
//               <span className="absolute bottom-0 left-0 h-[1.5px] w-0 bg-[#F66353] transition-all duration-300 ease-out group-hover:w-full" />
//             </a>
//             <a href="#why-braghu" className="group relative pb-0.5 hover:text-[#F66353] transition-colors duration-300 whitespace-nowrap">
//               Why Braghu
//               <span className="absolute bottom-0 left-0 h-[1.5px] w-0 bg-[#F66353] transition-all duration-300 ease-out group-hover:w-full" />
//             </a>
//           </nav>
//         </div>
//       </header> */}

//       {/* ─── NAVBAR / HEADER ─── */}
// <header className="relative z-10 flex flex-col md:flex-row md:items-center md:justify-between p-6 md:p-10 md:px-16 md:pt-10 max-w-7xl mx-auto w-full">
//   {/* Logo Section */}
//   {/* <div className="flex items-center gap-3">
//     <div className="relative h-12 w-12 flex items-center justify-center">
//       <img
//         src="/logo/logo1.png"
//         alt="B letter"
//         className="w-[70px] h-[62px] md:w-[85px] md:h-[75px] object-contain drop-shadow-2xl"
//       />
//     </div>
//     <div className="flex flex-col justify-center">
//       <img
//         src="/logo/logo4.png"
//         alt="Braghu Logo"
//         className="w-[140px] h-[22px] md:w-[190px] md:h-[30px] object-contain"
//       />
//       <img
//         src="/logo/logo3.png"
//         alt="Braghu Sub-bar"
//         className="w-[135px] h-[5px] md:w-[185px] md:h-[7px] object-contain mt-0.5"
//       />
//     </div>
//   </div> */}
//   <div className="flex items-center gap-4">
//   {/* Increased container size and icon size */}
//   <div className="relative h-16 w-16 flex items-center justify-center">
//     <img
//       src="/logo/logo1.png"
//       alt="B letter"
//       className="w-[90px] h-[80px] md:w-[110px] md:h-[95px] object-contain drop-shadow-2xl"
//     />
//   </div>

//   <div className="flex flex-col justify-center">
//     {/* Increased text logo size */}
//     <img
//       src="/logo/logo4.png"
//       alt="Braghu Logo"
//       className="w-[180px] h-[30px] md:w-[240px] md:h-[40px] object-contain"
//     />
//     {/* Scaled sub-bar to match */}
//     <img
//       src="/logo/logo3.png"
//       alt="Braghu Sub-bar"
//       className="w-[175px] h-[7px] md:w-[235px] md:h-[9px] object-contain mt-1"
//     />
//   </div>
// </div>

//   {/* Navigation Section */}
//   <div className="flex flex-col items-start md:items-end mt-6 md:mt-0">
//     {/* "Menu" label - visible on mobile, hidden on desktop if preferred, or kept for consistency */}
//     <div className="flex items-center gap-2 text-[#D7321F] mb-1.5 md:hidden">
//       <span className="w-5 h-[1.5px] bg-[#D7321F]"></span>
//       <span className="text-[15px] font-sans font-normal leading-none capitalize tracking-wide">Menu</span>
//     </div>

//     {/* Navigation Links: Now horizontal on desktop */}
//     <nav
//       className="flex flex-wrap md:flex-row items-center gap-x-6 md:gap-x-8 text-[15px] md:text-[16px] font-sans font-normal text-gray-300/90 leading-none capitalize"
//       style={{ fontFamily: "'Work Sans', sans-serif" }}
//     >
//       <a href="#home" className="group relative pb-0.5 hover:text-[#F66353] transition-colors duration-300">
//         Home
//         <span className="absolute bottom-0 left-0 h-[1.5px] w-0 bg-[#F66353] transition-all duration-300 ease-out group-hover:w-full" />
//       </a>
//          <a href="#why-braghu" className="group relative pb-0.5 hover:text-[#F66353] transition-colors duration-300 whitespace-nowrap">
//         Why Braghu
//         <span className="absolute bottom-0 left-0 h-[1.5px] w-0 bg-[#F66353] transition-all duration-300 ease-out group-hover:w-full" />
//       </a>
//          <a href="#about" className="group relative pb-0.5 hover:text-[#F66353] transition-colors duration-300 whitespace-nowrap">
//         About Us
//         <span className="absolute bottom-0 left-0 h-[1.5px] w-0 bg-[#F66353] transition-all duration-300 ease-out group-hover:w-full" />
//       </a>
//       <a href="#explore" className="group relative pb-0.5 hover:text-[#F66353] transition-colors duration-300">
//         Explore
//         <span className="absolute bottom-0 left-0 h-[1.5px] w-0 bg-[#F66353] transition-all duration-300 ease-out group-hover:w-full" />
//       </a>
//       <a href="#testimonial" className="group relative pb-0.5 hover:text-[#F66353] transition-colors duration-300">
//         Testimonials
//         <span className="absolute bottom-0 left-0 h-[1.5px] w-0 bg-[#F66353] transition-all duration-300 ease-out group-hover:w-full" />
//       </a>
   
//     </nav>
//   </div>
// </header>

//       {/* ─── HERO MAIN CONTENT ─── */}
//       <main
//         id="home"
//         className="relative z-10 flex flex-col justify-center px-6 md:px-16 mt-12 md:mt-16 font-nunito font-medium text-white select-none"
//       >
//         <div className="flex flex-col gap-6 md:gap-2 max-w-7xl mx-auto w-full">
//           <div className="flex flex-col items-start group">
//             <h1 className="text-4xl sm:text-6xl md:text-[4.8rem] lg:text-[5.5rem] opacity-95 leading-none  tracking-tight">
//               BUILD PROJECTS
//             </h1>
//             <span className="block md:hidden w-24 h-[2px] bg-white/40 mt-2 rounded-full" />
//           </div>

//           <div className="flex flex-col items-center md:translate-x-[1.5%]">
//             <div className="flex flex-col items-center md:items-start">
//               <h1 className="text-4xl sm:text-6xl md:text-[4.8rem] lg:text-[5.5rem] opacity-95 leading-none  tracking-tight">
//                 PROVE SKILLS
//               </h1>
//               <span className="block md:hidden w-20 h-[2px] bg-white/40 mt-2 rounded-full" />
//             </div>
//           </div>

//           <div className="flex flex-col items-end">
//             <div className="flex flex-col items-end">
//               <h1 className="text-4xl sm:text-6xl md:text-[4.8rem] lg:text-[5.5rem] opacity-95 leading-none  tracking-tight">
//                 GET CERTIFIED
//               </h1>
//               <span className="block md:hidden w-24 h-[2px] bg-white/40 mt-2 rounded-full" />
//             </div>
//           </div>
//         </div>
//       </main>

//       {/* ─── HERO FOOTER / SPLIT CTA SECTION ─── */}
//       <footer className="relative z-10 mt-14 md:mt-16 px-6 md:px-16 pb-12 flex flex-col md:flex-row items-center md:items-center justify-between gap-6 max-w-7xl mx-auto w-full">

//         <div className="shrink-0">
//   <button
//     onClick={() => {
//     const section = document.getElementById('programs');
//     if (section) {
//       section.scrollIntoView({ behavior: 'smooth' });
//     }
//   }}
//     className="group relative bg-white text-[#2032B8] font-bold rounded-full shadow-[0_10px_35px_rgba(0,0,0,0.25)] transition-colors duration-300 hover:text-white overflow-hidden cursor-pointer tracking-wide flex items-center justify-center"
//     style={{
//       width: '300px',
//       height: '70px',
//       padding: '28px 40px',
//       gap: '10px',
//       borderRadius: '100px',
//     }}
//   >
//     {/* Radial Expansion Layer */}
//     <div
//       className="absolute inset-0 transition-[clip-path] duration-700 ease-out
//                  [clip-path:circle(0%_at_0%_0%)] group-hover:[clip-path:circle(150%_at_0%_0%)]"
//       style={{
//         background: 'linear-gradient(90deg, #6d28d9, #9333ea)',
//       }}
//     ></div>

//     {/* Button Text */}
//     <span className="relative z-10 text-[16px]">
//       View Internship Programs
//     </span>
//   </button>
// </div>

//         <div className="max-w-[650px] w-full mt-2 md:mt-0">
//           <p className="text-[15px] md:text-[17px] leading-[150%] text-gray-300/75 text-center md:text-right font-sans font-normal tracking-wide">
//             Braghu offers self-paced internships built around practical
//             projects, structured <br className="hidden md:inline" />
//             assessments, and verifiable certifications, designed for independent
//             learners.
//           </p>
//         </div>
//       </footer>

//       {/* ─── PROGRAM BENEFITS SECTION ─── */}
//       <section
//         id="why-braghu"
//         className="max-w-5xl mx-auto mt-24 md:mt-32 px-6 relative z-10"
//       >
//         <div className="text-center max-w-2xl mx-auto mb-14 md:mb-20">
//           <h2 className="text-3xl sm:text-4xl font-nunito font-semibold tracking-tight mb-2.5 text-white text-[32px] md:text-[38px]">
//             Program Benefits
//           </h2>
//           {/* ADJUSTED: Increased sub-header paragraph font sizes */}
//           <p className="text-gray-400/90 text-[15px] md:text-[17px] font-sans font-normal tracking-wide">
//             A modern, project-driven approach to mastering <br />
//             high-demand skills and advancing your career.
//           </p>
//         </div>

//         <div className="relative max-w-4xl mx-auto">
//           {/* Timeline Node Axis Track Line */}
//           <div className="hidden md:block absolute left-1/2 transform -translate-x-1/2 h-[90%] w-[1px] bg-white/15 top-4" />

//           <div className="space-y-10 md:space-y-0">
//             {/* Row 1 */}
//             <div className="grid md:grid-cols-2 md:gap-x-12 items-start relative">
//               <div className="text-center md:text-right flex flex-col items-center md:items-end space-y-2.5 pb-6 md:pb-16">
//                 <div className="flex items-center justify-center">
//                   <img src="/benefits/benefit1.png" alt="Icon" className="w-10 h-10 object-contain" />
//                 </div>
//                 <h3 className="text-base font-bold text-white tracking-wide">No Traditional Training</h3>
//                 {/* ADJUSTED: Increased text sizes for description paragraphs */}
//                 <p className="text-[14px] md:text-[16px] text-gray-400/90 md:max-w-sm leading-relaxed font-sans">
//                   We skip the boring recorded lessons. Your learning is 100% driven by high-impact projects and skill-testing quizzes.
//                 </p>
//               </div>
//               <div className="hidden md:block absolute left-1/2 top-3 -translate-x-1/2 w-1.5 h-1.5 rounded-full bg-white/40 ring-4 ring-white/5" />

//               <div className="text-center md:text-left flex flex-col items-center md:items-start space-y-2.5 md:pt-14 pb-6 md:pb-16 md:pl-8">
//                 <div className="flex items-center justify-center">
//                   <img src="/benefits/benefit2.png" alt="Icon" className="w-10 h-10 object-contain" />
//                 </div>
//                 <h3 className="text-base font-bold text-white tracking-wide">24/7 Resource Library</h3>
//                 <p className="text-[14px] md:text-[16px] text-gray-400/90 md:max-w-sm leading-relaxed font-sans">
//                   Instant access to curated tutorials, code samples, and cheat-sheets. Everything you need to execute, anytime.
//                 </p>
//               </div>
//             </div>

//             {/* Row 2 */}
//             <div className="grid md:grid-cols-2 md:gap-x-12 items-start relative">
//               <div className="text-center md:text-right flex flex-col items-center md:items-end space-y-2.5 pb-6 md:pb-16">
//                 <div className="flex items-center justify-center">
//                   <img src="/benefits/benefit3.png" alt="Icon" className="w-10 h-10 object-contain" />
//                 </div>
//                 <h3 className="text-base font-bold text-white tracking-wide">Free Practice Questions</h3>
//                 <p className="text-[14px] md:text-[16px] text-gray-400/90 md:max-w-sm leading-relaxed font-sans">
//                   Test your knowledge before you even enroll. Benchmark your current level and get familiar with our fast-paced format.
//                 </p>
//               </div>
//               <div className="hidden md:block absolute left-1/2 top-[12px] -translate-x-1/2 w-1.5 h-1.5 rounded-full bg-white/40 ring-4 ring-white/5" />

//               <div className="text-center md:text-left flex flex-col items-center md:items-start space-y-2.5 md:pt-14 pb-6 md:pb-16 md:pl-8">
//                 <div className="flex items-center justify-center">
//                   <img src="/benefits/benefit4.png" alt="Icon" className="w-10 h-10 object-contain" />
//                 </div>
//                 <h3 className="text-base font-bold text-white tracking-wide">Progress Dashboard</h3>
//                 <p className="text-[14px] md:text-[16px] text-gray-400/90 md:max-w-sm leading-relaxed font-sans">
//                   Stay on top of your game. Monitor task completions, quiz scores, and upcoming milestones in one sleek interface.
//                 </p>
//               </div>
//             </div>

//             {/* Row 3 */}
//             <div className="grid md:grid-cols-2 md:gap-x-12 items-start relative">
//               <div className="text-center md:text-right flex flex-col items-center md:items-end space-y-2.5 pb-6 md:pb-4">
//                 <div className="flex items-center justify-center">
//                   <img src="/benefits/benefit5.png" alt="Icon" className="w-10 h-10 object-contain" />
//                 </div>
//                 <h3 className="text-base font-bold text-white tracking-wide">Self-Paced Projects</h3>
//                 <p className="text-[14px] md:text-[16px] text-gray-400/90 md:max-w-sm leading-relaxed font-sans">
//                   Build on your own time. Weekly milestone projects turn abstract theory into tangible, portfolio-ready deliverables.
//                 </p>
//               </div>
//               <div className="hidden md:block absolute left-1/2 top-[12px] -translate-x-1/2 w-1.5 h-1.5 rounded-full bg-white/40 ring-4 ring-white/5" />

//               <div className="text-center md:text-left flex flex-col items-center md:items-start space-y-2.5 md:pt-14 md:pl-8">
//                 <div className="flex items-center justify-center">
//                   <img src="/benefits/benefit6.png" alt="Icon" className="w-10 h-10 object-contain" />
//                 </div>
//                 <h3 className="text-base font-bold text-white tracking-wide">Digital Certification</h3>
//                 <p className="text-[14px] md:text-[16px] text-gray-400/90 md:max-w-sm leading-relaxed font-sans">
//                   Earn a shareable, verifiable certificate that proves your ability to build and execute real-world tech solutions.
//                 </p>
//               </div>
//             </div>
//           </div>
//         </div>
        
//       </section>
     
//     </div>
//   );
// }


import { useState } from "react";
import Navbar from "./Navbar"; 

export default function LandingPage() {
  const [coords, setCoords] = useState({ x: 0, y: 0 });

  const handleInteraction = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    let clientX, clientY;

    if (e.type.includes("touch")) {
      clientX = e.touches[0].clientX;
      clientY = e.touches[0].clientY;
    } else {
      clientX = e.clientX;
      clientY = e.clientY;
    }

    const x = clientX - rect.left;
    const y = clientY - rect.top;
    setCoords({ x, y });
  };

  return (
    <div
      className="relative min-h-screen w-full bg-[#0a0a0a] font-sans text-white select-none pb-24"
      style={{
        backgroundImage: `url('/home/bg-section.jpeg')`,
        backgroundSize: "cover",
        backgroundPosition: "top center",
        backgroundAttachment: "local",
        backgroundRepeat: "no-repeat",
      }}
    >
      {/* ─── NAVBAR COMPONENT ─── */}
      <Navbar />

      {/* ─── HERO MAIN CONTENT ─── */}
      <main
        id="home"
        className="relative z-10 flex flex-col justify-center px-6 md:px-16 mt-12 md:mt-16 font-nunito font-medium text-white select-none"
      >
        <div className="flex flex-col gap-6 md:gap-2 max-w-7xl mx-auto w-full">
          <div className="flex flex-col items-start group">
            <h1 className="text-4xl sm:text-6xl md:text-[4.8rem] lg:text-[5.5rem] opacity-95 leading-none  tracking-tight">
              BUILD PROJECTS
            </h1>
            <span className="block md:hidden w-24 h-[2px] bg-white/40 mt-2 rounded-full" />
          </div>

          <div className="flex flex-col items-center md:translate-x-[1.5%]">
            <div className="flex flex-col items-center md:items-start">
              <h1 className="text-4xl sm:text-6xl md:text-[4.8rem] lg:text-[5.5rem] opacity-95 leading-none  tracking-tight">
                PROVE SKILLS
              </h1>
              <span className="block md:hidden w-20 h-[2px] bg-white/40 mt-2 rounded-full" />
            </div>
          </div>

          <div className="flex flex-col items-end">
            <div className="flex flex-col items-end">
              <h1 className="text-4xl sm:text-6xl md:text-[4.8rem] lg:text-[5.5rem] opacity-95 leading-none  tracking-tight">
                GET CERTIFIED
              </h1>
              <span className="block md:hidden w-24 h-[2px] bg-white/40 mt-2 rounded-full" />
            </div>
          </div>
        </div>
      </main>

      {/* ─── HERO FOOTER / SPLIT CTA SECTION ─── */}
      <footer className="relative z-10 mt-14 md:mt-16 px-6 md:px-16 pb-12 flex flex-col md:flex-row items-center md:items-center justify-between gap-6 max-w-7xl mx-auto w-full">
        <div className="shrink-0">
          <button
            onClick={() => {
              const section = document.getElementById('programs');
              if (section) {
                section.scrollIntoView({ behavior: 'smooth' });
              }
            }}
            className="group relative bg-white text-[#2032B8] font-bold rounded-full shadow-[0_10px_35px_rgba(0,0,0,0.25)] transition-colors duration-300 hover:text-white overflow-hidden cursor-pointer tracking-wide flex items-center justify-center"
            style={{
              width: '300px',
              height: '70px',
              padding: '28px 40px',
              gap: '10px',
              borderRadius: '100px',
            }}
          >
            <div
              className="absolute inset-0 transition-[clip-path] duration-700 ease-out
                         [clip-path:circle(0%_at_0%_0%)] group-hover:[clip-path:circle(150%_at_0%_0%)]"
              style={{
                background: 'linear-gradient(90deg, #6d28d9, #9333ea)',
              }}
            ></div>
            <span className="relative z-10 text-[16px]">
              View Internship Programs
            </span>
          </button>
        </div>

        <div className="max-w-[650px] w-full mt-2 md:mt-0">
          <p className="text-[15px] md:text-[17px] leading-[150%] text-gray-300/75 text-center md:text-right font-sans font-normal tracking-wide">
            Braghu offers self-paced internships built around practical
            projects, structured <br className="hidden md:inline" />
            assessments, and verifiable certifications, designed for independent
            learners.
          </p>
        </div>
      </footer>

      {/* ─── PROGRAM BENEFITS SECTION ─── */}
      <section
        id="why-braghu"
        className="max-w-5xl mx-auto mt-24 md:mt-32 px-6 relative z-10"
      >
        <div className="text-center max-w-2xl mx-auto mb-14 md:mb-20">
          <h2 className="text-3xl sm:text-4xl font-nunito font-semibold tracking-tight mb-2.5 text-white text-[32px] md:text-[38px]">
            Program Benefits
          </h2>
          <p className="text-gray-400/90 text-[15px] md:text-[17px] font-sans font-normal tracking-wide">
            A modern, project-driven approach to mastering <br />
            high-demand skills and advancing your career.
          </p>
        </div>

        <div className="relative max-w-4xl mx-auto">
          <div className="hidden md:block absolute left-1/2 transform -translate-x-1/2 h-[90%] w-[1px] bg-white/15 top-4" />

          <div className="space-y-10 md:space-y-0">
            {/* Row 1 */}
            <div className="grid md:grid-cols-2 md:gap-x-12 items-start relative">
              <div className="text-center md:text-right flex flex-col items-center md:items-end space-y-2.5 pb-6 md:pb-16">
                <div className="flex items-center justify-center">
                  <img src="/benefits/benefit1.png" alt="Icon" className="w-10 h-10 object-contain" />
                </div>
                <h3 className="text-base font-bold text-white tracking-wide">No Traditional Training</h3>
                <p className="text-[14px] md:text-[16px] text-gray-400/90 md:max-w-sm leading-relaxed font-sans">
                  We skip the boring recorded lessons. Your learning is 100% driven by high-impact projects and skill-testing quizzes.
                </p>
              </div>
              <div className="hidden md:block absolute left-1/2 top-3 -translate-x-1/2 w-1.5 h-1.5 rounded-full bg-white/40 ring-4 ring-white/5" />

              <div className="text-center md:text-left flex flex-col items-center md:items-start space-y-2.5 md:pt-14 pb-6 md:pb-16 md:pl-8">
                <div className="flex items-center justify-center">
                  <img src="/benefits/benefit2.png" alt="Icon" className="w-10 h-10 object-contain" />
                </div>
                <h3 className="text-base font-bold text-white tracking-wide">24/7 Resource Library</h3>
                <p className="text-[14px] md:text-[16px] text-gray-400/90 md:max-w-sm leading-relaxed font-sans">
                  Instant access to curated tutorials, code samples, and cheat-sheets. Everything you need to execute, anytime.
                </p>
              </div>
            </div>

            {/* Row 2 */}
            <div className="grid md:grid-cols-2 md:gap-x-12 items-start relative">
              <div className="text-center md:text-right flex flex-col items-center md:items-end space-y-2.5 pb-6 md:pb-16">
                <div className="flex items-center justify-center">
                  <img src="/benefits/benefit3.png" alt="Icon" className="w-10 h-10 object-contain" />
                </div>
                <h3 className="text-base font-bold text-white tracking-wide">Free Practice Questions</h3>
                <p className="text-[14px] md:text-[16px] text-gray-400/90 md:max-w-sm leading-relaxed font-sans">
                  Test your knowledge before you even enroll. Benchmark your current level and get familiar with our fast-paced format.
                </p>
              </div>
              <div className="hidden md:block absolute left-1/2 top-[12px] -translate-x-1/2 w-1.5 h-1.5 rounded-full bg-white/40 ring-4 ring-white/5" />

              <div className="text-center md:text-left flex flex-col items-center md:items-start space-y-2.5 md:pt-14 pb-6 md:pb-16 md:pl-8">
                <div className="flex items-center justify-center">
                  <img src="/benefits/benefit4.png" alt="Icon" className="w-10 h-10 object-contain" />
                </div>
                <h3 className="text-base font-bold text-white tracking-wide">Progress Dashboard</h3>
                <p className="text-[14px] md:text-[16px] text-gray-400/90 md:max-w-sm leading-relaxed font-sans">
                  Stay on top of your game. Monitor task completions, quiz scores, and upcoming milestones in one sleek interface.
                </p>
              </div>
            </div>

            {/* Row 3 */}
            <div className="grid md:grid-cols-2 md:gap-x-12 items-start relative">
              <div className="text-center md:text-right flex flex-col items-center md:items-end space-y-2.5 pb-6 md:pb-4">
                <div className="flex items-center justify-center">
                  <img src="/benefits/benefit5.png" alt="Icon" className="w-10 h-10 object-contain" />
                </div>
                <h3 className="text-base font-bold text-white tracking-wide">Self-Paced Projects</h3>
                <p className="text-[14px] md:text-[16px] text-gray-400/90 md:max-w-sm leading-relaxed font-sans">
                  Build on your own time. Weekly milestone projects turn abstract theory into tangible, portfolio-ready deliverables.
                </p>
              </div>
              <div className="hidden md:block absolute left-1/2 top-[12px] -translate-x-1/2 w-1.5 h-1.5 rounded-full bg-white/40 ring-4 ring-white/5" />

              <div className="text-center md:text-left flex flex-col items-center md:items-start space-y-2.5 md:pt-14 md:pl-8">
                <div className="flex items-center justify-center">
                  <img src="/benefits/benefit6.png" alt="Icon" className="w-10 h-10 object-contain" />
                </div>
                <h3 className="text-base font-bold text-white tracking-wide">Digital Certification</h3>
                <p className="text-[14px] md:text-[16px] text-gray-400/90 md:max-w-sm leading-relaxed font-sans">
                  Earn a shareable, verifiable certificate that proves your ability to build and execute real-world tech solutions.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
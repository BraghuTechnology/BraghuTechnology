
import { Link } from "react-router-dom";
import Navbar from "./Navbar";

export default function Home() {
  return (
    <div className="min-h-screen text-white flex flex-col relative overflow-hidden bg-[url('/header/bg-section.jpeg')] bg-cover bg-center">
      <div className="absolute inset-0 bg-[#030712]/60 pointer-events-none" />
      <Navbar />

      <main className="flex-grow flex items-center justify-start sm:justify-center px-4 sm:px-12 lg:px-16 pt-4 sm:pt-30 pb-6 sm:pb-12 relative z-10 w-full">
        <div className="max-w-7xl mx-auto w-full flex flex-col items-start sm:items-center text-left sm:text-center">
          
          {/* Heading with Centered Shorter Lines */}
          <h1 className="text-2xl xs:text-2xl sm:text-5xl lg:text-[85px] leading-[1.2] tracking-normal uppercase mb-3 sm:mb-8 drop-shadow-sm font-['Nunito'] font-light w-full">
            {/* Step 1: Left Aligned */}
            <span className="block text-white text-left font-['Nunito'] font-light">
              <span className="inline-block relative pb-1 sm:pb-2">
                BUILD PROJECTS
                <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-1/3 sm:w-1/4 h-[2px] sm:h-1 bg-white rounded-full" />
              </span>
            </span>

            {/* Step 2: Center Aligned on mobile as per design reference */}
            <span className="block text-white text-center my-1 sm:my-3 font-['Nunito'] font-light">
              <span className="inline-block relative pb-1 sm:pb-2">
                PROVE SKILLS
                <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-1/3 sm:w-1/4 h-[2px] sm:h-1 bg-white rounded-full" />
              </span>
            </span>

            {/* Step 3: Right Aligned */}
            <span className="block text-white text-right font-['Nunito'] font-light">
              <span className="inline-block relative pb-1 sm:pb-2">
                GET CERTIFIED
                <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-1/3 sm:w-1/4 h-[2px] sm:h-1 bg-white rounded-full" />
              </span>
            </span>
          </h1>

          {/* Action Buttons - Keeping both buttons as requested */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4 w-full max-w-md sm:max-w-none mt-12 sm:mt-6">
            <Link 
              to="/internship-programs" 
              className="group relative inline-flex items-center justify-center bg-white text-[#2032B8] font-bold py-3 sm:py-4 px-6 sm:px-10 rounded-full shadow-[0_10px_35px_rgba(0,0,0,0.25)] transition-colors duration-300 hover:text-white overflow-hidden cursor-pointer tracking-wide no-underline active:scale-95 touch-manipulation w-full sm:w-auto"
            >
              <div className="absolute inset-0 transition-[clip-path] duration-700 ease-out [clip-path:circle(0%_at_0%_50%)] group-hover:[clip-path:circle(150%_at_0%_50%)] bg-gradient-to-r from-[#6d28d9] to-[#9333ea]" />
              <span className="relative z-10 text-sm sm:text-base whitespace-nowrap font-['Nunito',sans-serif]">Start Your Internship</span>
            </Link>

            <Link 
              to="/exploreProjects" 
              className="group relative inline-flex items-center justify-center bg-white text-[#2032B8] font-bold py-3 sm:py-4 px-6 sm:px-10 rounded-full shadow-[0_10px_35px_rgba(0,0,0,0.25)] transition-colors duration-300 hover:text-white overflow-hidden cursor-pointer tracking-wide no-underline active:scale-95 touch-manipulation w-full sm:w-auto"
            >
              <div className="absolute inset-0 transition-[clip-path] duration-700 ease-out [clip-path:circle(0%_at_0%_50%)] group-hover:[clip-path:circle(150%_at_0%_50%)] bg-gradient-to-r from-[#6d28d9] to-[#9333ea]" />
              <span className="relative z-10 text-sm sm:text-base whitespace-nowrap font-['Nunito',sans-serif]">Explore Case Studies</span>
            </Link>
          </div>

          {/* Description Paragraph - Left-aligned text on mobile matching reference */}
          <p className="max-w-2xl text-gray-200 text-md sm:text-base lg:text-lg text-left sm:text-justify font-normal leading-relaxed opacity-90 drop-shadow mx-auto px-2 mt-15">
            Braghu offers self-paced internships built around practical projects, structured assessments, and verifiable certifications, designed for independent learners.
          </p>

        </div>
      </main>
    </div>
  );
}
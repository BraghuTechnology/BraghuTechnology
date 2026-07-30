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

          {/* Main Headline with Custom Font Specifications for BUILD PROJECTS & PROVE SKILLS */}
          <h1 className="font-['Nunito'] font-medium text-5xl sm:text-7xl lg:text-[90px] leading-[100%] tracking-[0%] capitalize mb-6 drop-shadow-sm ">
            <span className="block text-white">build projects</span>
            <span className="block text-white my-3">prove skills</span>
            <span className="block bg-gradient-to-r from-[#EE8856] via-rose-500 to-[#6150CF] bg-clip-text text-transparent pb-2 font-black text-4xl sm:text-6xl lg:text-[80px]">
              GET CERTIFIED
            </span>
          </h1>

          {/* Subtitle / Description */}
          <p className="max-w-2xl text-gray-200 text-base sm:text-lg font-normal leading-relaxed mb-10 opacity-90 drop-shadow">
            Braghu offers self-paced internships built around practical
            projects, structured assessments, and verifiable certifications,
            designed for independent learners.
          </p>

          {/* Call to Action Button */}
          <div className="flex items-center justify-center w-full sm:w-auto">
            <a
              href="/internship-programs"
              className="w-full sm:w-auto inline-flex items-center justify-center px-6 py-3.5 sm:px-8 sm:py-4 rounded-xl bg-gradient-to-r from-[#2B32D9] to-[#6150CF] hover:opacity-95 text-white font-semibold text-sm sm:text-base shadow-[0_0_25px_rgba(43,50,217,0.4)] transition-all transform hover:-translate-y-0.5"
            >
              <span>Start Your Internship</span>
              <svg
                className="w-4 h-4 sm:w-5 sm:h-5 ml-2 shrink-0"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M14 5l7 7m0 0l-7 7m7-7H3"
                />
              </svg>
            </a>
          </div>
        </div>
      </main>
    </div>
  );
}

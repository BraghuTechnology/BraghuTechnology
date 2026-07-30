export default function OnlineCommunitySection() {
  // Community cards data updated with braghu_technology across all blocks
  const communities = [
    {
      name: "Facebook community",
      members: "braghu_technology",
      icon: (
        <svg
          className="w-6 h-6 text-blue-400"
          fill="currentColor"
          viewBox="0 0 24 24"
        >
          <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
        </svg>
      ),
      bgGradient: "from-blue-600/20 to-indigo-900/40",
    },
    {
      name: "LinkedIn community",
      members: "braghu_technology",
      icon: (
        <svg
          className="w-6 h-6 text-blue-300"
          fill="currentColor"
          viewBox="0 0 24 24"
        >
          <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
        </svg>
      ),
      bgGradient: "from-blue-900/30 to-purple-900/40",
    },
    {
      name: "Telegram community",
      members: "braghu_technology",
      icon: (
        <svg
          className="w-6 h-6 text-sky-400"
          fill="currentColor"
          viewBox="0 0 24 24"
        >
          <path d="M12 0c-6.627 0-12 5.373-12 12s5.373 12 12 12 12-5.373 12-12-5.373-12-12-12zm5.894 8.221l-1.97 9.28c-.145.658-.537.818-1.084.508l-3-2.21-1.446 1.394c-.14.14-.26.26-.534.26l.213-3.053 5.56-5.023c.242-.213-.054-.333-.373-.121l-6.871 4.326-2.962-.924c-.643-.204-.657-.643.136-.953l11.57-4.461c.537-.194 1.006.131.832.941z" />
        </svg>
      ),
      bgGradient: "from-sky-600/20 to-blue-900/40",
    },
    {
      name: "Instagram community",
      members: "braghu_technology",
      icon: (
        <svg
          className="w-6 h-6 text-pink-400"
          fill="currentColor"
          viewBox="0 0 24 24"
        >
          <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
        </svg>
      ),
      bgGradient: "from-pink-600/20 to-purple-900/40",
    },
  ];

  // Companies partner logos/names data with image key added
  const companies = [
    { name: "Meta", logoText: "VR", image: "/slider/vr.png" },
    { name: "Google", logoText: "nanda", image: "/slider/nanda.png" },
    { name: "Microsoft", logoText: "nirmal", image: "/slider/nirmal.png" },
    { name: "Spotify", logoText: "Spotify", image: "/slider/shanti.png" },
  ];

  // Duplicate arrays for seamless infinite scrolling
  const duplicatedCommunities = [
    ...communities,
    ...communities,
    ...communities,
  ];
  const duplicatedCompanies = [...companies, ...companies, ...companies];

  return (
    <section className="py-20 bg-[url('/slider/slider.png')] bg-cover bg-center text-white relative overflow-hidden font-['Work_Sans']">
      {/* Dark overlay for rich contrast */}
      <div className="absolute inset-0 bg-[#030712]/65 pointer-events-none" />

      {/* --- First Slider: Online Community --- */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 mb-12 text-center  ">
        <h2 className="text-3xl sm:text-5xl  tracking-tight mb-4 font-[MuseoModerno]">
          Our Growing Online{" "}
          <span className="bg-gradient-to-r from-orange-400 via-rose-500 to-[#6150CF] bg-clip-text text-transparent">
            Community
          </span>
        </h2>
        <p className="max-w-2xl mx-auto text-gray-300 text-base sm:text-lg font-normal leading-relaxed opacity-90">
          Connect with a community of individuals who share your vision,
          unlocking endless opportunities and fostering personal growth as you
          pursue success.
        </p>
      </div>

      <div className="relative z-10 w-full overflow-hidden py-4 mb-24">
        <div className="absolute top-0 bottom-0 left-0 w-24 bg-gradient-to-r from-[#030712] to-transparent z-20 pointer-events-none hidden sm:block" />
        <div className="absolute top-0 bottom-0 right-0 w-24 bg-gradient-to-l from-[#030712] to-transparent z-20 pointer-events-none hidden sm:block" />

        <div className="flex w-max animate-marquee space-x-6 hover:[animation-play-state:paused]">
          {duplicatedCommunities.map((item, index) => (
            <div
              key={index}
              className={`w-[290px] sm:w-[330px] p-6 rounded-2xl bg-gradient-to-br ${item.bgGradient} backdrop-blur-xl border border-white/10 shadow-[0_8px_32px_rgba(0,0,0,0.3)] flex items-center space-x-4 transition-all duration-300 hover:border-orange-400/50 hover:scale-[1.02]`}
            >
              <div className="p-3.5 rounded-xl bg-gray-900/80 border border-white/10 shrink-0 shadow-inner">
                {item.icon}
              </div>
              <div className="flex flex-col min-w-0">
                <span className="text-xl sm:text-2xl font-black tracking-tight text-white truncate">
                  {item.members}
                </span>
                <span className="text-xs sm:text-sm font-medium text-gray-300 capitalize truncate">
                  {item.name}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* --- Second Slider: Companies Where Our Learners Have Progressed --- */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 mb-12 text-center">
        <h2 className="text-2xl sm:text-4xl font-[MuseoModerno] tracking-tight mb-3">
          Showcasing Solutions Built for Our {" "}
          <span className="bg-gradient-to-r from-orange-400 via-rose-500 to-[#6150CF] bg-clip-text text-transparent">
            Valued Clients
          </span>
        </h2>
        <p className="max-w-2xl mx-auto text-gray-300 text-sm sm:text-base font-normal leading-relaxed opacity-90">
          Building Next-Generation Solutions for Fast-Growing Startups
        </p>
      </div>

      <div className="relative z-10 w-full overflow-hidden py-4">
        <div className="absolute top-0 bottom-0 left-0 w-24 bg-gradient-to-r from-[#030712] to-transparent z-20 pointer-events-none hidden sm:block" />
        <div className="absolute top-0 bottom-0 right-0 w-24 bg-gradient-to-l from-[#030712] to-transparent z-20 pointer-events-none hidden sm:block" />

        <div className="flex w-max animate-marquee-reverse space-x-6 hover:[animation-play-state:paused]">
          {duplicatedCompanies.map((comp, index) => (
            <div
              key={index}
              className="w-[200px] sm:w-[220px] h-[80px] rounded-xl bg-gray-950/60 backdrop-blur-md border border-white/10 shadow-[0_4px_20px_rgba(0,0,0,0.4)] flex items-center justify-center transition-all duration-300 hover:border-orange-400/50 hover:bg-gray-900/80 group overflow-hidden relative"
            >
              <img
                src={comp.image}
                alt={comp.name}
                className="w-full h-full object-contain p-2.5 opacity-80 group-hover:opacity-100 transition-opacity"
                onError={(e) => {
                  e.target.style.display = "none";
                  e.target.nextSibling.style.display = "block";
                }}
              />
              <span
                className="text-lg sm:text-xl font-bold tracking-wider text-gray-300 group-hover:text-white transition-colors"
                style={{ display: "none" }}
              >
                {comp.logoText}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Tailwind Custom Keyframes style injection */}
      <style>{`
        @keyframes marquee {
          0% { transform: translateX(0%); }
          100% { transform: translateX(-33.333%); }
        }
        @keyframes marqueeReverse {
          0% { transform: translateX(-33.333%); }
          100% { transform: translateX(0%); }
        }
        .animate-marquee {
          display: flex;
          animation: marquee 30s linear infinite;
        }
        .animate-marquee-reverse {
          display: flex;
          animation: marqueeReverse 30s linear infinite;
        }
      `}</style>
    </section>
  );
}
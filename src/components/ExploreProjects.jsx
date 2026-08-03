export default function ExploreProjects() {
  const projects = [
    {
      title: "Real Estate Property Marketplace",
      description:
        "A feature-rich property listing and management platform offering advanced neighborhood search filters, mortgage calculation tools, and direct agent communication for homebuyers and realtors.",
      tags: ["React", "Node.js", "Tailwind CSS", "MongoDB"],
      liveDemoUrl: "https://nirmaldevelopers.netlify.app/",
      imageUrl: "/projects/nirmal.jpg",
      bgGradient: "from-blue-600/20 to-indigo-900/40",
    },
    {
      title: "Architectural Aluminium & Glass Solutions",
      description:
        "A specialized industrial showcase platform featuring custom facade engineering, structural glazing catalogues, sliding door systems, and automated quotation tools for commercial and residential contractors.",
      tags: ["React", "Node.js", "Tailwind CSS", "MongoDB"],
      liveDemoUrl: "https://nandaaluminium.netlify.app/",
      imageUrl: "/projects/nanda.jpg",
      bgGradient: "from-cyan-600/20 to-slate-900/40",
    },
    {
      title: "Architectural Aluminium & Glass Solutions",
      description:
        "A specialized industrial showcase platform featuring custom facade engineering, structural glazing catalogues, sliding door systems, and automated quotation tools for commercial and residential contractors.",
      tags: ["JavaScript", "CSS3", "HTML5"],
      liveDemoUrl: "https://vrenterprises-official.netlify.app/",
      imageUrl: "/projects/vr.png",
      bgGradient: "from-cyan-600/20 to-slate-900/40",
    },
    {
      title: "Modern Ergonomic Furniture & Living Suite",
      description:
        "A curated digital storefront and interior design showcase offering customizable modular seating, ergonomic office setups, and sustainable wooden decor collections for modern homes and corporate spaces.",
      tags: ["JavaScript", "CSS3", "HTML5"],
      liveDemoUrl: "https://gs-homeliness.onrender.com/",
      imageUrl: "/projects/homeliness.jpg",
      bgGradient: "from-amber-600/20 to-stone-900/40",
    },
  ];

  return (
    <section className="py-16 sm:py-20 bg-[url('/projects/project.png')] bg-cover bg-center text-white relative overflow-hidden font-['Nunito',sans-serif]" id="explore">
      <div className="absolute inset-0 bg-[#030712]/50 pointer-events-none" />

      {/* Header Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 mb-12 sm:mb-16 text-center">
        <span className="text-xs sm:text-sm font-semibold tracking-widest text-gray-400 uppercase mb-3 block font-['Work_Sans',sans-serif]">
          Portfolio & Case Studies
        </span>
        <h2 className="text-2xl sm:text-4xl md:text-5xl tracking-tight mb-4 font-[MuseoModerno]">
          Explore Our Featured{" "}
          <span className="bg-gradient-to-r from-orange-400 via-rose-500 to-[#6150CF] bg-clip-text text-transparent">
            Company Projects
          </span>
        </h2>
        <p className="max-w-2xl mx-auto text-gray-300 text-sm sm:text-base md:text-lg font-normal leading-relaxed opacity-90 px-2">
          Discover robust, production-ready applications and software solutions
          engineered by braghu_technology for modern enterprises.
        </p>
      </div>

      {/* Projects Grid */}
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 mb-12 sm:mb-16">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {projects.map((project, index) => (
            <div
              key={index}
              className={`rounded-2xl bg-gradient-to-br ${project.bgGradient} backdrop-blur-xl border border-white/10 shadow-[0_8px_32px_rgba(0,0,0,0.3)] flex flex-col justify-between overflow-hidden transition-all duration-300 group`}
            >
              <div className="relative w-full h-36 sm:h-44 overflow-hidden border-b border-white/10 bg-gray-900">
                <img
                  src={project.imageUrl}
                  alt={project.title}
                  loading="lazy"
                  className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#030712]/80 via-transparent to-transparent opacity-60" />
              </div>

              <div className="p-4 sm:p-5 flex flex-col flex-grow justify-between">
                <div>
                  <h3 className="text-base sm:text-lg font-bold tracking-tight text-white mb-2 font-['Work_Sans',sans-serif]">
                    {project.title}
                  </h3>
                  <p className="text-gray-300 text-xs sm:text-sm leading-relaxed mb-4 opacity-90 line-clamp-3">
                    {project.description}
                  </p>
                  
                  <div className="flex flex-wrap gap-1.5 mb-4">
                    {project.tags.map((tag, tagIndex) => (
                      <span
                        key={tagIndex}
                        className="px-2.5 py-0.5 rounded-full bg-gray-900/60 border border-white/15 text-[11px] font-medium text-gray-300"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                <div>
                  <a
                    href={project.liveDemoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group/btn relative inline-flex items-center justify-center w-full px-3.5 py-2.5 rounded-xl bg-white/15 text-white font-semibold text-xs transition-colors duration-300 overflow-hidden cursor-pointer tracking-wide no-underline active:scale-95 touch-manipulation border border-white/20"
                  >
                    <div className="absolute inset-0 transition-[clip-path] duration-700 ease-out [clip-path:circle(0%_at_0%_50%)] group-hover/btn:[clip-path:circle(150%_at_0%_50%)] bg-gradient-to-r from-[#6d28d9] to-[#9333ea]" />
                    <span className="relative z-10 flex items-center justify-center space-x-1.5">
                      <span>Live Demo</span>
                      <svg
                        className="w-3.5 h-3.5 text-purple-300 group-hover/btn:text-white transition-all"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth="2"
                          d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
                        />
                      </svg>
                    </span>
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom Banner Footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="p-5 sm:p-8 rounded-2xl bg-gray-950/60 backdrop-blur-md border border-white/10 shadow-[0_4px_20px_rgba(0,0,0,0.4)] flex flex-col sm:flex-row items-center justify-between gap-4 sm:gap-6 text-center sm:text-left">
          <div className="flex flex-col sm:flex-row items-center space-y-3 sm:space-y-0 sm:space-x-4">
            <div className="w-10 h-10 rounded-xl bg-purple-500/10 border border-purple-500/20 flex items-center justify-center shrink-0">
              <svg
                className="w-5 h-5 text-purple-400"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M13 10V3L4 14h7v7l9-11h-7z"
                />
              </svg>
            </div>
            <p className="text-sm sm:text-base font-medium text-gray-300">
              Discover Our Full Range of Solutions
            </p>
          </div>
          <div className="w-full sm:w-auto">
            <a
              href="/exploreProjects"
              className="group/cta relative inline-flex items-center justify-center w-full sm:w-auto px-6 py-3 rounded-xl bg-white text-gray-900 font-semibold text-sm transition-colors duration-300 overflow-hidden cursor-pointer tracking-wide no-underline active:scale-95 touch-manipulation shadow-lg hover:text-white"
            >
              <div className="absolute inset-0 transition-[clip-path] duration-700 ease-out [clip-path:circle(0%_at_0%_50%)] group-hover/cta:[clip-path:circle(150%_at_0%_50%)] bg-gradient-to-r from-[#6d28d9] to-[#9333ea]" />
              <span className="relative z-10 whitespace-nowrap">
                View All Projects →
              </span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
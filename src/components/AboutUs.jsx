import { Link } from "react-router-dom";

const marqueeItems = [
  "App Development",
  "UI/UX Design",
  "Data Science",
  "Web Development",
  "App Development",
  "UI/UX Design",
  "Data Science",
];

function Marquee() {
  return (
    <>
      <style>{`
        @keyframes marquee { 
          0% { transform: translateX(0%); } 
          100% { transform: translateX(-50%); } 
        }
        .animate-marquee { 
          display: flex;
          width: max-content;
          animation: marquee 12s linear infinite; 
        }
        .animate-marquee:hover {
          animation-play-state: paused;
        }
      `}</style>
      <div className="w-full relative -translate-y-1 -rotate-2 mb-8 overflow-hidden z-30">
        <div className="w-full sm:w-[120%] sm:-translate-x-[5%] border-t-2 border-cyan-300/70 bg-gradient-to-r from-slate-50 to-white py-2 shadow-lg">
          <div className="overflow-hidden whitespace-nowrap">
            <div className="animate-marquee">
              {[...marqueeItems, ...marqueeItems, ...marqueeItems, ...marqueeItems].map((item, i) => (
                <span
                  key={i}
                  className="mx-4 flex items-center gap-4 text-sm font-medium tracking-wide text-blue-900 inline-flex"
                >
                  {item} <span className="text-blue-300">•</span>
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default function AboutUs() {
  return (
    <div className="relative min-h-screen w-full overflow-x-hidden bg-[#0a0a0a] font-['Work_Sans',sans-serif] text-white" id="about">
      {/* Background */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <div
          className="absolute inset-0 opacity-90 bg-center bg-cover bg-no-repeat"
          style={{ backgroundImage: "url('/aboutus/aboutus.png')" }}
        />
      </div>

      {/* Marquee placed at the top */}
      <div className="relative z-30 pt-4 overflow-hidden">
        <Marquee />
      </div>

      <main className="relative z-20 flex flex-col items-center px-4 sm:px-6 py-8 md:px-24 w-full max-w-6xl mx-auto box-border">
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-16 w-full">
          <div className="flex-1 space-y-6 text-center lg:text-left w-full">
            <h2 className="text-4xl sm:text-5xl md:text-6xl font-normal font-[MuseoModerno]">ABOUT US</h2>
            <p className="text-gray-300 leading-relaxed text-base sm:text-lg max-w-lg mx-auto font-['Nunito',sans-serif] lg:mx-0">
              Braghu is an innovative IT startup building scalable digital solutions, 
              delivering cutting-edge software engineering services, and empowering 
              businesses through next-gen tech transformation.
            </p>
            <p className="text-gray-300 leading-relaxed text-base sm:text-lg max-w-lg mx-auto font-['Nunito',sans-serif] lg:mx-0">
              Our dedicated team of engineers and strategists focuses on turning complex challenges into seamless, high-performance applications tailored to accelerate your modern business growth.
            </p>
             
            <Link
              to="/aboutdetails"
              className="group relative inline-flex items-center justify-center bg-white text-[#2032B8] font-bold py-4 px-10 rounded-full shadow-[0_10px_35px_rgba(0,0,0,0.25)] transition-colors duration-300 hover:text-white overflow-hidden cursor-pointer tracking-wide mx-auto mt-7 lg:mx-0 no-underline touch-manipulation"
            >
              <div className="absolute inset-0 transition-[clip-path] duration-700 ease-out [clip-path:circle(0%_at_0%_50%)] group-hover:[clip-path:circle(150%_at_0%_50%)] bg-gradient-to-r from-[#6d28d9] to-[#9333ea]" />
              <span className="relative z-10 text-base whitespace-nowrap font-['Nunito',sans-serif]">Uncover Our Story</span>
            </Link>
          </div>

          <div className="relative w-[280px] h-[280px] sm:w-[320px] sm:h-[320px] md:w-[420px] md:h-[420px] flex items-center justify-center flex-shrink-0 my-6 lg:my-0">
            <div className="absolute w-32 h-32 sm:w-40 sm:h-40 md:w-56 md:h-56 bg-[#6322b5] rounded-full" />
            <div className="absolute inset-0 z-10 pointer-events-none">
              <OrbitBubble delay="0s" radius="140px" label="1K+" sub="Clients Satisfied" size="w-24 h-24 sm:w-28 sm:h-28 md:w-36 md:h-36" />
              <OrbitBubble delay="-10s" radius="140px" label="10+" sub="Projects Completed" size="w-24 h-24 sm:w-28 sm:h-28 md:w-36 md:h-36" />
              <OrbitBubble delay="-20s" radius="140px" label="10+" sub="Domains Offered" size="w-24 h-24 sm:w-28 sm:h-28 md:w-36 md:h-36" />
              <OrbitBubble delay="-5s" radius="100px" size="w-6 h-6 sm:w-8 sm:h-8" isSmall />
              <OrbitBubble delay="-15s" radius="120px" size="w-8 h-8 sm:w-10 sm:h-10" isSmall />
            </div>
          </div>
        </div>

        {/* Updated IT Startup Section with Faster Floating Animation */}
        <div className="w-full mt-20 sm:mt-28 flex flex-col items-center text-center">
          <h2 className="text-3xl sm:text-4xl md:text-5xl tracking-tight mb-4 font-[MuseoModerno]">
            Trusted by Innovators <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-500">Everywhere</span>
          </h2>
          
          <p className="text-gray-400 max-w-2xl text-sm sm:text-base md:text-lg mb-12 sm:mb-16 font-['Nunito',sans-serif]">
            Braghu has engineered robust digital products and enterprise solutions across industries, accelerating growth through scalable architecture and agile execution.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 w-full">
            <div className="bg-[#382ec9]/80 border border-blue-500/30 rounded-3xl p-6 sm:p-8 backdrop-blur-xl flex flex-col items-center justify-center shadow-xl animate-float-bubble [animation-delay:0s]">
              <span className="text-2xl sm:text-3xl md:text-4xl font-black text-white mb-2 tracking-tight">100+</span>
              <span className="text-xs sm:text-sm font-bold tracking-widest text-blue-200 uppercase font-['Nunito',sans-serif]">OPEN PULL REQUESTS</span>
            </div>

            <div className="bg-[#382ec9]/80 border border-blue-500/30 rounded-3xl p-6 sm:p-8 backdrop-blur-xl flex flex-col items-center justify-center shadow-xl animate-float-bubble [animation-delay:1s]">
              <span className="text-2xl sm:text-3xl md:text-4xl font-black text-white mb-2 tracking-tight">99.9%</span>
              <span className="text-xs sm:text-sm font-bold tracking-widest text-blue-200 uppercase font-['Nunito',sans-serif]">Client Uptime</span>
            </div>

            <div className="bg-[#382ec9]/80 border border-blue-500/30 rounded-3xl p-6 sm:p-8 backdrop-blur-xl flex flex-col items-center justify-center shadow-xl animate-float-bubble [animation-delay:2s]">
              <span className="text-2xl sm:text-3xl md:text-4xl font-black text-white mb-2 tracking-tight">3+ PB</span>
              <span className="text-xs sm:text-sm font-bold tracking-widest text-blue-200 uppercase font-['Nunito',sans-serif]">TOTAL DATA MANAGED</span>
            </div>

            <div className="bg-[#382ec9]/80 border border-blue-500/30 rounded-3xl p-6 sm:p-8 backdrop-blur-xl flex flex-col items-center justify-center shadow-xl animate-float-bubble [animation-delay:3s]">
              <span className="text-2xl sm:text-3xl md:text-4xl font-black text-white mb-2 tracking-tight">99.99%</span>
              <span className="text-xs sm:text-sm font-bold tracking-widest text-blue-200 uppercase font-['Nunito',sans-serif]">SERVICE UPTIME</span>
            </div>
          </div>
        </div>
      </main>

      <style jsx global>{`
        @import url('https://fonts.googleapis.com/css2?family=Josefin+Sans:wght@300;400;600;700&family=Nunito:wght@400;600;700;800&family=Work+Sans:wght@400;600;700;900&display=swap');

        @keyframes orbitInOut {
          0% { transform: rotate(0deg) translateX(var(--r)) rotate(0deg); opacity: 1; }
          25% { transform: rotate(90deg) translateX(calc(var(--r) * 0.15)) rotate(-90deg); opacity: 0.8; }
          50% { transform: rotate(180deg) translateX(var(--r)) rotate(-180deg); opacity: 1; }
          75% { transform: rotate(270deg) translateX(calc(var(--r) * 0.15)) rotate(-270deg); opacity: 0.8; }
          100% { transform: rotate(360deg) translateX(var(--r)) rotate(-360deg); opacity: 1; }
        }
        .animate-orbit-dynamic { animation: orbitInOut 25s linear infinite; }

        @keyframes floatBubble {
          0%, 100% {
            transform: translateY(0px);
          }
          50% {
            transform: translateY(-12px);
          }
        }
        .animate-float-bubble {
          animation: floatBubble 3.5s ease-in-out infinite;
        }
      `}</style>
    </div>
  );
}

const OrbitBubble = ({ delay, radius, label, sub, size, isSmall = false }) => (
  <div
    className={`absolute top-1/2 left-1/2 flex flex-col items-center justify-center rounded-full border border-white/35 backdrop-blur-xl bg-white/10 animate-orbit-dynamic shadow-xl ${size}`}
    style={{ '--r': radius, animationDelay: delay, marginTop: '-32px', marginLeft: '-32px' }}
  >
    {!isSmall && (
      <div className="flex flex-col items-center">
        <span className="text-sm sm:text-xl md:text-3xl font-bold text-white font-['Work_Sans',sans-serif]">{label}</span>
        <span className="text-[6px] sm:text-[7px] md:text-[9px] font-bold uppercase tracking-wider text-white/90 text-center px-1 font-['Nunito',sans-serif]">
          {sub}
        </span>
      </div>
    )}
  </div>
);
const marqueeItems = [
  "App Development",
  "UI/UX Design",
  "Data Science",
  "Web Development",
  "App Development",
  "UI/UX Design",
  "Data Science",
];

export default function Marquee() {
  return (
    <>
      <style>{`
        @keyframes marquee { 0% { transform: translateX(0%); } 100% { transform: translateX(-50%); } }
        .animate-marquee { animation: marquee 25s linear infinite; }
      `}</style>
      <div className="w-full relative -translate-y-1 -rotate-2 mb-8">
        <div className="w-[120%] -translate-x-[5%] border-t-2 border-cyan-300/70 bg-gradient-to-r from-slate-50 to-white py-2 shadow-lg">
          <div className="flex animate-[marquee_18s_linear_infinite] whitespace-nowrap">
            {[...marqueeItems, ...marqueeItems].map((item, i) => (
              <span
                key={i}
                className="mx-4 flex items-center gap-4 text-sm font-medium tracking-wide text-blue-900"
              >
                {item} <span className="text-blue-300">•</span>
              </span>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
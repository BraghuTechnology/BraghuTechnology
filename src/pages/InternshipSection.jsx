// import { useState, useRef, useEffect } from "react";
// import { programs, categories, GOOGLE_FORM_URL } from "../data/programs";

// // ─────────────────────────────────────────────
// // ICONS
// // ─────────────────────────────────────────────
// const CheckIcon = () => (
//   <svg width="12" height="12" viewBox="0 0 24 24" fill="none">
//     <path d="M5 13l4 4L19 7" stroke="#EE8856" strokeWidth="2.5"
//       strokeLinecap="round" strokeLinejoin="round" />
//   </svg>
// );
// const ArrowIcon = () => (
//   <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
//     <path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" strokeWidth="2"
//       strokeLinecap="round" strokeLinejoin="round" />
//   </svg>
// );
// const ClockIcon = () => (
//   <svg width="11" height="11" viewBox="0 0 24 24" fill="none">
//     <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.8" />
//     <path d="M12 7v5l3 3" stroke="currentColor" strokeWidth="1.8"
//       strokeLinecap="round" />
//   </svg>
// );
// const GlobeIcon = () => (
//   <svg width="11" height="11" viewBox="0 0 24 24" fill="none">
//     <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.8" />
//     <path d="M12 3c-3 4-3 14 0 18M12 3c3 4 3 14 0 18M3 12h18" stroke="currentColor"
//       strokeWidth="1.2" />
//   </svg>
// );

// // ─── PREMIUM TRUST STRIP ICONS ───
// const OfferLetterIcon = () => (
//   <svg width="26" height="26" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
//     <rect x="4" y="2" width="16" height="20" rx="2" stroke="#EE8856" strokeWidth="1.6"/>
//     <path d="M8 7h8M8 11h8M8 15h5" stroke="#EE8856" strokeWidth="1.6" strokeLinecap="round"/>
//     <path d="M15 15l2 2 3-3" stroke="#EE8856" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
//   </svg>
// );

// const CertificateIcon = () => (
//   <svg width="26" height="26" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
//     <rect x="2" y="4" width="20" height="14" rx="2" stroke="#9747FF" strokeWidth="1.6"/>
//     <circle cx="12" cy="11" r="3" stroke="#9747FF" strokeWidth="1.6"/>
//     <path d="M9 20l1.5-3h3L15 20" stroke="#9747FF" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
//     <path d="M2 8h20" stroke="#9747FF" strokeWidth="1" strokeOpacity="0.4"/>
//     <rect x="17" y="7" width="3" height="2" rx="0.5" fill="#9747FF" fillOpacity="0.5"/>
//   </svg>
// );

// const ProjectsIcon = () => (
//   <svg width="26" height="26" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
//     <rect x="3" y="3" width="8" height="8" rx="1.5" stroke="#CA6E7C" strokeWidth="1.6"/>
//     <rect x="13" y="3" width="8" height="8" rx="1.5" stroke="#CA6E7C" strokeWidth="1.6"/>
//     <rect x="3" y="13" width="8" height="8" rx="1.5" stroke="#CA6E7C" strokeWidth="1.6"/>
//     <path d="M13 17h8M17 13v8" stroke="#CA6E7C" strokeWidth="1.6" strokeLinecap="round"/>
//   </svg>
// );

// const MentorIcon = () => (
//   <svg width="26" height="26" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
//     <circle cx="9" cy="7" r="3" stroke="#EE8856" strokeWidth="1.6"/>
//     <path d="M3 19c0-3.314 2.686-6 6-6s6 2.686 6 6" stroke="#EE8856" strokeWidth="1.6" strokeLinecap="round"/>
//     <path d="M16 11c1.657 0 3 1.343 3 3s-1.343 3-3 3" stroke="#EE8856" strokeWidth="1.6" strokeLinecap="round"/>
//     <path d="M19.5 19c.828-1.04 1.5-2.418 1.5-4" stroke="#EE8856" strokeWidth="1.6" strokeLinecap="round"/>
//   </svg>
// );

// const PortfolioIcon = () => (
//   <svg width="26" height="26" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
//     <rect x="2" y="6" width="20" height="15" rx="2" stroke="#9747FF" strokeWidth="1.6"/>
//     <path d="M8 6V4a2 2 0 012-2h4a2 2 0 012 2v2" stroke="#9747FF" strokeWidth="1.6" strokeLinecap="round"/>
//     <path d="M12 12v4M10 14h4" stroke="#9747FF" strokeWidth="1.6" strokeLinecap="round"/>
//     <path d="M2 11h20" stroke="#9747FF" strokeWidth="1" strokeOpacity="0.35"/>
//   </svg>
// );

// // ─── PREMIUM PROGRAM CARD ICONS (replaces emojis) ───
// const JavaIcon = () => (
//   <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
//     <path d="M18 8h1a2 2 0 0 1 0 4h-1M4 8h14v8a3 3 0 0 1-3 3H7a3 3 0 0 1-3-3V8z"/>
//     <path d="M8 2v2M12 2v2M16 2v2"/>
//   </svg>
// );

// const MernIcon = () => (
//   <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
//     <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/>
//   </svg>
// );

// const WebIcon = () => (
//   <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
//     <circle cx="12" cy="12" r="9"/>
//     <path d="M12 3c-3 4-3 14 0 18M12 3c3 4 3 14 0 18M3 12h18" strokeWidth="1.2"/>
//   </svg>
// );

// const FrontendIcon = () => (
//   <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
//     <rect x="3" y="3" width="18" height="12" rx="2"/>
//     <path d="M8 17v3M16 17v3M7 20h10"/>
//   </svg>
// );

// const PythonIcon = () => (
//   <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
//     <path d="M6 9a3 3 0 0 1 3-3h6a3 3 0 0 1 3 3v0a3 3 0 0 1-3 3H9a3 3 0 0 0-3 3v0a3 3 0 0 0 3 3h6a3 3 0 0 0 3-3"/>
//     <path d="M12 6V3M12 21v-3"/>
//   </svg>
// );

// const MobileIcon = () => (
//   <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
//     <rect x="6" y="2" width="12" height="20" rx="3"/>
//     <path d="M10 18h4" strokeWidth="1.5"/>
//   </svg>
// );

// const AIIcon = () => (
//   <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
//     <path d="M12 2a5 5 0 0 0-5 5v2a2 2 0 0 0-2 2v2a2 2 0 0 0 2 2v2a5 5 0 0 0 10 0v-2a2 2 0 0 0 2-2v-2a2 2 0 0 0-2-2V7a5 5 0 0 0-5-5z"/>
//     <path d="M9 12h6M12 9v6" strokeWidth="1.5"/>
//   </svg>
// );

// const DataScienceIcon = () => (
//   <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
//     <ellipse cx="12" cy="6" rx="9" ry="3"/>
//     <path d="M3 6v6c0 1.657 4.03 3 9 3s9-1.343 9-3V6"/>
//     <path d="M3 12v6c0 1.657 4.03 3 9 3s9-1.343 9-3v-6"/>
//   </svg>
// );

// const UIUXIcon = () => (
//   <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
//     <path d="M12 2l-8 8 8 8 8-8-8-8z"/>
//     <path d="M12 18v4M8 22h8"/>
//   </svg>
// );

// const DataAnalyticsIcon = () => (
//   <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
//     <path d="M3 3v18h18"/>
//     <path d="M7 14l4-4 4 4 5-5"/>
//     <circle cx="20" cy="9" r="2"/>
//   </svg>
// );

// const CyberSecurityIcon = () => (
//   <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
//     <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
//     <circle cx="12" cy="11" r="2" strokeWidth="1.5"/>
//     <path d="M12 9V7" strokeWidth="1.5"/>
//   </svg>
// );

// const DigitalMarketingIcon = () => (
//   <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
//     <path d="M3 9v6l4-1.5L17 17V7L7 10.5 3 9z"/>
//     <path d="M19 8a3 3 0 0 1 0 6"/>
//   </svg>
// );

// // Map program ID → premium icon component
// const programIconMap = {
//   1: <JavaIcon />,
//   2: <MernIcon />,
//   3: <WebIcon />,
//   4: <FrontendIcon />,
//   5: <PythonIcon />,
//   6: <MobileIcon />,
//   7: <AIIcon />,
//   8: <DataScienceIcon />,
//   9: <UIUXIcon />,
//   10: <DataAnalyticsIcon />,
//   11: <CyberSecurityIcon />,
//   12: <DigitalMarketingIcon />,
// };

// // ─────────────────────────────────────────────
// // FLOATING PARTICLES BACKGROUND (Constellation)
// // ─────────────────────────────────────────────
// function FloatingParticles() {
//   const canvasRef = useRef(null);
//   useEffect(() => {
//     const canvas = canvasRef.current;
//     if (!canvas) return;
//     const ctx = canvas.getContext("2d");
//     let w, h, particles = [], animId;

//     const resize = () => {
//       w = canvas.width = canvas.offsetWidth;
//       h = canvas.height = canvas.offsetHeight;
//     };
//     resize();
//     window.addEventListener("resize", resize);

//     const count = 70;
//     const connectDist = 110;
//     const colors = ["#9747FF", "#EE8856", "#CA6E7C", "#ffffff"];

//     for (let i = 0; i < count; i++) {
//       particles.push({
//         x: Math.random() * w,
//         y: Math.random() * h,
//         vx: (Math.random() - 0.5) * 0.35,
//         vy: (Math.random() - 0.5) * 0.35,
//         r: Math.random() * 1.8 + 0.6,
//         color: colors[Math.floor(Math.random() * colors.length)],
//         alpha: Math.random() * 0.45 + 0.15,
//       });
//     }

//     const animate = () => {
//       ctx.clearRect(0, 0, w, h);

//       for (let i = 0; i < particles.length; i++) {
//         for (let j = i + 1; j < particles.length; j++) {
//           const dx = particles[i].x - particles[j].x;
//           const dy = particles[i].y - particles[j].y;
//           const dist = Math.sqrt(dx * dx + dy * dy);
//           if (dist < connectDist) {
//             const opacity = (1 - dist / connectDist) * 0.1;
//             ctx.beginPath();
//             ctx.moveTo(particles[i].x, particles[i].y);
//             ctx.lineTo(particles[j].x, particles[j].y);
//             ctx.strokeStyle = `rgba(151,71,255,${opacity})`;
//             ctx.lineWidth = 0.7;
//             ctx.stroke();
//           }
//         }
//       }

//       particles.forEach((p) => {
//         p.x += p.vx;
//         p.y += p.vy;
//         if (p.x < 0 || p.x > w) p.vx *= -1;
//         if (p.y < 0 || p.y > h) p.vy *= -1;

//         ctx.beginPath();
//         ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
//         ctx.fillStyle = p.color;
//         ctx.globalAlpha = p.alpha;
//         ctx.fill();
//       });

//       ctx.globalAlpha = 1;
//       animId = requestAnimationFrame(animate);
//     };
//     animate();

//     return () => {
//       cancelAnimationFrame(animId);
//       window.removeEventListener("resize", resize);
//     };
//   }, []);
//   return <canvas ref={canvasRef} className="absolute inset-0 w-full h-full pointer-events-none z-[1]" />;
// }

// // ─────────────────────────────────────────────
// // PROGRAM CARD (COMPACT — INDUSTRY STANDARD)
// // ─────────────────────────────────────────────
// const ProgramCard = ({ program, index }) => {
//   const delay = `${(index % 3) * 0.12}s`;

//   return (
//     <div
//       className="reveal-up program-card group flex flex-col rounded-xl border border-white/[0.08] overflow-hidden"
//       style={{
//         transitionDelay: delay,
//         background: "linear-gradient(160deg, rgba(255,255,255,0.08) 0%, rgba(255,255,255,0.02) 100%)",
//         backdropFilter: "blur(24px)",
//         WebkitBackdropFilter: "blur(24px)",
//         borderTop: `2px solid ${program.accent}`,
//         boxShadow: `0 6px 24px rgba(0,0,0,0.3), 0 0 0 1px rgba(255,255,255,0.05), inset 0 1px 0 rgba(255,255,255,0.1)`,
//       }}
//     >
//       <div className="relative w-full h-[120px] sm:h-[140px] overflow-hidden shrink-0">
//         <img
//           src={program.image}
//           alt={program.title}
//           className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
//           loading="lazy"
//         />
//         <div
//           className="absolute inset-0"
//           style={{
//             background: `linear-gradient(to bottom, transparent 20%, rgba(2,14,43,0.92) 100%)`,
//           }}
//         />
//         <div
//           className="absolute bottom-0 left-0 right-0 h-[2px] opacity-0 group-hover:opacity-100 transition-opacity duration-500"
//           style={{
//             background: `linear-gradient(90deg, transparent, ${program.accent}, transparent)`,
//             boxShadow: `0 0 10px ${program.accent}`,
//           }}
//         />
//         {program.badge && (
//           <span
//             className="absolute top-2.5 right-2.5 font-nunito text-[9px] sm:text-[10px] font-bold px-2 py-0.5 rounded-full backdrop-blur-md"
//             style={{
//               background: `${program.accent}25`,
//               color: program.accent,
//               border: `1px solid ${program.accent}60`,
//               boxShadow: `0 2px 8px ${program.accent}40`,
//             }}
//           >
//             {program.badge}
//           </span>
//         )}
//       </div>

//       <div className="p-3 sm:p-4 flex-1 flex flex-col gap-2 sm:gap-2.5">
//         <div className="flex items-center gap-2">
//           <div
//             className="w-7 h-7 sm:w-9 sm:h-9 rounded-md sm:rounded-lg flex items-center justify-center text-sm sm:text-base shrink-0 transition-transform duration-300 group-hover:scale-110 group-hover:rotate-3"
//             style={{
//               background: `linear-gradient(135deg, ${program.accent} 0%, ${program.accent}55 100%)`,
//               boxShadow: `0 3px 12px ${program.accent}50`,
//             }}
//           >
//             {programIconMap[program.id] || <span className="text-white text-xs">●</span>}
//           </div>
//           <h3 className="font-museo font-normal text-white text-[13px] sm:text-[15px] leading-snug">
//             {program.title}
//           </h3>
//         </div>

//         <div className="flex flex-wrap gap-1.5 sm:gap-2">
//           <span
//             className="flex items-center gap-1 font-nunito text-[10px] sm:text-[11px] px-2 py-0.5 rounded-full"
//             style={{
//               background: `${program.accent}15`,
//               color: program.accent,
//               border: `1px solid ${program.accent}30`,
//             }}
//           >
//             <ClockIcon /> {program.duration}
//           </span>
//           <span className="flex items-center gap-1 font-nunito text-white/50 text-[10px] sm:text-[11px] px-2 py-0.5 rounded-full bg-white/[0.05] border border-white/[0.08]">
//             <GlobeIcon /> {program.mode}
//           </span>
//         </div>

//         <span
//           className="self-start font-nunito text-[9px] sm:text-[10px] font-semibold px-2 py-0.5 rounded-full"
//           style={{
//             background: "rgba(255,255,255,0.06)",
//             color: "rgba(255,255,255,0.6)",
//             border: "1px solid rgba(255,255,255,0.1)",
//           }}
//         >
//           {program.level}
//         </span>

//         <ul className="flex flex-col gap-1 sm:gap-1.5">
//           {program.highlights.slice(0, 3).map((h, i) => (
//             <li key={i} className="flex items-start gap-1.5 sm:gap-2">
//               <span className="mt-[2px] flex-shrink-0"><CheckIcon /></span>
//               <span className="font-nunito text-[11px] sm:text-[12px] text-white/65 leading-snug">{h}</span>
//             </li>
//           ))}
//         </ul>

//         <div
//           className="mt-auto pt-2 sm:pt-2.5 border-t"
//           style={{ borderColor: "rgba(255,255,255,0.06)" }}
//         >
//           <p className="font-nunito text-[10px] sm:text-[11px] text-white/40 leading-snug">
//             <span className="text-white/55 font-semibold">Best for: </span>
//             {program.bestFor}
//           </p>
//         </div>
//       </div>

//       <div className="px-3 sm:px-4 pb-3 sm:pb-4">
//         <a
//           href={GOOGLE_FORM_URL}
//           target="_blank"
//           rel="noopener noreferrer"
//           className="apply-btn w-full flex items-center justify-center gap-1.5 font-nunito font-bold text-[11px] sm:text-[13px] py-2 sm:py-2.5 rounded-lg transition-all duration-300 active:scale-[0.97]"
//           style={{
//             background: `linear-gradient(135deg, ${program.accent} 0%, ${program.accent}dd 100%)`,
//             color: "#fff",
//             boxShadow: `0 3px 14px ${program.accent}40`,
//           }}
//         >
//           Apply Now <ArrowIcon />
//         </a>
//       </div>
//     </div>
//   );
// };

// // ─────────────────────────────────────────────
// // MAIN SECTION
// // ─────────────────────────────────────────────
// export default function InternshipsSection() {
//   const [activeCategory, setActiveCategory] = useState("All");
//   const [showAll, setShowAll] = useState(false);
//   const gridRef = useRef(null);

//   const filtered = activeCategory === "All"
//     ? programs
//     : programs.filter((p) => p.category === activeCategory);

//   const displayed = showAll ? filtered : filtered.slice(0, 6);
//   const hasMore = filtered.length > 6;

//   const handleCategory = (cat) => {
//     setActiveCategory(cat);
//     setShowAll(false);
//   };

//   const handleToggleView = () => {
//     if (showAll) {
//       setShowAll(false);
//       setTimeout(() => {
//         gridRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
//       }, 50);
//     } else {
//       setShowAll(true);
//     }
//   };

//   useEffect(() => {
//     const obs = new IntersectionObserver(
//       (entries) => entries.forEach((e) => {
//         if (e.isIntersecting) {
//           e.target.classList.add("revealed");
//           obs.unobserve(e.target);
//         }
//       }),
//       { threshold: 0.08 }
//     );
//     document.querySelectorAll(".reveal-up").forEach((el) => obs.observe(el));
//     return () => obs.disconnect();
//   }, [displayed.length, activeCategory, showAll]);

//   return (
//     <section
//       className="relative w-full overflow-hidden"
//       style={{ background: "linear-gradient(180deg, #020E2B 0%, #1C2589 100%)" }}
//     >
//       <style>{`
//         .reveal-up {
//           opacity: 0;
//           transform: translateY(30px) scale(0.97);
//           transition: opacity 0.7s cubic-bezier(.16,1,.3,1), transform 0.7s cubic-bezier(.16,1,.3,1);
//         }
//         .reveal-up.revealed {
//           opacity: 1;
//           transform: translateY(0) scale(1);
//         }

//         .program-card {
//           transition: all 0.5s cubic-bezier(.16,1,.3,1);
//         }
//         .program-card:hover {
//           transform: translateY(-8px);
//           box-shadow: 0 24px 48px rgba(0,0,0,0.4), 0 0 30px rgba(255,255,255,0.03) !important;
//           border-color: rgba(255,255,255,0.15) !important;
//         }

//         .apply-btn {
//           position: relative;
//           overflow: hidden;
//         }
//         .apply-btn::after {
//           content: '';
//           position: absolute;
//           top: 0; left: -100%;
//           width: 100%; height: 100%;
//           background: linear-gradient(90deg, transparent, rgba(255,255,255,0.2), transparent);
//           transition: left 0.6s;
//         }
//         .apply-btn:hover::after {
//           left: 100%;
//         }
//         .apply-btn:hover {
//           transform: translateY(-2px);
//           filter: brightness(1.15);
//         }

//         .cat-btn {
//           transition: all 0.3s cubic-bezier(.16,1,.3,1);
//           position: relative;
//           overflow: hidden;
//           white-space: nowrap;
//         }
//         .cat-btn::after {
//           content: ''; position: absolute; top: 0; left: -100%; width: 100%; height: 100%;
//           background: linear-gradient(90deg, transparent, rgba(255,255,255,0.08), transparent);
//           transition: left 0.5s;
//         }
//         .cat-btn:hover::after { left: 100%; }

//         .trust-item {
//           transition: all 0.3s cubic-bezier(.16,1,.3,1);
//         }
//         .trust-item:hover {
//           transform: translateY(-4px) scale(1.05);
//         }

//         .cert-frame {
//           transition: all 0.5s cubic-bezier(.16,1,.3,1);
//           transform-style: preserve-3d;
//         }
//         .cert-frame:hover {
//           transform: translateY(-6px) scale(1.01);
//           box-shadow: 0 40px 80px rgba(0,0,0,0.5), 0 0 60px rgba(151,71,255,0.15), 0 0 0 1px rgba(255,255,255,0.12) !important;
//         }
//         .cert-shine {
//           position: absolute;
//           top: 0; left: -100%;
//           width: 50%; height: 100%;
//           background: linear-gradient(90deg, transparent, rgba(255,255,255,0.08), transparent);
//           transform: skewX(-20deg);
//           transition: left 0.8s;
//           pointer-events: none;
//         }
//         .cert-frame:hover .cert-shine {
//           left: 150%;
//         }

//         @keyframes float {
//           0%, 100% { transform: translateY(0px); }
//           50% { transform: translateY(-14px); }
//         }
//       `}</style>

//       {/* ═══════════════════════════════════════════
//           HERO
//       ═══════════════════════════════════════════ */}
//       <div className="relative w-full min-h-[460px] sm:min-h-[580px] overflow-hidden flex items-center">
//         <FloatingParticles />

//         <div className="absolute pointer-events-none animate-[float_6s_ease-in-out_infinite]" aria-hidden="true"
//           style={{ width:"705px", height:"817px", right:"-200px", top:"-300px",
//             background:"linear-gradient(265deg, #8F3439 0%, #04142B 100%)", filter:"blur(100px)" }} />
//         <div className="absolute pointer-events-none animate-[float_8s_ease-in-out_infinite_reverse]" aria-hidden="true"
//           style={{ width:"650px", height:"650px", left:"-220px", bottom:"-280px",
//             background:"linear-gradient(270deg, #9747FF 0%, #CA6E7C 100%)",
//             opacity:0.7, filter:"blur(140px)" }} />

//         <div className="relative z-10 w-full max-w-[860px] mx-auto px-5 sm:px-6 pt-16 sm:pt-24 pb-12 sm:pb-16 text-center">
//           <span className="reveal-up inline-block font-nunito font-bold text-[12px] sm:text-[16px] tracking-[0.15em] uppercase text-[#EE8856] mb-4 sm:mb-6">
//             Career Tracks
//           </span>
//           <h1 className="reveal-up font-museo font-normal text-white text-[26px] sm:text-[56px] lg:text-[60px] leading-[1.15] sm:leading-tight mb-4 sm:mb-6 font-[MuseoModerno]">
//             Real Work. Real Skills.
//             <br className="hidden sm:block" />
//             <span className="text-[#EE8856] block sm:inline mt-1 sm:mt-0" style={{ textShadow:"0 0 40px rgba(238,136,86,0.3)" }}>
//               A Portfolio That Proves It.
//             </span>
//           </h1>
//           <p className="reveal-up font-nunito text-white/75 text-[14px] sm:text-[18px] leading-relaxed max-w-[640px] mx-auto mb-8 sm:mb-10 px-1 sm:px-0">
//             Choose a track, complete structured project milestones, and walk away with
//             verifiable credentials and real work on your GitHub.
//           </p>
//           <div className="reveal-up flex flex-col sm:flex-row flex-wrap justify-center gap-3 sm:gap-4">
//             <a href={GOOGLE_FORM_URL} target="_blank" rel="noopener noreferrer"
//               className="font-nunito font-bold text-[#030E41] text-[14px] sm:text-[15px] px-6 sm:px-8 py-3.5 sm:py-4 rounded-full bg-white hover:bg-white/90 transition-all hover:scale-105 hover:shadow-[0_0_30px_rgba(255,255,255,0.3)] text-center">
//               Apply Now →
//             </a>
//             <button
//               onClick={() => gridRef.current?.scrollIntoView({ behavior:"smooth" })}
//               className="font-nunito font-semibold text-white text-[14px] sm:text-[15px] px-6 sm:px-8 py-3.5 sm:py-4 rounded-full border border-white/25 hover:bg-white/10 transition-all text-center">
//               Browse Programs
//             </button>
//           </div>
//         </div>

//         <div className="absolute bottom-0 left-0 right-0 h-16 sm:h-24 pointer-events-none z-[2]"
//           style={{ background:"linear-gradient(to bottom, transparent, #020E2B)" }} />
//       </div>

//       {/* ═══════════════════════════════════════════
//           TRUST STRIP — PREMIUM SVG ICONS
//       ═══════════════════════════════════════════ */}
//       <div className="relative z-10 w-full border-y py-6 sm:py-10"
//         style={{ background:"rgba(14,35,91,0.6)", borderColor:"rgba(171,171,171,0.15)" }}>
//         <div className="max-w-[1100px] mx-auto px-4 sm:px-6 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 sm:gap-6 text-center">
//           {[
//             {
//               icon: <OfferLetterIcon />,
//               label: "Offer Letter",
//               sub: "Within 24 hours",
//             },
//             {
//               icon: <CertificateIcon />,
//               label: "QR Certificate",
//               sub: "Verifiable online",
//             },
//             {
//               icon: <ProjectsIcon />,
//               label: "Real Projects",
//               sub: "Industry-mapped",
//             },
//             {
//               icon: <MentorIcon />,
//               label: "Mentor Support",
//               sub: "WhatsApp + Email",
//             },
//             {
//               icon: <PortfolioIcon />,
//               label: "Portfolio Build",
//               sub: "GitHub-ready output",
//             },
//           ].map((item, i) => (
//             <div key={i} className="trust-item flex flex-col items-center gap-2 sm:gap-3 p-2 rounded-xl hover:bg-white/[0.03]">
//               <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-xl flex items-center justify-center"
//                 style={{
//                   background: "rgba(255,255,255,0.06)",
//                   border: "1px solid rgba(255,255,255,0.1)",
//                 }}>
//                 {item.icon}
//               </div>
//               <p className="font-nunito font-bold text-white text-[11.5px] sm:text-[13px]">{item.label}</p>
//               <p className="font-nunito text-white/50 text-[10px] sm:text-[11.5px]">{item.sub}</p>
//             </div>
//           ))}
//         </div>
//       </div>

//       {/* ═══════════════════════════════════════════
//           PROGRAMS GRID
//       ═══════════════════════════════════════════ */}
//       <div id="programs-grid" ref={gridRef} className="relative w-full py-14 sm:py-20">
//         <div className="relative z-10 max-w-[1200px] mx-auto px-6 sm:px-8">
//           <div className="text-center mb-8 sm:mb-10">
//             <span className="reveal-up inline-block font-nunito font-bold text-[12px] sm:text-[16px] tracking-[0.15em] uppercase text-[#EE8856] mb-3 sm:mb-4">
//               Internship Programs
//             </span>
//             <h2 className="reveal-up font-museo font-normal text-white text-[24px] sm:text-[44px] leading-tight mb-2 sm:mb-3 font-[MuseoModerno]">
//               Pick Your Track. Start Building.
//             </h2>
//             <p className="reveal-up font-nunito text-white/60 text-[13px] sm:text-[15px] max-w-[500px] mx-auto px-2 sm:px-0">
//               Programs range from <span className="text-[#EE8856] font-semibold">1 to 6 Months</span>. Fully remote.
//             </p>
//           </div>

//           <div className="reveal-up flex flex-wrap justify-center gap-2 sm:gap-3 mb-8 sm:mb-12">
//             {categories.map((cat) => (
//               <button
//                 key={cat}
//                 onClick={() => handleCategory(cat)}
//                 className="cat-btn font-nunito font-semibold text-[12px] sm:text-[13px] px-4 sm:px-5 py-2 sm:py-2.5 rounded-full border transition-all"
//                 style={activeCategory === cat ? {
//                   background: "linear-gradient(135deg, #EE8856 0%, #B9291D 100%)",
//                   color: "#fff",
//                   border: "1px solid #EE8856",
//                   boxShadow: "0 4px 20px rgba(238,136,86,0.4)",
//                 } : {
//                   background: "rgba(255,255,255,0.05)",
//                   color: "rgba(255,255,255,0.65)",
//                   border: "1px solid rgba(255,255,255,0.15)",
//                 }}
//               >
//                 {cat}
//               </button>
//             ))}
//           </div>

//           {/* INCREASED GAP: gap-6 sm:gap-8 */}
//           <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
//             {displayed.map((program, i) => (
//               <ProgramCard key={program.id} program={program} index={i} />
//             ))}
//           </div>

//           {hasMore && (
//             <div className="text-center mt-10 sm:mt-14">
//               <button
//                 onClick={handleToggleView}
//                 className="group relative font-nunito font-bold text-[14px] sm:text-[15px] px-8 sm:px-10 py-3.5 sm:py-4 rounded-full border border-white/25 text-white hover:bg-white/10 transition-all duration-300 hover:scale-105 active:scale-95 overflow-hidden"
//                 style={{ backdropFilter:"blur(10px)" }}
//               >
//                 <span className="relative z-10 flex items-center justify-center gap-2">
//                   {showAll ? (
//                     <>
//                       <svg width="16" height="16" viewBox="0 0 24 24" fill="none" className="transition-transform group-hover:-translate-y-0.5">
//                         <path d="M19 12H5M12 19l-7-7 7-7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
//                       </svg>
//                       Show Less
//                     </>
//                   ) : (
//                     <>
//                       View All {filtered.length} Internships
//                       <svg width="16" height="16" viewBox="0 0 24 24" fill="none" className="transition-transform group-hover:translate-x-0.5">
//                         <path d="M5 12h14M12 5l7 7-7 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
//                       </svg>
//                     </>
//                   )}
//                 </span>
//               </button>
//               {!showAll && (
//                 <p className="font-nunito text-white/30 text-[11px] sm:text-[12px] mt-3">
//                   Showing {Math.min(6, filtered.length)} of {filtered.length} programs
//                 </p>
//               )}
//             </div>
//           )}
//         </div>
//       </div>

//       {/* ═══════════════════════════════════════════
//           ELIGIBILITY & REQUIREMENTS
//       ═══════════════════════════════════════════ */}
//       <div className="relative z-10 w-full py-10 sm:py-16 overflow-hidden"
//         style={{ background:"rgba(14,35,91,0.5)", borderTop:"1px solid rgba(255,255,255,0.07)", borderBottom:"1px solid rgba(255,255,255,0.07)" }}>
//         <div className="max-w-[1100px] mx-auto px-4 sm:px-6">
//           <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
//             <div>
//               <h3 className="font-museo font-normal text-white text-[18px] sm:text-[22px] mb-4 sm:mb-5">
//                 Who Can Apply
//               </h3>
//               <ul className="flex flex-col gap-2.5 sm:gap-3">
//                 {[
//                   "Any student from any stream or year",
//                   "Fresh graduates & post-graduates",
//                   "Working professionals upskilling",
//                   "No prior experience needed for beginner tracks",
//                   "Open to all colleges and universities",
//                 ].map((item, i) => (
//                   <li key={i} className="flex items-start gap-2 sm:gap-2.5">
//                     <span className="mt-0.5 flex-shrink-0"><CheckIcon /></span>
//                     <span className="font-nunito text-white/70 text-[12.5px] sm:text-[13.5px]">{item}</span>
//                   </li>
//                 ))}
//               </ul>
//             </div>
//             <div>
//               <h3 className="font-museo font-normal text-white text-[18px] sm:text-[22px] mb-4 sm:mb-5">
//                 What to Expect
//               </h3>
//               <ul className="flex flex-col gap-2.5 sm:gap-3">
//                 {[
//                   "Structured weekly project milestones",
//                   "Offer Letter within 24 hours of enrollment",
//                   "Mentor feedback on every project submission",
//                   "QR-verified certificate on completion",
//                   "No fixed timetables",
//                 ].map((item, i) => (
//                   <li key={i} className="flex items-start gap-2 sm:gap-2.5">
//                     <span className="mt-0.5 flex-shrink-0"><CheckIcon /></span>
//                     <span className="font-nunito text-white/70 text-[12.5px] sm:text-[13.5px]">{item}</span>
//                   </li>
//                 ))}
//               </ul>
//             </div>
//             <div>
//               <h3 className="font-museo font-normal text-white text-[18px] sm:text-[22px] mb-4 sm:mb-5">
//                 Time Commitment
//               </h3>
//               <ul className="flex flex-col gap-2.5 sm:gap-3">
//                 {[
//                   "10–15 hours per week recommended",
//                   "Work mornings, evenings, or weekends",
//                   "Durations from 1 Month to 6 Months",
//                   "Self-paced within milestone deadlines",
//                   "More hours = stronger portfolio output",
//                 ].map((item, i) => (
//                   <li key={i} className="flex items-start gap-2 sm:gap-2.5">
//                     <span className="mt-0.5 flex-shrink-0"><CheckIcon /></span>
//                     <span className="font-nunito text-white/70 text-[12.5px] sm:text-[13.5px]">{item}</span>
//                   </li>
//                 ))}
//               </ul>
//             </div>
//           </div>
//         </div>
//       </div>

//       {/* ═══════════════════════════════════════════
//           CERTIFICATE SHOWCASE — BIGGER SIZE
//       ═══════════════════════════════════════════ */}
//       <div className="relative w-full py-16 sm:py-24 overflow-hidden">
//         <FloatingParticles />
//         <div className="absolute inset-0 pointer-events-none"
//           style={{ background:"radial-gradient(ellipse at center, rgba(151,71,255,0.08) 0%, transparent 65%)" }} />

//         <div className="relative z-10 max-w-[1200px] mx-auto px-4 sm:px-6">
//           <div className="text-center mb-10 sm:mb-14">
//             <span className="reveal-up inline-block font-nunito font-bold text-[12px] sm:text-[16px] tracking-[0.15em] uppercase text-[#EE8856] mb-3 sm:mb-4">
//               Verified Credential
//             </span>
//             <h2 className="reveal-up font-museo font-normal text-white text-[26px] sm:text-[44px] leading-tight mb-3 sm:mb-4 font-[MuseoModerno]">
//               What You'll Walk Away With
//             </h2>
//           </div>

//           <div className="reveal-up flex justify-center">
//             <div
//               className="cert-frame relative w-full max-w-[720px] sm:max-w-[900px] rounded-xl sm:rounded-2xl overflow-hidden border border-white/[0.12] bg-white/[0.03]"
//               style={{
//                 boxShadow: "0 24px 60px rgba(0,0,0,0.5), 0 0 40px rgba(151,71,255,0.1), inset 0 1px 0 rgba(255,255,255,0.1)",
//               }}
//             >
//               <img
//                 src="/internship/certificate.jpg"
//                 alt="Braghu Certificate of Completion"
//                 className="w-full h-auto block"
//               />
//               <div className="cert-shine" />
//               <div className="absolute bottom-0 left-0 right-0 h-12 sm:h-16 pointer-events-none"
//                 style={{ background: "linear-gradient(to top, rgba(2,14,43,0.6), transparent)" }} />
//             </div>
//           </div>
//         </div>
//       </div>

//       {/* ═══════════════════════════════════════════
//           CLOSING CTA
//       ═══════════════════════════════════════════ */}
//       <div className="relative w-full min-h-[360px] sm:min-h-[420px] overflow-hidden flex items-center">
//         <FloatingParticles />
//         <div className="absolute inset-0 pointer-events-none z-[2]"
//           style={{ background:"radial-gradient(ellipse at center, rgba(151,71,255,0.12) 0%, transparent 65%)" }} />

//         <div className="relative z-10 w-full max-w-[860px] mx-auto px-5 sm:px-6 py-12 sm:py-16 text-center">
//           <span className="reveal-up block w-10 h-[2px] bg-[#EE8856] mx-auto mb-5 sm:mb-6" />
//           <span className="reveal-up font-nunito font-bold text-[12px] sm:text-[16px] tracking-[0.15em] uppercase text-[#EE8856] block mb-4 sm:mb-5">
//             Ready to Start?
//           </span>
//           <h2 className="reveal-up font-museo font-normal text-white text-[24px] sm:text-[48px] leading-tight mb-4 sm:mb-5 font-[MuseoModerno]">
//             Stop Watching Tutorials.
//             <br className="hidden sm:block" />
//             <span className="text-[#EE8856] block sm:inline mt-1 sm:mt-0" style={{ textShadow:"0 0 40px rgba(238,136,86,0.3)" }}>
//               Start Shipping Real Work.
//             </span>
//           </h2>
//           <p className="reveal-up font-nunito text-white/70 text-[14px] sm:text-[18px] leading-relaxed max-w-[540px] mx-auto mb-6 sm:mb-8 px-1 sm:px-0">
//             Pick your track, fill the form, and your Offer Letter arrives within
//             24 hours. No interview. No test. Just commitment to do the work.
//           </p>
//           <div className="reveal-up flex flex-wrap justify-center gap-3 sm:gap-4">
//             <a
//               href={GOOGLE_FORM_URL}
//               target="_blank"
//               rel="noopener noreferrer"
//               className="font-nunito font-bold text-[#030E41] text-[14px] sm:text-[16px] px-8 sm:px-10 py-3.5 sm:py-4 rounded-full bg-white hover:bg-white/90 transition-all hover:scale-105 hover:shadow-[0_0_30px_rgba(255,255,255,0.25)] active:scale-95"
//             >
//               Apply for Internship →
//             </a>
//           </div>
//           <span className="reveal-up block w-10 h-[2px] bg-[#EE8856] mx-auto mt-6 sm:mt-8" />
//         </div>
//       </div>
//     </section>
//   );
// }



import { useState, useRef, useEffect } from "react";
import { programs, categories, GOOGLE_FORM_URL } from "../data/programs";

// ─────────────────────────────────────────────
// ICONS
// ─────────────────────────────────────────────
const CheckIcon = () => (
  <svg width="12" height="12" viewBox="0 0 24 24" fill="none">
    <path d="M5 13l4 4L19 7" stroke="#EE8856" strokeWidth="2.5"
      strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);
const ArrowIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
    <path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" strokeWidth="2"
      strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);
const ClockIcon = () => (
  <svg width="11" height="11" viewBox="0 0 24 24" fill="none">
    <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.8" />
    <path d="M12 7v5l3 3" stroke="currentColor" strokeWidth="1.8"
      strokeLinecap="round" />
  </svg>
);
const GlobeIcon = () => (
  <svg width="11" height="11" viewBox="0 0 24 24" fill="none">
    <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.8" />
    <path d="M12 3c-3 4-3 14 0 18M12 3c3 4 3 14 0 18M3 12h18" stroke="currentColor"
      strokeWidth="1.2" />
  </svg>
);

// ─── PREMIUM TRUST STRIP ICONS ───
const OfferLetterIcon = () => (
  <svg width="26" height="26" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect x="4" y="2" width="16" height="20" rx="2" stroke="#EE8856" strokeWidth="1.6"/>
    <path d="M8 7h8M8 11h8M8 15h5" stroke="#EE8856" strokeWidth="1.6" strokeLinecap="round"/>
    <path d="M15 15l2 2 3-3" stroke="#EE8856" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

const CertificateIcon = () => (
  <svg width="26" height="26" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect x="2" y="4" width="20" height="14" rx="2" stroke="#9747FF" strokeWidth="1.6"/>
    <circle cx="12" cy="11" r="3" stroke="#9747FF" strokeWidth="1.6"/>
    <path d="M9 20l1.5-3h3L15 20" stroke="#9747FF" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M2 8h20" stroke="#9747FF" strokeWidth="1" strokeOpacity="0.4"/>
    <rect x="17" y="7" width="3" height="2" rx="0.5" fill="#9747FF" fillOpacity="0.5"/>
  </svg>
);

const ProjectsIcon = () => (
  <svg width="26" height="26" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect x="3" y="3" width="8" height="8" rx="1.5" stroke="#CA6E7C" strokeWidth="1.6"/>
    <rect x="13" y="3" width="8" height="8" rx="1.5" stroke="#CA6E7C" strokeWidth="1.6"/>
    <rect x="3" y="13" width="8" height="8" rx="1.5" stroke="#CA6E7C" strokeWidth="1.6"/>
    <path d="M13 17h8M17 13v8" stroke="#CA6E7C" strokeWidth="1.6" strokeLinecap="round"/>
  </svg>
);

const MentorIcon = () => (
  <svg width="26" height="26" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <circle cx="9" cy="7" r="3" stroke="#EE8856" strokeWidth="1.6"/>
    <path d="M3 19c0-3.314 2.686-6 6-6s6 2.686 6 6" stroke="#EE8856" strokeWidth="1.6" strokeLinecap="round"/>
    <path d="M16 11c1.657 0 3 1.343 3 3s-1.343 3-3 3" stroke="#EE8856" strokeWidth="1.6" strokeLinecap="round"/>
    <path d="M19.5 19c.828-1.04 1.5-2.418 1.5-4" stroke="#EE8856" strokeWidth="1.6" strokeLinecap="round"/>
  </svg>
);

const PortfolioIcon = () => (
  <svg width="26" height="26" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect x="2" y="6" width="20" height="15" rx="2" stroke="#9747FF" strokeWidth="1.6"/>
    <path d="M8 6V4a2 2 0 012-2h4a2 2 0 012 2v2" stroke="#9747FF" strokeWidth="1.6" strokeLinecap="round"/>
    <path d="M12 12v4M10 14h4" stroke="#9747FF" strokeWidth="1.6" strokeLinecap="round"/>
    <path d="M2 11h20" stroke="#9747FF" strokeWidth="1" strokeOpacity="0.35"/>
  </svg>
);

// ─── PREMIUM PROGRAM CARD ICONS (replaces emojis) ───
const JavaIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <path d="M18 8h1a2 2 0 0 1 0 4h-1M4 8h14v8a3 3 0 0 1-3 3H7a3 3 0 0 1-3-3V8z"/>
    <path d="M8 2v2M12 2v2M16 2v2"/>
  </svg>
);

const MernIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/>
  </svg>
);

const WebIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="9"/>
    <path d="M12 3c-3 4-3 14 0 18M12 3c3 4 3 14 0 18M3 12h18" strokeWidth="1.2"/>
  </svg>
);

const FrontendIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <rect x="3" y="3" width="18" height="12" rx="2"/>
    <path d="M8 17v3M16 17v3M7 20h10"/>
  </svg>
);

const PythonIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <path d="M6 9a3 3 0 0 1 3-3h6a3 3 0 0 1 3 3v0a3 3 0 0 1-3 3H9a3 3 0 0 0-3 3v0a3 3 0 0 0 3 3h6a3 3 0 0 0 3-3"/>
    <path d="M12 6V3M12 21v-3"/>
  </svg>
);

const MobileIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <rect x="6" y="2" width="12" height="20" rx="3"/>
    <path d="M10 18h4" strokeWidth="1.5"/>
  </svg>
);

const AIIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 2a5 5 0 0 0-5 5v2a2 2 0 0 0-2 2v2a2 2 0 0 0 2 2v2a5 5 0 0 0 10 0v-2a2 2 0 0 0 2-2v-2a2 2 0 0 0-2-2V7a5 5 0 0 0-5-5z"/>
    <path d="M9 12h6M12 9v6" strokeWidth="1.5"/>
  </svg>
);

const DataScienceIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <ellipse cx="12" cy="6" rx="9" ry="3"/>
    <path d="M3 6v6c0 1.657 4.03 3 9 3s9-1.343 9-3V6"/>
    <path d="M3 12v6c0 1.657 4.03 3 9 3s9-1.343 9-3v-6"/>
  </svg>
);

const UIUXIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 2l-8 8 8 8 8-8-8-8z"/>
    <path d="M12 18v4M8 22h8"/>
  </svg>
);

const DataAnalyticsIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <path d="M3 3v18h18"/>
    <path d="M7 14l4-4 4 4 5-5"/>
    <circle cx="20" cy="9" r="2"/>
  </svg>
);

const CyberSecurityIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
    <circle cx="12" cy="11" r="2" strokeWidth="1.5"/>
    <path d="M12 9V7" strokeWidth="1.5"/>
  </svg>
);

const DigitalMarketingIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <path d="M3 9v6l4-1.5L17 17V7L7 10.5 3 9z"/>
    <path d="M19 8a3 3 0 0 1 0 6"/>
  </svg>
);

// Map program ID → premium icon component
const programIconMap = {
  1: <JavaIcon />,
  2: <MernIcon />,
  3: <WebIcon />,
  4: <FrontendIcon />,
  5: <PythonIcon />,
  6: <MobileIcon />,
  7: <AIIcon />,
  8: <DataScienceIcon />,
  9: <UIUXIcon />,
  10: <DataAnalyticsIcon />,
  11: <CyberSecurityIcon />,
  12: <DigitalMarketingIcon />,
};

// ─────────────────────────────────────────────
// FLOATING PARTICLES BACKGROUND (Constellation)
// ─────────────────────────────────────────────
function FloatingParticles() {
  const canvasRef = useRef(null);
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    let w, h, particles = [], animId;

    const resize = () => {
      w = canvas.width = canvas.offsetWidth;
      h = canvas.height = canvas.offsetHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    const count = 70;
    const connectDist = 110;
    const colors = ["#9747FF", "#EE8856", "#CA6E7C", "#ffffff"];

    for (let i = 0; i < count; i++) {
      particles.push({
        x: Math.random() * w,
        y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.35,
        vy: (Math.random() - 0.5) * 0.35,
        r: Math.random() * 1.8 + 0.6,
        color: colors[Math.floor(Math.random() * colors.length)],
        alpha: Math.random() * 0.45 + 0.15,
      });
    }

    const animate = () => {
      ctx.clearRect(0, 0, w, h);

      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < connectDist) {
            const opacity = (1 - dist / connectDist) * 0.1;
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.strokeStyle = `rgba(151,71,255,${opacity})`;
            ctx.lineWidth = 0.7;
            ctx.stroke();
          }
        }
      }

      particles.forEach((p) => {
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0 || p.x > w) p.vx *= -1;
        if (p.y < 0 || p.y > h) p.vy *= -1;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.globalAlpha = p.alpha;
        ctx.fill();
      });

      ctx.globalAlpha = 1;
      animId = requestAnimationFrame(animate);
    };
    animate();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("resize", resize);
    };
  }, []);
  return <canvas ref={canvasRef} className="absolute inset-0 w-full h-full pointer-events-none z-[1]" />;
}

// ─────────────────────────────────────────────
// PROGRAM CARD (COMPACT — INDUSTRY STANDARD)
// ─────────────────────────────────────────────
const ProgramCard = ({ program, index }) => {
  const delay = `${(index % 3) * 0.12}s`;

  return (
    <div
      className="reveal-up program-card group flex flex-col rounded-xl border border-white/[0.08] overflow-hidden"
      style={{
        transitionDelay: delay,
        background: "linear-gradient(160deg, rgba(255,255,255,0.08) 0%, rgba(255,255,255,0.02) 100%)",
        backdropFilter: "blur(24px)",
        WebkitBackdropFilter: "blur(24px)",
        borderTop: `2px solid ${program.accent}`,
        boxShadow: `0 6px 24px rgba(0,0,0,0.3), 0 0 0 1px rgba(255,255,255,0.05), inset 0 1px 0 rgba(255,255,255,0.1)`,
      }}
    >
      <div className="relative w-full h-[120px] sm:h-[140px] overflow-hidden shrink-0">
        <img
          src={program.image}
          alt={program.title}
          className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
          loading="lazy"
        />
        <div
          className="absolute inset-0"
          style={{
            background: `linear-gradient(to bottom, transparent 20%, rgba(2,14,43,0.92) 100%)`,
          }}
        />
        <div
          className="absolute bottom-0 left-0 right-0 h-[2px] opacity-0 group-hover:opacity-100 transition-opacity duration-500"
          style={{
            background: `linear-gradient(90deg, transparent, ${program.accent}, transparent)`,
            boxShadow: `0 0 10px ${program.accent}`,
          }}
        />
        {program.badge && (
          <span
            className="absolute top-2.5 right-2.5 font-nunito text-[9px] sm:text-[10px] font-bold px-2 py-0.5 rounded-full backdrop-blur-md"
            style={{
              background: `${program.accent}25`,
              color: program.accent,
              border: `1px solid ${program.accent}60`,
              boxShadow: `0 2px 8px ${program.accent}40`,
            }}
          >
            {program.badge}
          </span>
        )}
      </div>

      <div className="p-3 sm:p-4 flex-1 flex flex-col gap-2 sm:gap-2.5">
        <div className="flex items-center gap-2">
          <div
            className="w-7 h-7 sm:w-9 sm:h-9 rounded-md sm:rounded-lg flex items-center justify-center text-sm sm:text-base shrink-0 transition-transform duration-300 group-hover:scale-110 group-hover:rotate-3"
            style={{
              background: `linear-gradient(135deg, ${program.accent} 0%, ${program.accent}55 100%)`,
              boxShadow: `0 3px 12px ${program.accent}50`,
            }}
          >
            {programIconMap[program.id] || <span className="text-white text-xs">●</span>}
          </div>
          <h3 className="font-museo font-normal text-white text-[13px] sm:text-[15px] leading-snug">
            {program.title}
          </h3>
        </div>

        <div className="flex flex-wrap gap-1.5 sm:gap-2">
          <span
            className="flex items-center gap-1 font-nunito text-[10px] sm:text-[11px] px-2 py-0.5 rounded-full"
            style={{
              background: `${program.accent}15`,
              color: program.accent,
              border: `1px solid ${program.accent}30`,
            }}
          >
            <ClockIcon /> {program.duration}
          </span>
          <span className="flex items-center gap-1 font-nunito text-white/50 text-[10px] sm:text-[11px] px-2 py-0.5 rounded-full bg-white/[0.05] border border-white/[0.08]">
            <GlobeIcon /> {program.mode}
          </span>
        </div>

        <span
          className="self-start font-nunito text-[9px] sm:text-[10px] font-semibold px-2 py-0.5 rounded-full"
          style={{
            background: "rgba(255,255,255,0.06)",
            color: "rgba(255,255,255,0.6)",
            border: "1px solid rgba(255,255,255,0.1)",
          }}
        >
          {program.level}
        </span>

        <ul className="flex flex-col gap-1 sm:gap-1.5">
          {program.highlights.slice(0, 3).map((h, i) => (
            <li key={i} className="flex items-start gap-1.5 sm:gap-2">
              <span className="mt-[2px] flex-shrink-0"><CheckIcon /></span>
              <span className="font-nunito text-[11px] sm:text-[12px] text-white/65 leading-snug">{h}</span>
            </li>
          ))}
        </ul>

        <div
          className="mt-auto pt-2 sm:pt-2.5 border-t"
          style={{ borderColor: "rgba(255,255,255,0.06)" }}
        >
          <p className="font-nunito text-[10px] sm:text-[11px] text-white/40 leading-snug">
            <span className="text-white/55 font-semibold">Best for: </span>
            {program.bestFor}
          </p>
        </div>
      </div>

      <div className="px-3 sm:px-4 pb-3 sm:pb-4">
        <a
          href={GOOGLE_FORM_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="apply-btn w-full flex items-center justify-center gap-1.5 font-nunito font-bold text-[11px] sm:text-[13px] py-2 sm:py-2.5 rounded-lg transition-all duration-300 active:scale-[0.97]"
          style={{
            background: `linear-gradient(135deg, ${program.accent} 0%, ${program.accent}dd 100%)`,
            color: "#fff",
            boxShadow: `0 3px 14px ${program.accent}40`,
          }}
        >
          Apply Now <ArrowIcon />
        </a>
      </div>
    </div>
  );
};

// ─────────────────────────────────────────────
// MAIN SECTION
// ─────────────────────────────────────────────
export default function InternshipsSection() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [showAll, setShowAll] = useState(false);
  const gridRef = useRef(null);

  const filtered = activeCategory === "All"
    ? programs
    : programs.filter((p) => p.category === activeCategory);

  const displayed = showAll ? filtered : filtered.slice(0, 6);
  const hasMore = filtered.length > 6;

  const handleCategory = (cat) => {
    setActiveCategory(cat);
    setShowAll(false);
  };

  const handleToggleView = () => {
    if (showAll) {
      setShowAll(false);
      setTimeout(() => {
        gridRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
      }, 50);
    } else {
      setShowAll(true);
    }
  };

  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add("revealed");
          obs.unobserve(e.target);
        }
      }),
      { threshold: 0.08 }
    );
    document.querySelectorAll(".reveal-up").forEach((el) => obs.observe(el));
    return () => obs.disconnect();
  }, [displayed.length, activeCategory, showAll]);

  return (
    <section
      className="relative w-full overflow-hidden"
      style={{ background: "linear-gradient(180deg, #020E2B 0%, #1C2589 100%)" }}
    >
      <style>{`
        .reveal-up {
          opacity: 0;
          transform: translateY(30px) scale(0.97);
          transition: opacity 0.7s cubic-bezier(.16,1,.3,1), transform 0.7s cubic-bezier(.16,1,.3,1);
        }
        .reveal-up.revealed {
          opacity: 1;
          transform: translateY(0) scale(1);
        }

        .program-card {
          transition: all 0.5s cubic-bezier(.16,1,.3,1);
        }
        .program-card:hover {
          transform: translateY(-8px);
          box-shadow: 0 24px 48px rgba(0,0,0,0.4), 0 0 30px rgba(255,255,255,0.03) !important;
          border-color: rgba(255,255,255,0.15) !important;
        }

        .apply-btn {
          position: relative;
          overflow: hidden;
        }
        .apply-btn::after {
          content: '';
          position: absolute;
          top: 0; left: -100%;
          width: 100%; height: 100%;
          background: linear-gradient(90deg, transparent, rgba(255,255,255,0.2), transparent);
          transition: left 0.6s;
        }
        .apply-btn:hover::after {
          left: 100%;
        }
        .apply-btn:hover {
          transform: translateY(-2px);
          filter: brightness(1.15);
        }

        .cat-btn {
          transition: all 0.3s cubic-bezier(.16,1,.3,1);
          position: relative;
          overflow: hidden;
          white-space: nowrap;
        }
        .cat-btn::after {
          content: ''; position: absolute; top: 0; left: -100%; width: 100%; height: 100%;
          background: linear-gradient(90deg, transparent, rgba(255,255,255,0.08), transparent);
          transition: left 0.5s;
        }
        .cat-btn:hover::after { left: 100%; }

        .trust-item {
          transition: all 0.3s cubic-bezier(.16,1,.3,1);
        }
        .trust-item:hover {
          transform: translateY(-4px) scale(1.05);
        }

        .cert-frame {
          transition: all 0.5s cubic-bezier(.16,1,.3,1);
          transform-style: preserve-3d;
        }
        .cert-frame:hover {
          transform: translateY(-6px) scale(1.01);
          box-shadow: 0 40px 80px rgba(0,0,0,0.5), 0 0 60px rgba(151,71,255,0.15), 0 0 0 1px rgba(255,255,255,0.12) !important;
        }
        .cert-shine {
          position: absolute;
          top: 0; left: -100%;
          width: 50%; height: 100%;
          background: linear-gradient(90deg, transparent, rgba(255,255,255,0.08), transparent);
          transform: skewX(-20deg);
          transition: left 0.8s;
          pointer-events: none;
        }
        .cert-frame:hover .cert-shine {
          left: 150%;
        }

        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-14px); }
        }

        /* ── MOBILE: hero now fills the full screen at the start of the page,
           so the two glows are enlarged and pulled toward the middle to blend
           into each other across that full height instead of fading to a
           flat single-color block in between them ── */
        @media (max-width: 640px) {
          .hero-blob-a {
            width: 420px !important;
            height: 620px !important;
            right: -140px !important;
            top: -100px !important;
            filter: blur(85px) !important;
          }
          .hero-blob-b {
            width: 400px !important;
            height: 620px !important;
            left: -140px !important;
            bottom: -140px !important;
            filter: blur(95px) !important;
            opacity: 0.85 !important;
          }
          .hero-fade {
            height: 90px !important;
            background: linear-gradient(to bottom, transparent, rgba(2,14,43,0.55) 70%, #020E2B) !important;
          }
        }
@keyframes scrollBounce {
  0%, 100% { transform: translateY(0); opacity: 0.6; }
  50% { transform: translateY(10px); opacity: 1; }
}
      `}</style>

      {/* ═══════════════════════════════════════════
          HERO
      ═══════════════════════════════════════════ */}
      <div className="relative w-full min-h-[100svh] sm:min-h-[680px] overflow-hidden flex items-center">
        <FloatingParticles />

        <div className="hero-blob-a absolute pointer-events-none animate-[float_6s_ease-in-out_infinite]" aria-hidden="true"
          style={{ width:"705px", height:"817px", right:"-200px", top:"-300px",
            background:"linear-gradient(265deg, #8F3439 0%, #04142B 100%)", filter:"blur(100px)" }} />
        <div className="hero-blob-b absolute pointer-events-none animate-[float_8s_ease-in-out_infinite_reverse]" aria-hidden="true"
          style={{ width:"650px", height:"650px", left:"-220px", bottom:"-280px",
            background:"linear-gradient(270deg, #9747FF 0%, #CA6E7C 100%)",
            opacity:0.7, filter:"blur(140px)" }} />

        <div className="relative z-10 w-full max-w-[860px] mx-auto px-5 sm:px-6 pt-16 sm:pt-40 pb-10 sm:pb-24 text-center flex flex-col sm:block min-h-[78svh] sm:min-h-0">
          <span className="reveal-up inline-block font-nunito font-bold text-[16px] sm:text-[16px] tracking-[0.15em] uppercase text-[#EE8856] mb-4 sm:mb-6">
            Career Tracks
          </span>
          <h1 className="reveal-up font-museo font-normal text-white text-[38px] sm:text-[56px] lg:text-[60px] leading-[1.15] sm:leading-tight mb-4 sm:mb-6">
            Real Work. Real Skills.
            <br className="hidden sm:block" />
            <span className="text-[#EE8856] block sm:inline mt-1 sm:mt-0" style={{ textShadow:"0 0 40px rgba(238,136,86,0.3)" }}>
              A Portfolio That Proves It.
            </span>
          </h1>
          <p className="reveal-up font-nunito text-white/75 text-[16px] sm:text-[18px] lg:text-[21px] leading-relaxed max-w-[680px] mx-auto mt-2 sm:mt-0 mb-8 sm:mb-10 px-1 sm:px-0">
            Choose a track, complete structured project milestones, and walk away with
            verifiable credentials, real production-ready work on your GitHub, and the
            confidence to walk into any interview room.
          </p>
          <div className="reveal-up flex flex-row flex-wrap justify-center items-center gap-2.5 sm:gap-4 mt-auto sm:mt-0 pt-6 sm:pt-0">
            <a href={GOOGLE_FORM_URL} target="_blank" rel="noopener noreferrer"
              className="group relative inline-flex items-center justify-center overflow-hidden font-nunito font-bold text-[#030E41] text-[12.5px] sm:text-[14px] px-5 sm:px-6 py-3 sm:py-3 rounded-full bg-white transition-colors duration-300 hover:text-white cursor-pointer tracking-wide no-underline active:scale-95 touch-manipulation text-center whitespace-nowrap">
              <div className="absolute inset-0 transition-[clip-path] duration-700 ease-out [clip-path:circle(0%_at_0%_50%)] group-hover:[clip-path:circle(150%_at_0%_50%)] group-active:[clip-path:circle(150%_at_0%_50%)] bg-gradient-to-r from-[#6d28d9] to-[#9333ea]" />
              <span className="relative z-10 whitespace-nowrap font-nunito">Apply Now →</span>
            </a>
            <button
              onClick={() => gridRef.current?.scrollIntoView({ behavior:"smooth" })}
              className="group relative inline-flex items-center justify-center overflow-hidden font-nunito font-semibold text-white text-[12.5px] sm:text-[14px] px-5 sm:px-6 py-3 sm:py-3 rounded-full border border-white/25 transition-colors duration-300 cursor-pointer tracking-wide active:scale-95 touch-manipulation text-center whitespace-nowrap">
              <div className="absolute inset-0 transition-[clip-path] duration-700 ease-out [clip-path:circle(0%_at_0%_50%)] group-hover:[clip-path:circle(150%_at_0%_50%)] group-active:[clip-path:circle(150%_at_0%_50%)] bg-gradient-to-r from-[#6d28d9] to-[#9333ea]" />
              <span className="relative z-10 whitespace-nowrap font-nunito">Browse Programs</span>
            </button>
          </div>

          <div className="reveal-up flex justify-center mt-6 sm:mt-10">
            <div
              className="flex flex-col items-center gap-2"
              style={{ animation: "scrollBounce 2s ease-in-out infinite" }}
              aria-hidden="true"
            >
              <span className="font-nunito text-white/50 text-[11px] tracking-[0.2em] uppercase">
                Scroll
              </span>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                <path d="M6 9l6 6 6-6" stroke="#EE8856" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </div>
          </div>
        </div>

        <div className="hero-fade absolute bottom-0 left-0 right-0 h-16 sm:h-24 pointer-events-none z-[2]"
          style={{ background:"linear-gradient(to bottom, transparent, #020E2B)" }} />
      </div>

      {/* ═══════════════════════════════════════════
          TRUST STRIP — PREMIUM SVG ICONS
      ═══════════════════════════════════════════ */}
      <div className="relative z-10 w-full border-y py-6 sm:py-10"
        style={{ background:"rgba(14,35,91,0.6)", borderColor:"rgba(171,171,171,0.15)" }}>
        <div className="max-w-[1100px] mx-auto px-4 sm:px-6 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 sm:gap-6 text-center">
          {[
            {
              icon: <OfferLetterIcon />,
              label: "Offer Letter",
              sub: "Within 24 hours",
            },
            {
              icon: <CertificateIcon />,
              label: "QR Certificate",
              sub: "Verifiable online",
            },
            {
              icon: <ProjectsIcon />,
              label: "Real Projects",
              sub: "Industry-mapped",
            },
            {
              icon: <MentorIcon />,
              label: "Mentor Support",
              sub: "WhatsApp + Email",
            },
            {
              icon: <PortfolioIcon />,
              label: "Portfolio Build",
              sub: "GitHub-ready output",
            },
          ].map((item, i) => (
            <div key={i} className="trust-item flex flex-col items-center gap-2 sm:gap-3 p-2 rounded-xl hover:bg-white/[0.03]">
              <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-xl flex items-center justify-center"
                style={{
                  background: "rgba(255,255,255,0.06)",
                  border: "1px solid rgba(255,255,255,0.1)",
                }}>
                {item.icon}
              </div>
              <p className="font-nunito font-bold text-white text-[11.5px] sm:text-[13px]">{item.label}</p>
              <p className="font-nunito text-white/50 text-[10px] sm:text-[11.5px]">{item.sub}</p>
            </div>
          ))}
        </div>
      </div>

      {/* ═══════════════════════════════════════════
          PROGRAMS GRID
      ═══════════════════════════════════════════ */}
      <div id="programs-grid" ref={gridRef} className="relative w-full py-14 sm:py-20">
        <div className="relative z-10 max-w-[1200px] mx-auto px-6 sm:px-8">
          <div className="text-center mb-8 sm:mb-10">
            <span className="reveal-up inline-block font-nunito font-bold text-[16px] sm:text-[16px] tracking-[0.15em] uppercase text-[#EE8856] mb-3 sm:mb-4">
              Internship Programs
            </span>
            <h2 className="reveal-up font-museo font-normal text-white text-[26px] sm:text-[44px] leading-tight mb-2 sm:mb-3">
              Pick Your Track. Start Building.
            </h2>
            <p className="reveal-up font-nunito text-white/60 text-[13px] sm:text-[15px] max-w-[500px] mx-auto px-2 sm:px-0">
              Programs range from <span className="text-[#EE8856] font-semibold">1 to 6 Months</span>. Fully remote.
            </p>
          </div>

          <div className="reveal-up flex flex-wrap justify-center gap-2 sm:gap-3 mb-8 sm:mb-12">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => handleCategory(cat)}
                className="cat-btn font-nunito font-semibold text-[12px] sm:text-[13px] px-4 sm:px-5 py-2 sm:py-2.5 rounded-full border transition-all"
                style={activeCategory === cat ? {
                  background: "linear-gradient(135deg, #EE8856 0%, #B9291D 100%)",
                  color: "#fff",
                  border: "1px solid #EE8856",
                  boxShadow: "0 4px 20px rgba(238,136,86,0.4)",
                } : {
                  background: "rgba(255,255,255,0.05)",
                  color: "rgba(255,255,255,0.65)",
                  border: "1px solid rgba(255,255,255,0.15)",
                }}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* INCREASED GAP: gap-6 sm:gap-8 */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {displayed.map((program, i) => (
              <ProgramCard key={program.id} program={program} index={i} />
            ))}
          </div>

          {hasMore && (
            <div className="text-center mt-10 sm:mt-14">
              <button
                onClick={handleToggleView}
                className="group relative inline-flex items-center justify-center font-nunito font-bold text-[14px] sm:text-[15px] px-8 sm:px-10 py-3.5 sm:py-4 rounded-full border border-white/25 text-white transition-colors duration-300 cursor-pointer tracking-wide active:scale-95 touch-manipulation overflow-hidden"
                style={{ backdropFilter:"blur(10px)" }}
              >
                <div className="absolute inset-0 transition-[clip-path] duration-700 ease-out [clip-path:circle(0%_at_0%_50%)] group-hover:[clip-path:circle(150%_at_0%_50%)] group-active:[clip-path:circle(150%_at_0%_50%)] bg-gradient-to-r from-[#6d28d9] to-[#9333ea]" />
                <span className="relative z-10 flex items-center justify-center gap-2 whitespace-nowrap font-nunito">
                  {showAll ? (
                    <>
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" className="transition-transform group-hover:-translate-y-0.5">
                        <path d="M19 12H5M12 19l-7-7 7-7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                      </svg>
                      Show Less
                    </>
                  ) : (
                    <>
                      View All {filtered.length} Internships
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" className="transition-transform group-hover:translate-x-0.5">
                        <path d="M5 12h14M12 5l7 7-7 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                      </svg>
                    </>
                  )}
                </span>
              </button>
              {!showAll && (
                <p className="font-nunito text-white/30 text-[11px] sm:text-[12px] mt-3">
                  Showing {Math.min(6, filtered.length)} of {filtered.length} programs
                </p>
              )}
            </div>
          )}
        </div>
      </div>

      {/* ═══════════════════════════════════════════
          ELIGIBILITY & REQUIREMENTS
      ═══════════════════════════════════════════ */}
      <div className="relative z-10 w-full py-10 sm:py-16 overflow-hidden"
        style={{ background:"rgba(14,35,91,0.5)", borderTop:"1px solid rgba(255,255,255,0.07)", borderBottom:"1px solid rgba(255,255,255,0.07)" }}>
        <div className="max-w-[1100px] mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 sm:gap-8">
            <div className="text-center sm:text-left">
              <h3 className="font-museo font-normal text-white text-[18px] sm:text-[22px] mb-4 sm:mb-5">
                Who Can Apply
              </h3>
              <ul className="flex flex-col items-center sm:items-start gap-2.5 sm:gap-3">
                {[
                  "Any student from any stream or year",
                  "Fresh graduates & post-graduates",
                  "Working professionals upskilling",
                  "No prior experience needed for beginner tracks",
                  "Open to all colleges and universities",
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-2 sm:gap-2.5 text-left">
                    <span className="mt-0.5 flex-shrink-0"><CheckIcon /></span>
                    <span className="font-nunito text-white/70 text-[12.5px] sm:text-[13.5px]">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="text-center sm:text-left">
              <h3 className="font-museo font-normal text-white text-[18px] sm:text-[22px] mb-4 sm:mb-5">
                What to Expect
              </h3>
              <ul className="flex flex-col items-center sm:items-start gap-2.5 sm:gap-3">
                {[
                  "Structured weekly project milestones",
                  "Offer Letter within 24 hours of enrollment",
                  "Mentor feedback on every project submission",
                  "QR-verified certificate on completion",
                  "No fixed timetables",
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-2 sm:gap-2.5 text-left">
                    <span className="mt-0.5 flex-shrink-0"><CheckIcon /></span>
                    <span className="font-nunito text-white/70 text-[12.5px] sm:text-[13.5px]">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="text-center sm:text-left">
              <h3 className="font-museo font-normal text-white text-[18px] sm:text-[22px] mb-4 sm:mb-5">
                Time Commitment
              </h3>
              <ul className="flex flex-col items-center sm:items-start gap-2.5 sm:gap-3">
                {[
                  "10–15 hours per week recommended",
                  "Work mornings, evenings, or weekends",
                  "Durations from 1 Month to 6 Months",
                  "Self-paced within milestone deadlines",
                  "More hours = stronger portfolio output",
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-2 sm:gap-2.5 text-left">
                    <span className="mt-0.5 flex-shrink-0"><CheckIcon /></span>
                    <span className="font-nunito text-white/70 text-[12.5px] sm:text-[13.5px]">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* ═══════════════════════════════════════════
          CERTIFICATE SHOWCASE — BIGGER SIZE
      ═══════════════════════════════════════════ */}
      <div className="relative w-full py-16 sm:py-24 overflow-hidden">
        <FloatingParticles />
        <div className="absolute inset-0 pointer-events-none"
          style={{ background:"radial-gradient(ellipse at center, rgba(151,71,255,0.08) 0%, transparent 65%)" }} />

        <div className="relative z-10 max-w-[1200px] mx-auto px-4 sm:px-6">
          <div className="text-center mb-10 sm:mb-14">
            <span className="reveal-up inline-block font-nunito font-bold text-[16px] sm:text-[16px] tracking-[0.15em] uppercase text-[#EE8856] mb-3 sm:mb-4">
              Verified Credential
            </span>
            <h2 className="reveal-up font-museo font-normal text-white text-[26px] sm:text-[44px] leading-tight mb-3 sm:mb-4">
              What You'll Walk Away With
            </h2>
          </div>

          <div className="reveal-up flex justify-center">
            <div
              className="cert-frame relative w-full max-w-[720px] sm:max-w-[900px] rounded-xl sm:rounded-2xl overflow-hidden border border-white/[0.12] bg-white/[0.03]"
              style={{
                boxShadow: "0 24px 60px rgba(0,0,0,0.5), 0 0 40px rgba(151,71,255,0.1), inset 0 1px 0 rgba(255,255,255,0.1)",
              }}
            >
              <img
                src="/internship/certificate.jpg"
                alt="Braghu Certificate of Completion"
                className="w-full h-auto block"
              />
              <div className="cert-shine" />
              <div className="absolute bottom-0 left-0 right-0 h-12 sm:h-16 pointer-events-none"
                style={{ background: "linear-gradient(to top, rgba(2,14,43,0.6), transparent)" }} />
            </div>
          </div>
        </div>
      </div>

      {/* ═══════════════════════════════════════════
          CLOSING CTA
      ═══════════════════════════════════════════ */}
      <div className="relative w-full min-h-[360px] sm:min-h-[420px] overflow-hidden flex items-center">
        <FloatingParticles />
        <div className="absolute inset-0 pointer-events-none z-[2]"
          style={{ background:"radial-gradient(ellipse at center, rgba(151,71,255,0.12) 0%, transparent 65%)" }} />

        <div className="relative z-10 w-full max-w-[860px] mx-auto px-5 sm:px-6 py-12 sm:py-16 text-center">
          <span className="reveal-up block w-10 h-[2px] bg-[#EE8856] mx-auto mb-5 sm:mb-6" />
          <span className="reveal-up font-nunito font-bold text-[16px] sm:text-[16px] tracking-[0.15em] uppercase text-[#EE8856] block mb-4 sm:mb-5">
            Ready to Start?
          </span>
          <h2 className="reveal-up font-museo font-normal text-white text-[24px] sm:text-[48px] leading-tight mb-4 sm:mb-5">
            Stop Watching Tutorials.
            <br className="hidden sm:block" />
            <span className="text-[#EE8856] block sm:inline mt-1 sm:mt-0" style={{ textShadow:"0 0 40px rgba(238,136,86,0.3)" }}>
              Start Shipping Real Work.
            </span>
          </h2>
          <p className="reveal-up font-nunito text-white/70 text-[14px] sm:text-[18px] leading-relaxed max-w-[540px] mx-auto mb-6 sm:mb-8 px-1 sm:px-0">
            Pick your track, fill the form, and your Offer Letter arrives within
            24 hours. No interview. No test. Just commitment to do the work.
          </p>
          <div className="reveal-up flex flex-wrap justify-center gap-3 sm:gap-4">
            <a
              href={GOOGLE_FORM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative inline-flex items-center justify-center overflow-hidden font-nunito font-bold text-[#030E41] text-[14px] sm:text-[16px] px-8 sm:px-10 py-3.5 sm:py-4 rounded-full bg-white transition-colors duration-300 hover:text-white cursor-pointer tracking-wide no-underline active:scale-95 touch-manipulation"
            >
              <div className="absolute inset-0 transition-[clip-path] duration-700 ease-out [clip-path:circle(0%_at_0%_50%)] group-hover:[clip-path:circle(150%_at_0%_50%)] group-active:[clip-path:circle(150%_at_0%_50%)] bg-gradient-to-r from-[#6d28d9] to-[#9333ea]" />
              <span className="relative z-10 whitespace-nowrap font-nunito">Apply for Internship →</span>
            </a>
          </div>
          <span className="reveal-up block w-10 h-[2px] bg-[#EE8856] mx-auto mt-6 sm:mt-8" />
        </div>
      </div>
    </section>
  );
}
// import { useEffect, useRef, useState } from "react";

// const InnovationIcon = () => (
//   <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
//     <path d="M13 2 3 14h7l-1 8 10-12h-7l1-8Z" fill="#fff"/>
//   </svg>
// );
// const IntegrityIcon = () => (
//   <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
//     <path d="M12 2 4 5v6c0 5 3.4 9.4 8 11 4.6-1.6 8-6 8-11V5l-8-3Z" fill="#fff"/>
//   </svg>
// );
// const EmpowermentIcon = () => (
//   <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
//     <circle cx="12" cy="8" r="4" fill="#fff"/>
//     <path d="M4 21c0-4.4 3.6-8 8-8s8 3.6 8 8" stroke="#fff" strokeWidth="1.8" strokeLinecap="round"/>
//   </svg>
// );
// const DiversityIcon = () => (
//   <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
//     <circle cx="8" cy="12" r="5" fill="#fff" opacity="0.9"/>
//     <circle cx="16" cy="12" r="5" fill="#fff" opacity="0.55"/>
//   </svg>
// );
// const ExcellenceIcon = () => (
//   <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
//     <path d="M12 2 14.7 8.3 21.5 9l-5 4.6 1.4 6.9-5.9-3.5-5.9 3.5 1.4-6.9-5-4.6 6.8-.7L12 2Z" fill="#fff"/>
//   </svg>
// );
// const CollaborationIcon = () => (
//   <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
//     <circle cx="9" cy="8" r="3" fill="#fff"/>
//     <circle cx="17" cy="8" r="3" fill="#fff" opacity="0.7"/>
//     <path d="M3 20c0-3.3 2.7-6 6-6s6 2.7 6 6" stroke="#fff" strokeWidth="1.8" strokeLinecap="round"/>
//     <path d="M13 20c0-2.4 1.1-4.5 2.8-5.4 2.4.6 4.2 2.8 4.2 5.4" stroke="#fff" strokeWidth="1.8" strokeLinecap="round" opacity="0.7"/>
//   </svg>
// );
// const WhoIcon = () => (
//   <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
//     <circle cx="12" cy="12" r="9" stroke="#fff" strokeWidth="1.8"/>
//     <path d="M12 3v18M3 12h18" stroke="#fff" strokeWidth="1.2" opacity="0.6"/>
//   </svg>
// );
// const WhatIcon = () => (
//   <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
//     <rect x="3" y="4" width="18" height="14" rx="2" stroke="#fff" strokeWidth="1.8"/>
//     <path d="M3 9h18" stroke="#fff" strokeWidth="1.8"/>
//   </svg>
// );

// const values = [
//   { icon: <InnovationIcon />, title: "Innovation", text: "We build learning pathways that match where the industry is going not where it was five years ago.", accent: "#EE8856" },
//   { icon: <IntegrityIcon />, title: "Integrity", text: "No inflated promises. Every credential we issue is tied to real work you actually did.", accent: "#CA6E7C" },
//   { icon: <EmpowermentIcon />, title: "Empowerment", text: "We hand you the tools, set the challenge, and step back because real skill only builds when you do the work yourself.", accent: "#9747FF" },
//   { icon: <DiversityIcon />, title: "Inclusivity", text: "Whether you're from a tier-3 college or none at all your work speaks here, nothing else.", accent: "#B9291D" },
//   { icon: <ExcellenceIcon />, title: "Excellence", text: "We refuse to lower the bar. Every project milestone and every review meets a standard we're proud of.", accent: "#EE8856" },
//   { icon: <CollaborationIcon />, title: "Community", text: "Learning alone is hard. Our learner network means you always have someone a step ahead willing to help.", accent: "#9747FF" },
// ];

// const stats = [
//   { value: "1200+", label: "Interns Trained",  bg: "#2E4BD4", bgEnd: "#7C3AED", borderColor: "rgba(140,150,255,0.4)" },
//   { value: "300+",  label: "Projects Shipped", bg: "#E0392C", bgEnd: "#F0834A", borderColor: "rgba(255,150,100,0.4)"  },
//   { value: "19",    label: "Career Tracks",    bg: "#8B3FE0", bgEnd: "#D355C8", borderColor: "rgba(220,120,255,0.4)"},
//   { value: "40+",   label: "Hiring Partners",  bg: "#C23B4A", bgEnd: "#EE8856", borderColor: "rgba(255,150,110,0.4)" },
// ];

// const milestones = [
//   {
//     year: "2024",
//     title: "The Beginning",
//     desc: "Founded on one conviction the fastest way to build a career is to start doing real work immediately, not after years of theory.",
//     bg: "rgba(238,136,86,0.08)",
//   },
//   {
//     year: "2025",
//     title: "First Cohort Ships",
//     desc: "Our first learners completed structured project programs, walking away with portfolios that got them noticed by real companies.",
//     bg: "rgba(151,71,255,0.08)",
//   },
//   {
//     year: "2025",
//     title: "500+ Learners Strong",
//     desc: "Crossed 500 enrolled students with a 95%+ completion rate driven entirely by word of mouth from learners who got results.",
//     bg: "rgba(184,41,29,0.08)",
//   },
//   {
//     year: "2026",
//     title: "19 Career Tracks",
//     desc: "Expanded our curriculum to 19 specializations full stack, AI, product design, mobile, cloud, and beyond.",
//     bg: "rgba(122,63,191,0.1)",
//   },
// ];

// /* ── Count-up number animation ── */
// function CountUp({ value, duration = 1500 }) {
//   const ref = useRef(null);
//   const [display, setDisplay] = useState("0");

//   useEffect(() => {
//     const match = value.match(/^(\d+)(.*)$/);
//     if (!match) {
//       setDisplay(value);
//       return;
//     }
//     const target = parseInt(match[1], 10);
//     const suffix = match[2] || "";
//     let started = false;

//     const obs = new IntersectionObserver(
//       ([entry]) => {
//         if (entry.isIntersecting && !started) {
//           started = true;
//           const start = performance.now();
//           const animate = (now) => {
//             const progress = Math.min((now - start) / duration, 1);
//             const current = Math.floor(progress * target);
//             setDisplay(current + suffix);
//             if (progress < 1) {
//               requestAnimationFrame(animate);
//             } else {
//               setDisplay(target + suffix);
//             }
//           };
//           requestAnimationFrame(animate);
//         }
//       },
//       { threshold: 0.3 }
//     );

//     if (ref.current) obs.observe(ref.current);
//     return () => obs.disconnect();
//   }, [value, duration]);

//   return <span ref={ref}>{display}</span>;
// }

// /* ── Animated rings component ── */
// function RingCluster({ side = "left" }) {
//   const rings = [
//     { size: 780, border: "rgba(255,255,255,0.07)", dir: "cw",  dur: 60 },
//     { size: 640, border: "#9747FF",               op: 0.45, dir: "ccw", dur: 45 },
//     { size: 500, border: "#EE8856",               op: 0.3,  dir: "cw",  dur: 35 },
//     { size: 370, border: "rgba(255,255,255,0.12)", dir: "ccw", dur: 28 },
//     { size: 250, border: "#CA6E7C",               op: 0.5,  dir: "cw",  dur: 20 },
//     { size: 140, border: "#9747FF",               op: 0.6,  dir: "ccw", dur: 15 },
//   ];

//   return (
//     <>
//       <div
//         aria-hidden="true"
//         style={{
//           position: "absolute",
//           top: "50%",
//           [side === "left" ? "left" : "right"]: "-180px",
//           width: 0,
//           height: 0,
//           pointerEvents: "none",
//           zIndex: 0,
//         }}
//       >
//         {rings.map((r, i) => (
//           <div
//             key={i}
//             className={r.dir === "cw" ? "ring-cw" : "ring-ccw"}
//             style={{
//               "--dur": `${r.dur}s`,
//               position: "absolute",
//               width: r.size,
//               height: r.size,
//               borderRadius: "50%",
//               border: `1px solid ${r.border}`,
//               opacity: r.op ?? 1,
//               top: "50%",
//               left: "50%",
//               transform: "translate(-50%,-50%)",
//               boxShadow: i === 1 ? `0 0 18px rgba(151,71,255,0.18)` : i === 2 ? `0 0 14px rgba(238,136,86,0.15)` : "none",
//             }}
//           >
//             {i < 5 && (
//               <div style={{
//                 position: "absolute",
//                 width: i < 2 ? 10 : 7,
//                 height: i < 2 ? 10 : 7,
//                 borderRadius: "50%",
//                 background: r.border === "#9747FF" ? "#9747FF" : r.border === "#EE8856" ? "#EE8856" : r.border === "#CA6E7C" ? "#CA6E7C" : "white",
//                 top: "0%",
//                 left: "50%",
//                 transform: "translate(-50%,-50%)",
//                 boxShadow: `0 0 10px 3px ${r.border === "#9747FF" ? "rgba(151,71,255,0.8)" : r.border === "#EE8856" ? "rgba(238,136,86,0.8)" : "rgba(255,255,255,0.5)"}`,
//                 opacity: 0.9,
//               }} />
//             )}
//           </div>
//         ))}
//         <div style={{
//           position: "absolute",
//           width: 80,
//           height: 80,
//           borderRadius: "50%",
//           background: "radial-gradient(circle, rgba(151,71,255,0.55) 0%, transparent 70%)",
//           top: "50%",
//           left: "50%",
//           transform: "translate(-50%,-50%)",
//           filter: "blur(12px)",
//         }} />
//       </div>
//     </>
//   );
// }

// /* ── Floating particles ── */
// function FloatingParticles() {
//   const canvasRef = useRef(null);
//   useEffect(() => {
//     const canvas = canvasRef.current;
//     if (!canvas) return;
//     const ctx = canvas.getContext('2d');
//     let w, h, particles = [], animId;
//     const resize = () => {
//       w = canvas.width = canvas.offsetWidth;
//       h = canvas.height = canvas.offsetHeight;
//     };
//     resize();
//     window.addEventListener('resize', resize);
//     for (let i = 0; i < 50; i++) {
//       particles.push({
//         x: Math.random() * w,
//         y: Math.random() * h,
//         r: Math.random() * 2 + 0.5,
//         dx: (Math.random() - 0.5) * 0.3,
//         dy: (Math.random() - 0.5) * 0.3,
//         alpha: Math.random() * 0.5 + 0.1,
//         color: ['#9747FF', '#EE8856', '#CA6E7C', '#ffffff'][Math.floor(Math.random() * 4)],
//       });
//     }
//     const animate = () => {
//       ctx.clearRect(0, 0, w, h);
//       particles.forEach(p => {
//         p.x += p.dx;
//         p.y += p.dy;
//         if (p.x < 0 || p.x > w) p.dx *= -1;
//         if (p.y < 0 || p.y > h) p.dy *= -1;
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
//       window.removeEventListener('resize', resize);
//     };
//   }, []);
//   return <canvas ref={canvasRef} className="absolute inset-0 w-full h-full pointer-events-none z-[1]" />;
// }

// /* ── Reveal on scroll hook ── */
// function useReveal() {
//   useEffect(() => {
//     const obs = new IntersectionObserver(
//       (entries) => entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('revealed') }),
//       { threshold: 0.1 }
//     );
//     document.querySelectorAll('.reveal-up').forEach(el => obs.observe(el));
//     return () => obs.disconnect();
//   }, []);
// }

// export default function AboutUsSection() {
//   useReveal();

//   // Scroll to top on mount
//   useEffect(() => {
//     window.scrollTo({
//       top: 0,
//       left: 0,
//       behavior: "instant",
//     });
//   }, []);

//   return (
//     <section className="relative w-full overflow-hidden bg-[linear-gradient(180deg,#020E2B_0%,#1C2589_100%)]">
//       {/* Back to Home Button replacing the Navbar component */}
//       {/* <div className="absolute top-6 left-6 z-20">
//         <Link
//           to="/"
//           className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-white bg-white/10 hover:bg-white/20 border border-white/20 backdrop-blur-md transition-all duration-300 font-nunito text-sm font-semibold shadow-lg hover:scale-105"
//         >
//           <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
//             <path d="M19 12H5M12 19l-7-7 7-7"/>
//           </svg>
//           Back to Home
//         </Link>
//       </div> */}

//       <style>{`
//         @keyframes rotateCW  { from { transform: translate(-50%,-50%) rotate(0deg);   } to { transform: translate(-50%,-50%) rotate(360deg);  } }
//         @keyframes rotateCCW { from { transform: translate(-50%,-50%) rotate(0deg);   } to { transform: translate(-50%,-50%) rotate(-360deg); } }
//         .ring-cw  { animation: rotateCW  var(--dur) linear infinite; }
//         .ring-ccw { animation: rotateCCW var(--dur) linear infinite; }

//         @keyframes float {
//           0%, 100% { transform: translateY(0px); }
//           50% { transform: translateY(-12px); }
//         }
//         @keyframes countUp {
//           from { opacity: 0; transform: translateY(20px) scale(0.8); }
//           to { opacity: 1; transform: translateY(0) scale(1); }
//         }

//         .reveal-up {
//           opacity: 0;
//           transform: translateY(40px);
//           transition: opacity 0.8s cubic-bezier(.16,1,.3,1), transform 0.8s cubic-bezier(.16,1,.3,1);
//         }
//         .reveal-up.revealed {
//           opacity: 1;
//           transform: translateY(0);
//         }
//         .reveal-delay-1 { transition-delay: 0.1s; }
//         .reveal-delay-2 { transition-delay: 0.2s; }
//         .reveal-delay-3 { transition-delay: 0.3s; }
//         .reveal-delay-4 { transition-delay: 0.4s; }
//         .reveal-delay-5 { transition-delay: 0.5s; }
//         .reveal-delay-6 { transition-delay: 0.6s; }

//         .stat-card {
//           transition: all 0.4s cubic-bezier(.16,1,.3,1);
//         }
//         .stat-card:hover {
//           transform: translateY(-8px) scale(1.03);
//           box-shadow: 0 20px 40px rgba(0,0,0,0.3);
//         }

//         .glass-panel {
//           background: linear-gradient(
//             135deg,
//             rgba(255,255,255,0.16) 0%,
//             rgba(255,255,255,0.08) 45%,
//             rgba(255,255,255,0.04) 100%
//           );
//           backdrop-filter: blur(24px);
//           -webkit-backdrop-filter: blur(24px);
//           border: 1px solid rgba(255,255,255,0.22);
//           box-shadow:
//             0 4px 24px rgba(0,0,0,0.18),
//             inset 0 1px 0 rgba(255,255,255,0.25),
//             inset 0 -1px 0 rgba(0,0,0,0.08);
//           transition: all 0.5s cubic-bezier(.16,1,.3,1);
//           position: relative;
//           overflow: hidden;
//         }
//         .glass-panel::after {
//           content: '';
//           position: absolute;
//           top: 0; left: 0; right: 0;
//           height: 1px;
//           background: linear-gradient(90deg, transparent, rgba(255,255,255,0.35), transparent);
//           pointer-events: none;
//         }
//         .glass-panel::before {
//           content: '';
//           position: absolute;
//           top: -50%;
//           left: -50%;
//           width: 200%;
//           height: 200%;
//           background: linear-gradient(45deg, transparent, rgba(255,255,255,0.07), transparent);
//           transform: rotate(45deg);
//           transition: all 0.6s;
//           opacity: 0;
//         }
//         .glass-panel:hover::before {
//           opacity: 1;
//           transform: rotate(45deg) translate(50%, 50%);
//         }
//         .glass-panel:hover {
//           transform: translateY(-8px);
//           background: linear-gradient(
//             135deg,
//             rgba(255,255,255,0.22) 0%,
//             rgba(255,255,255,0.12) 45%,
//             rgba(255,255,255,0.06) 100%
//           );
//           box-shadow:
//             0 20px 50px rgba(0,0,0,0.25),
//             0 0 30px rgba(255,255,255,0.08),
//             inset 0 1px 0 rgba(255,255,255,0.3),
//             inset 0 -1px 0 rgba(0,0,0,0.1);
//           border-color: rgba(255,255,255,0.32);
//         }
//         .glass-panel:hover .value-icon-wrap {
//           transform: scale(1.12) rotate(4deg);
//         }
//         .value-icon-wrap {
//           transition: transform 0.4s cubic-bezier(.16,1,.3,1);
//         }

//         .timeline-card {
//           transition: all 0.4s cubic-bezier(.16,1,.3,1);
//         }
//         .timeline-card:hover {
//           transform: translateY(-8px);
//           box-shadow: 0 20px 35px rgba(0,0,0,0.25);
//         }

//         .milestone-dot {
//           transition: all 0.4s cubic-bezier(.16,1,.3,1);
//         }
//         .milestone-dot:hover {
//           transform: scale(1.15);
//           box-shadow: 0 0 30px rgba(238,136,86,0.6);
//         }

//         .badge-pill {
//           transition: all 0.3s cubic-bezier(.16,1,.3,1);
//           position: relative;
//           overflow: hidden;
//         }
//         .badge-pill::after {
//           content: '';
//           position: absolute;
//           top: 0;
//           left: -100%;
//           width: 100%;
//           height: 100%;
//           background: linear-gradient(90deg, transparent, rgba(255,255,255,0.2), transparent);
//           transition: left 0.5s;
//         }
//         .badge-pill:hover::after {
//           left: 100%;
//         }
//         .badge-pill:hover {
//           transform: translateY(-3px) scale(1.05);
//           box-shadow: 0 10px 25px rgba(0,0,0,0.3);
//         }

//         .hero-text-glow {
//           text-shadow: 0 0 40px rgba(238,136,86,0.3);
//         }

//         .balance-text {
//           text-wrap: balance;
//         }
//       `}</style>

//       {/* ═══════════════════════════════════════════
//           HERO
//       ═══════════════════════════════════════════ */}
//       <div className="relative w-full min-h-[640px] overflow-hidden flex items-center">
//         <FloatingParticles />

//         <div className="absolute pointer-events-none animate-[float_6s_ease-in-out_infinite]" aria-hidden="true"
//           style={{ width:"705px", height:"817px", right:"-200px", top:"-300px",
//             background:"linear-gradient(265deg, #8F3439 0%, #04142B 100%)", filter:"blur(100px)" }} />
//         <div className="absolute pointer-events-none animate-[float_8s_ease-in-out_infinite_reverse]" aria-hidden="true"
//           style={{ width:"650px", height:"650px", left:"-220px", bottom:"-280px",
//             background:"linear-gradient(270deg, #9747FF 0%, #CA6E7C 100%)",
//             opacity:0.7, filter:"blur(140px)" }} />

//         <RingCluster side="left" />
//         <RingCluster side="right" />

//         <div className="relative z-10 w-full max-w-[860px] mx-auto px-6 pt-24 pb-16 text-center">
//           <span className="reveal-up inline-block font-nunito font-bold text-[16px] sm:text-[16px] tracking-[0.15em] uppercase text-[#EE8856] mb-6 ">
//             Who We Are
//           </span>
//           <h1 className="reveal-up reveal-delay-1 font-museo font-normal text-white text-[38px] sm:text-[56px] lg:text-[60px] leading-tight font-[MuseoModerno]">
//             No Classroom. No Lectures.
//             <br />
//             <span className="text-[#EE8856] hero-text-glow font-[MuseoModerno]">Just Work That Gets You Hired.</span>
//           </h1>
//           <p className="reveal-up reveal-delay-2 font-nunito text-white/80 text-[16px] sm:text-[18px] mt-8 leading-relaxed max-w-[680px] mx-auto balance-text">
//             Braghu Technology was built by someone who saw the same problem everywhere
//             students graduating with degrees but zero demonstrable skills. We fixed that
//             by removing the classroom entirely and replacing it with real projects, real
//             deadlines, and real portfolio output.
//           </p>
//         </div>
//       </div>

//       {/* ═══════════════════════════════════════════
//           STATS BAR
//       ═══════════════════════════════════════════ */}
//       <div className="relative w-full bg-[#0E235B]/70 border-y border-[rgba(171,171,171,0.2)] py-16">
//         <div className="relative z-10 w-full max-w-[1100px] mx-auto px-6 flex flex-col lg:flex-row items-center justify-between gap-12">
//           <div className="reveal-up max-w-[380px] text-center lg:text-left">
//             <h3 className="font-museo font-normal text-white text-[30px] sm:text-[36px] leading-tight balance-text">
//               Numbers That Come From Actual Work, Not Enrolment Counts
//             </h3>
//             <p className="font-nunito text-white/70 text-[15px] mt-4 leading-relaxed balance-text">
//               Every figure below represents a project submitted, a career track completed,
//               or a company that trusted us to send them a work-ready candidate.
//             </p>
//           </div>
//           <div className="grid grid-cols-2 gap-5 w-full max-w-[460px]">
//             {stats.map((stat, i) => (
//               <div key={i}
//                 className="reveal-up stat-card rounded-xl px-6 py-6 text-center"
//                 style={{
//                   transitionDelay: `${i * 0.1}s`,
//                   background: `linear-gradient(135deg, ${stat.bg} 0%, ${stat.bgEnd} 100%)`,
//                   border: `1px solid ${stat.borderColor}`,
//                   backdropFilter: 'blur(16px)',
//                   WebkitBackdropFilter: 'blur(16px)',
//                   boxShadow: `0 8px 32px ${stat.bg}55, inset 0 1px 0 rgba(255,255,255,0.18)`,
//                 }}>
//                 <p className="font-museo font-normal text-white text-[28px] sm:text-[32px]">
//                   <CountUp value={stat.value} />
//                 </p>
//                 <p className="font-nunito text-white/85 text-[13px] mt-1">{stat.label}</p>
//               </div>
//             ))}
//           </div>
//         </div>
//       </div>

//       {/* ═══════════════════════════════════════════
//           BRAGHU STORY
//       ═══════════════════════════════════════════ */}
//       <div className="relative w-full py-28">
//         <div className="absolute pointer-events-none animate-[float_10s_ease-in-out_infinite]" aria-hidden="true"
//           style={{ width:"500px", height:"500px", right:"-150px", top:"50%",
//             transform:"translateY(-50%)",
//             background:"linear-gradient(295deg, #424AFF 45%, #2032B8 100%)",
//             filter:"blur(160px)", opacity:0.2 }} />

//         <div className="relative z-10 w-full max-w-[1000px] mx-auto px-6 text-center mb-16">
//           <span className="reveal-up inline-block font-nunito font-bold text-[16px] sm:text-[16px] tracking-[0.15em] uppercase text-[#EE8856] mb-6 ">
//             Our Journey
//           </span>
//           <h2 className="reveal-up reveal-delay-1 font-museo font-normal text-white text-[34px] sm:text-[48px] lg:text-[52px] leading-tight font-[MuseoModerno]">
//             One Idea. A Growing Community.
//           </h2>
//           <p className="reveal-up reveal-delay-2 font-nunito text-white/65 text-[15px] sm:text-[17px] mt-5 max-w-[560px] mx-auto balance-text">
//             A focused, step-by-step build no shortcuts, no investor hype, just consistent
//             delivery of real outcomes for real learners.
//           </p>
//         </div>

//         <div className="relative z-10 w-full max-w-[1100px] mx-auto px-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
//           {milestones.map((m, i) => (
//             <div key={i}
//               className="reveal-up timeline-card rounded-2xl border border-white/10 p-6"
//               style={{ background: m.bg, transitionDelay: `${i * 0.12}s` }}>
//               <div className="flex items-center gap-3 mb-5">
//                 <div className="milestone-dot w-10 h-10 rounded-full flex items-center justify-center text-white text-sm font-black flex-shrink-0 shadow-lg font-nunito"
//                   style={{ background:"linear-gradient(135deg, #EE8856 0%, #B9291D 100%)", boxShadow:"0 0 16px rgba(238,136,86,0.35)" }}>
//                   {i + 1}
//                 </div>
//                 <span className="font-nunito text-[#EE8856] text-xs font-bold tracking-widest uppercase">{m.year}</span>
//               </div>
//               <div className="font-nunito font-bold text-white text-[16px] mb-2">{m.title}</div>
//               <div className="font-nunito text-white/60 text-[13px] leading-relaxed">{m.desc}</div>
//             </div>
//           ))}
//         </div>
//       </div>

//       {/* ═══════════════════════════════════════════
//           CORE VALUES
//       ═══════════════════════════════════════════ */}
//       <div className="relative w-full py-28">
//         <div className="absolute pointer-events-none animate-[float_7s_ease-in-out_infinite]" aria-hidden="true"
//           style={{ width:"564px", height:"1060px", top:"-150px", right:"-150px",
//             transform:"rotate(12.496deg)",
//             background:"linear-gradient(188deg, #B9291D 0%, #EE8856 100%)",
//             filter:"blur(160px)", opacity:0.3 }} />
//         <div className="absolute pointer-events-none animate-[float_9s_ease-in-out_infinite_reverse]" aria-hidden="true"
//           style={{ width:"500px", height:"500px", left:"-150px", bottom:"-150px",
//             background:"linear-gradient(270deg, #9747FF 0%, #CA6E7C 100%)",
//             opacity:0.25, filter:"blur(160px)" }} />

//         <div className="relative z-10 w-full max-w-[1000px] mx-auto px-6 text-center mb-16">
//           <span className="reveal-up inline-block font-nunito font-bold text-[16px] sm:text-[18px] tracking-[0.15em] uppercase text-[#EE8856] mb-6 ">
//             What We Stand For
//           </span>
//           <h2 className="reveal-up reveal-delay-1 font-museo font-normal text-white text-[30px] sm:text-[44px] lg:text-[48px] leading-tight lg:whitespace-nowrap font-[MuseoModerno]">
//             Six Principles We Don't Compromise On
//           </h2>
//           <p className="reveal-up reveal-delay-2 font-nunito text-white/65 text-[15px] sm:text-[17px] mt-5 max-w-[580px] mx-auto balance-text">
//             These shape every decision we make how programs are built, how learners
//             are supported, and what we hold ourselves accountable to.
//           </p>
//         </div>

//         <div className="relative z-10 w-full max-w-[1000px] mx-auto px-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
//           {values.map((v, i) => (
//             <div key={i}
//               className="reveal-up glass-panel rounded-2xl p-7"
//               style={{
//                 transitionDelay: `${i * 0.1}s`,
//                 borderTop: `2px solid ${v.accent}`,
//                 boxShadow: `0 4px 24px rgba(0,0,0,0.18), 0 0 20px ${v.accent}18, inset 0 1px 0 rgba(255,255,255,0.25)`,
//               }}>
//               <div className="value-icon-wrap w-12 h-12 rounded-xl flex items-center justify-center mb-5"
//                 style={{
//                   background: `linear-gradient(135deg, ${v.accent} 0%, ${v.accent}88 100%)`,
//                   boxShadow: `0 4px 16px ${v.accent}55`,
//                 }}>
//                 {v.icon}
//               </div>
//               <h4 className="font-nunito font-bold text-white text-[18px] mb-2">{v.title}</h4>
//               <p className="font-nunito text-[#D1D1D1] text-[14px] leading-relaxed">{v.text}</p>
//             </div>
//           ))}
//         </div>
//       </div>

//       {/* ═══════════════════════════════════════════
//           WHAT MAKES US DIFFERENT
//       ═══════════════════════════════════════════ */}
//       <div className="relative w-full py-28 overflow-hidden">
//         <div className="relative z-10 w-full max-w-[1000px] mx-auto px-6 text-center mb-16">
//           <h2 className="reveal-up font-museo font-normal text-white text-[36px] sm:text-[52px] leading-tight font-[MuseoModerno]">
//             Why Braghu Is Not Like
//             <br />
//             <span className="text-[#EE8856] hero-text-glow">Any Other Platform You've Tried</span>
//           </h2>
//           <p className="reveal-up reveal-delay-1 font-nunito text-white/65 text-[15px] sm:text-[17px] mt-5 max-w-[580px] mx-auto balance-text">
//             Most platforms sell you courses. We sell you outcomes a portfolio,
//             a verified track record, and the confidence that comes from actually shipping something.
//           </p>
//         </div>

//         <div className="relative z-10 w-full max-w-[1000px] mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
//           <div className="reveal-up glass-panel rounded-2xl p-8"
//             style={{
//               borderTop: '2px solid #9747FF',
//               boxShadow: '0 4px 24px rgba(0,0,0,0.18), 0 0 24px rgba(151,71,255,0.15), inset 0 1px 0 rgba(255,255,255,0.25)',
//             }}>
//             <div className="value-icon-wrap w-12 h-12 rounded-xl flex items-center justify-center mb-5"
//               style={{
//                 background: "linear-gradient(135deg, #9747FF 0%, #9747FF88 100%)",
//                 boxShadow: "0 4px 16px rgba(151,71,255,0.5)",
//               }}>
//               <WhoIcon />
//             </div>
//             <h4 className="font-nunito font-bold text-white text-[19px] mb-3 font-[MuseoModerno]">Who Joins Braghu?</h4>
//             <p className="font-nunito text-white/75 text-[14px] leading-relaxed">
//               Students who are done watching tutorials that go nowhere. Final-year engineers
//               who want something real on their resume before placements. Career switchers who
//               need a portfolio fast. Anyone who learns better by doing than by listening.
//             </p>
//           </div>

//           <div className="reveal-up reveal-delay-1 glass-panel rounded-2xl p-8"
//             style={{
//               borderTop: '2px solid #EE8856',
//               boxShadow: '0 4px 24px rgba(0,0,0,0.18), 0 0 24px rgba(238,136,86,0.15), inset 0 1px 0 rgba(255,255,255,0.25)',
//             }}>
//             <div className="value-icon-wrap w-12 h-12 rounded-xl flex items-center justify-center mb-5"
//               style={{
//                 background: "linear-gradient(135deg, #EE8856 0%, #EE885688 100%)",
//                 boxShadow: "0 4px 16px rgba(238,136,86,0.5)",
//               }}>
//               <WhatIcon />
//             </div>
//             <h4 className="font-nunito font-bold text-white text-[19px] mb-3">What You Actually Get</h4>
//             <p className="font-nunito text-white/75 text-[14px] leading-relaxed">
//               A structured program built around completing real projects under real deadlines.
//               You don't get a progress bar you get a GitHub repository, a live deployed
//               application, and a portfolio piece that proves your capability to any employer.
//             </p>
//           </div>
//         </div>

//         <div className="relative z-10 w-full max-w-[1000px] mx-auto px-6">
//           <div className="reveal-up glass-panel rounded-2xl p-9 flex flex-col md:flex-row gap-9"
//             style={{
//               borderTop: '2px solid rgba(238,136,86,0.5)',
//               boxShadow: '0 4px 32px rgba(0,0,0,0.22), inset 0 1px 0 rgba(255,255,255,0.25)',
//             }}>
//             <div className="flex flex-col gap-5 shrink-0">
//               {[
//                 { step:"Pick Your Track",   color:"#EE8856" },
//                 { step:"Build the Project", color:"#9747FF" },
//                 { step:"Get Certified",     color:"#EE8856" },
//               ].map((s, i) => (
//                 <div key={i} className="flex items-center gap-3 group cursor-pointer">
//                   <span
//                     className="w-9 h-9 rounded-full text-white font-nunito font-bold text-[14px] flex items-center justify-center shrink-0 transition-all duration-300 group-hover:scale-110"
//                     style={{
//                       background: s.color,
//                       boxShadow: `0 0 15px ${s.color}55`,
//                     }}>
//                     {i + 1}
//                   </span>
//                   <span className="font-nunito text-white text-[15px] font-semibold group-hover:text-[#EE8856] transition-colors">
//                     {s.step}
//                   </span>
//                 </div>
//               ))}
//             </div>
//             <div>
//               <h4 className="font-nunito font-bold text-white text-[19px] mb-3">Three Steps. Zero Filler.</h4>
//               <p className="font-nunito text-[#D1D1D1] text-[14px] leading-relaxed">
//                 Day one you pick a track Full Stack, Data, Design, Mobile, or more.
//                 From there, every week has a defined project milestone. No recorded lectures,
//                 no MCQ tests. You research, build, and submit. Mentors review your output
//                 and you iterate until it's production quality. Final week is showcase
//                 your completed project goes on GitHub and you walk away with something
//                 you can show in any interview room.
//               </p>
//             </div>
//           </div>
//         </div>
//       </div>

//       {/* ═══════════════════════════════════════════
//           CLOSING SECTION
//       ═══════════════════════════════════════════ */}
//       <div className="relative w-full min-h-[520px] overflow-hidden flex items-center">
//         <FloatingParticles />
//         <RingCluster side="left" />
//         <RingCluster side="right" />

//         <div className="absolute inset-0 pointer-events-none" aria-hidden="true"
//           style={{ background:"radial-gradient(ellipse at center, rgba(151,71,255,0.12) 0%, transparent 65%)" }} />

//         <div className="relative z-10 w-full max-w-[860px] mx-auto px-6 py-20 text-center">
//           <span className="reveal-up block w-10 h-[2px] bg-[#EE8856] mx-auto mb-6" />
//           <span className="reveal-up reveal-delay-1 font-nunito font-bold text-[16px] tracking-[0.15em] uppercase text-[#EE8856] mb-6 block ">
//             Our Commitment
//           </span>
//           <h2 className="reveal-up reveal-delay-2 font-museo font-normal text-white text-[36px] sm:text-[52px] leading-tight mb-6 font-[MuseoModerno]">
//             We're Not Building a Platform.
//             <br />
//             <span className="text-[#EE8856] hero-text-glow font-[MuseoModerno]">We're Building Careers.</span>
//           </h2>
//           <p className="reveal-up reveal-delay-3 font-nunito text-white/75 text-[16px] sm:text-[18px] leading-relaxed max-w-[620px] mx-auto mb-8 balance-text">
//             Every program we run, every track we design, and every mentor we bring in
//             is evaluated against one question does this get a learner closer to
//             doing work they're proud of? If the answer isn't yes, we rebuild it.
//           </p>

//           <div className="reveal-up reveal-delay-4 flex flex-wrap justify-center gap-4 mt-6">
//             {[
//               { label: "Project-First Learning",  color: "#EE8856" },
//               { label: "Mentor-Reviewed Output",  color: "#7A3FBF" },
//               { label: "Portfolio on Completion", color: "#8F3439" },
//               { label: "Real Deadlines",          color: "#B520B8" },
//             ].map((b, i) => (
//               <span key={i}
//                 className="badge-pill font-nunito text-white text-[13px] font-semibold px-5 py-2.5 rounded-full border border-white/20"
//                 style={{ background: b.color }}>
//                 {b.label}
//               </span>
//             ))}
//           </div>
//           <span className="reveal-up reveal-delay-5 block w-10 h-[2px] bg-[#EE8856] mx-auto mt-8" />
//         </div>
//       </div>

//     </section>
//   );
// }



import { useEffect, useRef, useState } from "react";

const InnovationIcon = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
    <path d="M13 2 3 14h7l-1 8 10-12h-7l1-8Z" fill="#fff"/>
  </svg>
);
const IntegrityIcon = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
    <path d="M12 2 4 5v6c0 5 3.4 9.4 8 11 4.6-1.6 8-6 8-11V5l-8-3Z" fill="#fff"/>
  </svg>
);
const EmpowermentIcon = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
    <circle cx="12" cy="8" r="4" fill="#fff"/>
    <path d="M4 21c0-4.4 3.6-8 8-8s8 3.6 8 8" stroke="#fff" strokeWidth="1.8" strokeLinecap="round"/>
  </svg>
);
const DiversityIcon = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
    <circle cx="8" cy="12" r="5" fill="#fff" opacity="0.9"/>
    <circle cx="16" cy="12" r="5" fill="#fff" opacity="0.55"/>
  </svg>
);
const ExcellenceIcon = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
    <path d="M12 2 14.7 8.3 21.5 9l-5 4.6 1.4 6.9-5.9-3.5-5.9 3.5 1.4-6.9-5-4.6 6.8-.7L12 2Z" fill="#fff"/>
  </svg>
);
const CollaborationIcon = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
    <circle cx="9" cy="8" r="3" fill="#fff"/>
    <circle cx="17" cy="8" r="3" fill="#fff" opacity="0.7"/>
    <path d="M3 20c0-3.3 2.7-6 6-6s6 2.7 6 6" stroke="#fff" strokeWidth="1.8" strokeLinecap="round"/>
    <path d="M13 20c0-2.4 1.1-4.5 2.8-5.4 2.4.6 4.2 2.8 4.2 5.4" stroke="#fff" strokeWidth="1.8" strokeLinecap="round" opacity="0.7"/>
  </svg>
);
const WhoIcon = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
    <circle cx="12" cy="12" r="9" stroke="#fff" strokeWidth="1.8"/>
    <path d="M12 3v18M3 12h18" stroke="#fff" strokeWidth="1.2" opacity="0.6"/>
  </svg>
);
const WhatIcon = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
    <rect x="3" y="4" width="18" height="14" rx="2" stroke="#fff" strokeWidth="1.8"/>
    <path d="M3 9h18" stroke="#fff" strokeWidth="1.8"/>
  </svg>
);

const values = [
  { icon: <InnovationIcon />, title: "Innovation", text: "We build learning pathways that match where the industry is going not where it was five years ago.", accent: "#EE8856" },
  { icon: <IntegrityIcon />, title: "Integrity", text: "No inflated promises. Every credential we issue is tied to real work you actually did.", accent: "#CA6E7C" },
  { icon: <EmpowermentIcon />, title: "Empowerment", text: "We hand you the tools, set the challenge, and step back because real skill only builds when you do the work yourself.", accent: "#9747FF" },
  { icon: <DiversityIcon />, title: "Inclusivity", text: "Whether you're from a tier-3 college or none at all your work speaks here, nothing else.", accent: "#B9291D" },
  { icon: <ExcellenceIcon />, title: "Excellence", text: "We refuse to lower the bar. Every project milestone and every review meets a standard we're proud of.", accent: "#EE8856" },
  { icon: <CollaborationIcon />, title: "Community", text: "Learning alone is hard. Our learner network means you always have someone a step ahead willing to help.", accent: "#9747FF" },
];

const stats = [
  { value: "200+", label: "Interns Trained",  bg: "#2E4BD4", bgEnd: "#7C3AED", borderColor: "rgba(140,150,255,0.4)" },
  { value: "10+",  label: "Projects Shipped", bg: "#E0392C", bgEnd: "#F0834A", borderColor: "rgba(255,150,100,0.4)"  },
  { value: "12+",    label: "Career Tracks",    bg: "#8B3FE0", bgEnd: "#D355C8", borderColor: "rgba(220,120,255,0.4)"},
  { value: "20+",   label: "Hiring Partners",  bg: "#C23B4A", bgEnd: "#EE8856", borderColor: "rgba(255,150,110,0.4)" },
];

const milestones = [
  {
    year: "2024",
    title: "The Beginning",
    desc: "Founded on one conviction the fastest way to build a career is to start doing real work immediately, not after years of theory.",
    bg: "rgba(238,136,86,0.08)",
  },
  {
    year: "2025",
    title: "First Cohort Ships",
    desc: "Our first learners completed structured project programs, walking away with portfolios that got them noticed by real companies.",
    bg: "rgba(151,71,255,0.08)",
  },
  {
    year: "2025",
    title: "500+ Learners Strong",
    desc: "Crossed 500 enrolled students with a 95%+ completion rate driven entirely by word of mouth from learners who got results.",
    bg: "rgba(184,41,29,0.08)",
  },
  {
    year: "2026",
    title: "19 Career Tracks",
    desc: "Expanded our curriculum to 19 specializations full stack, AI, product design, mobile, cloud, and beyond.",
    bg: "rgba(122,63,191,0.1)",
  },
];

/* ── Count-up number animation ── */
function CountUp({ value, duration = 1500 }) {
  const ref = useRef(null);
  const [display, setDisplay] = useState(() => {
    const match = value.match(/^(\d+)(.*)$/);
    return match ? "0" : value;
  });
  const startedRef = useRef(false);

  useEffect(() => {
    const match = value.match(/^(\d+)(.*)$/);
    if (!match) return;

    const target = parseInt(match[1], 10);
    const suffix = match[2] || "";

    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !startedRef.current) {
          startedRef.current = true;
          const start = performance.now();
          const animate = (now) => {
            const progress = Math.min((now - start) / duration, 1);
            const current = Math.floor(progress * target);
            setDisplay(current + suffix);
            if (progress < 1) {
              requestAnimationFrame(animate);
            } else {
              setDisplay(target + suffix);
            }
          };
          requestAnimationFrame(animate);
        }
      },
      { threshold: 0.3 }
    );

    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, [value, duration]);

  return <span ref={ref}>{display}</span>;
}

/* ── Animated rings component ── */
function RingCluster({ side = "left" }) {
  const rings = [
    { size: 780, border: "rgba(255,255,255,0.07)", dir: "cw",  dur: 60 },
    { size: 640, border: "#9747FF",               op: 0.45, dir: "ccw", dur: 45 },
    { size: 500, border: "#EE8856",               op: 0.3,  dir: "cw",  dur: 35 },
    { size: 370, border: "rgba(255,255,255,0.12)", dir: "ccw", dur: 28 },
    { size: 250, border: "#CA6E7C",               op: 0.5,  dir: "cw",  dur: 20 },
    { size: 140, border: "#9747FF",               op: 0.6,  dir: "ccw", dur: 15 },
  ];

  return (
    <>
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          top: "50%",
          [side === "left" ? "left" : "right"]: "-180px",
          width: 0,
          height: 0,
          pointerEvents: "none",
          zIndex: 0,
        }}
      >
        {rings.map((r, i) => (
          <div
            key={i}
            className={r.dir === "cw" ? "ring-cw" : "ring-ccw"}
            style={{
              "--dur": `${r.dur}s`,
              position: "absolute",
              width: r.size,
              height: r.size,
              borderRadius: "50%",
              border: `1px solid ${r.border}`,
              opacity: r.op ?? 1,
              top: "50%",
              left: "50%",
              transform: "translate(-50%,-50%)",
              boxShadow: i === 1 ? `0 0 18px rgba(151,71,255,0.18)` : i === 2 ? `0 0 14px rgba(238,136,86,0.15)` : "none",
            }}
          >
            {i < 5 && (
              <div style={{
                position: "absolute",
                width: i < 2 ? 10 : 7,
                height: i < 2 ? 10 : 7,
                borderRadius: "50%",
                background: r.border === "#9747FF" ? "#9747FF" : r.border === "#EE8856" ? "#EE8856" : r.border === "#CA6E7C" ? "#CA6E7C" : "white",
                top: "0%",
                left: "50%",
                transform: "translate(-50%,-50%)",
                boxShadow: `0 0 10px 3px ${r.border === "#9747FF" ? "rgba(151,71,255,0.8)" : r.border === "#EE8856" ? "rgba(238,136,86,0.8)" : "rgba(255,255,255,0.5)"}`,
                opacity: 0.9,
              }} />
            )}
          </div>
        ))}
        <div style={{
          position: "absolute",
          width: 80,
          height: 80,
          borderRadius: "50%",
          background: "radial-gradient(circle, rgba(151,71,255,0.55) 0%, transparent 70%)",
          top: "50%",
          left: "50%",
          transform: "translate(-50%,-50%)",
          filter: "blur(12px)",
        }} />
      </div>
    </>
  );
}

/* ── Floating particles ── */
function FloatingParticles() {
  const canvasRef = useRef(null);
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let w, h, particles = [], animId;
    const resize = () => {
      w = canvas.width = canvas.offsetWidth;
      h = canvas.height = canvas.offsetHeight;
    };
    resize();
    window.addEventListener('resize', resize);
    for (let i = 0; i < 50; i++) {
      particles.push({
        x: Math.random() * w,
        y: Math.random() * h,
        r: Math.random() * 2 + 0.5,
        dx: (Math.random() - 0.5) * 0.3,
        dy: (Math.random() - 0.5) * 0.3,
        alpha: Math.random() * 0.5 + 0.1,
        color: ['#9747FF', '#EE8856', '#CA6E7C', '#ffffff'][Math.floor(Math.random() * 4)],
      });
    }
    const animate = () => {
      ctx.clearRect(0, 0, w, h);
      particles.forEach(p => {
        p.x += p.dx;
        p.y += p.dy;
        if (p.x < 0 || p.x > w) p.dx *= -1;
        if (p.y < 0 || p.y > h) p.dy *= -1;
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
      window.removeEventListener('resize', resize);
    };
  }, []);
  return <canvas ref={canvasRef} className="absolute inset-0 w-full h-full pointer-events-none z-[1]" />;
}

/* ── Reveal on scroll hook ── */
function useReveal() {
  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('revealed') }),
      { threshold: 0.1 }
    );
    document.querySelectorAll('.reveal-up').forEach(el => obs.observe(el));
    return () => obs.disconnect();
  }, []);
}

export default function AboutUsSection() {
  useReveal();

  return (
    <section className="relative w-full overflow-hidden bg-[linear-gradient(180deg,#020E2B_0%,#1C2589_100%)]">
      <style>{`
        @keyframes rotateCW  { from { transform: translate(-50%,-50%) rotate(0deg);   } to { transform: translate(-50%,-50%) rotate(360deg);  } }
        @keyframes rotateCCW { from { transform: translate(-50%,-50%) rotate(0deg);   } to { transform: translate(-50%,-50%) rotate(-360deg); } }
        .ring-cw  { animation: rotateCW  var(--dur) linear infinite; }
        .ring-ccw { animation: rotateCCW var(--dur) linear infinite; }

        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-12px); }
        }
        @keyframes countUp {
          from { opacity: 0; transform: translateY(20px) scale(0.8); }
          to { opacity: 1; transform: translateY(0) scale(1); }
        }

        .reveal-up {
          opacity: 0;
          transform: translateY(40px);
          transition: opacity 0.8s cubic-bezier(.16,1,.3,1), transform 0.8s cubic-bezier(.16,1,.3,1);
        }
        .reveal-up.revealed {
          opacity: 1;
          transform: translateY(0);
        }
        .reveal-delay-1 { transition-delay: 0.1s; }
        .reveal-delay-2 { transition-delay: 0.2s; }
        .reveal-delay-3 { transition-delay: 0.3s; }
        .reveal-delay-4 { transition-delay: 0.4s; }
        .reveal-delay-5 { transition-delay: 0.5s; }
        .reveal-delay-6 { transition-delay: 0.6s; }

        .stat-card {
          transition: all 0.4s cubic-bezier(.16,1,.3,1);
        }
        .stat-card:hover {
          transform: translateY(-8px) scale(1.03);
          box-shadow: 0 20px 40px rgba(0,0,0,0.3);
        }

.glass-panel {
  background: linear-gradient(
    135deg,
    rgba(255,255,255,0.16) 0%,
    rgba(255,255,255,0.08) 45%,
    rgba(255,255,255,0.04) 100%
  );
  backdrop-filter: blur(24px);
  -webkit-backdrop-filter: blur(24px);
  border: 1px solid rgba(255,255,255,0.22);
  box-shadow:
    0 4px 24px rgba(0,0,0,0.18),
    inset 0 1px 0 rgba(255,255,255,0.25),
    inset 0 -1px 0 rgba(0,0,0,0.08);
  transition: all 0.5s cubic-bezier(.16,1,.3,1);
  position: relative;
  overflow: hidden;
}
.glass-panel::after {
  content: '';
  position: absolute;
  top: 0; left: 0; right: 0;
  height: 1px;
  background: linear-gradient(90deg, transparent, rgba(255,255,255,0.35), transparent);
  pointer-events: none;
}
.glass-panel::before {
  content: '';
  position: absolute;
  top: -50%;
  left: -50%;
  width: 200%;
  height: 200%;
  background: linear-gradient(45deg, transparent, rgba(255,255,255,0.07), transparent);
  transform: rotate(45deg);
  transition: all 0.6s;
  opacity: 0;
}
.glass-panel:hover::before {
  opacity: 1;
  transform: rotate(45deg) translate(50%, 50%);
}
.glass-panel:hover {
  transform: translateY(-8px);
  background: linear-gradient(
    135deg,
    rgba(255,255,255,0.22) 0%,
    rgba(255,255,255,0.12) 45%,
    rgba(255,255,255,0.06) 100%
  );
  box-shadow:
    0 20px 50px rgba(0,0,0,0.25),
    0 0 30px rgba(255,255,255,0.08),
    inset 0 1px 0 rgba(255,255,255,0.3),
    inset 0 -1px 0 rgba(0,0,0,0.1);
  border-color: rgba(255,255,255,0.32);
}
.glass-panel:hover .value-icon-wrap {
  transform: scale(1.12) rotate(4deg);
}
.value-icon-wrap {
  transition: transform 0.4s cubic-bezier(.16,1,.3,1);
}

        .timeline-card {
          transition: all 0.4s cubic-bezier(.16,1,.3,1);
        }
        .timeline-card:hover {
          transform: translateY(-8px);
          box-shadow: 0 20px 35px rgba(0,0,0,0.25);
        }

        .milestone-dot {
          transition: all 0.4s cubic-bezier(.16,1,.3,1);
        }
        .milestone-dot:hover {
          transform: scale(1.15);
          box-shadow: 0 0 30px rgba(238,136,86,0.6);
        }

        .badge-pill {
          transition: all 0.3s cubic-bezier(.16,1,.3,1);
          position: relative;
          overflow: hidden;
        }
        .badge-pill::after {
          content: '';
          position: absolute;
          top: 0;
          left: -100%;
          width: 100%;
          height: 100%;
          background: linear-gradient(90deg, transparent, rgba(255,255,255,0.2), transparent);
          transition: left 0.5s;
        }
        .badge-pill:hover::after {
          left: 100%;
        }
        .badge-pill:hover {
          transform: translateY(-3px) scale(1.05);
          box-shadow: 0 10px 25px rgba(0,0,0,0.3);
        }

        .hero-text-glow {
          text-shadow: 0 0 40px rgba(238,136,86,0.3);
        }

        .balance-text {
          text-wrap: balance;
        }

        /* ── MOBILE ONLY: the decorative dual-tone glows are sized/positioned
           for a wide desktop canvas, so on narrow screens they mostly sit
           off-canvas and the space between them reads as flat solid navy.
           These overrides enlarge + reposition them so both colors stay
           visible and blend across the section on phones. Nothing here
           changes tablet/desktop (sm: and up keep the original values). ── */
        @media (max-width: 640px) {
          .abt-hero-blob-a {
            width: 420px !important;
            height: 560px !important;
            right: -140px !important;
            top: -100px !important;
            filter: blur(85px) !important;
          }
          .abt-hero-blob-b {
            width: 400px !important;
            height: 520px !important;
            left: -140px !important;
            bottom: -120px !important;
            filter: blur(95px) !important;
            opacity: 0.85 !important;
          }
          .abt-values-blob-a {
            width: 340px !important;
            height: 900px !important;
            right: -120px !important;
            top: -100px !important;
            filter: blur(110px) !important;
            opacity: 0.4 !important;
          }
          .abt-values-blob-b {
            width: 340px !important;
            height: 340px !important;
            left: -110px !important;
            bottom: -90px !important;
            filter: blur(120px) !important;
            opacity: 0.45 !important;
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
      <div className="relative w-full min-h-screen sm:min-h-[760px] overflow-hidden flex items-center">
        <FloatingParticles />

        <div className="abt-hero-blob-a absolute pointer-events-none animate-[float_6s_ease-in-out_infinite]" aria-hidden="true"
          style={{ width:"705px", height:"817px", right:"-200px", top:"-300px",
            background:"linear-gradient(265deg, #8F3439 0%, #04142B 100%)", filter:"blur(100px)" }} />
        <div className="abt-hero-blob-b absolute pointer-events-none animate-[float_8s_ease-in-out_infinite_reverse]" aria-hidden="true"
          style={{ width:"650px", height:"650px", left:"-220px", bottom:"-280px",
            background:"linear-gradient(270deg, #9747FF 0%, #CA6E7C 100%)",
            opacity:0.7, filter:"blur(140px)" }} />

        <RingCluster side="left" />
        <RingCluster side="right" />

        <div className="relative z-10 w-full max-w-[860px] mx-auto px-6 pt-24 pb-16 sm:pt-36 sm:pb-20 text-center">
          <span className="reveal-up inline-block font-nunito font-bold text-[16px] sm:text-[16px] tracking-[0.15em] uppercase text-[#EE8856] mb-6">
            Who We Are
          </span>
          <h1 className="reveal-up reveal-delay-1 font-museo font-normal text-white text-[38px] sm:text-[56px] lg:text-[60px] leading-tight">
            No Classroom. No Lectures.
            <br />
            <span className="text-[#EE8856] hero-text-glow">Do The Work. Get Hired.</span>
          </h1>
<p className="reveal-up reveal-delay-2 font-nunito text-white/80 text-[16px] sm:text-[18px] mt-8 leading-relaxed max-w-[680px] mx-auto balance-text">
            Braghu Technology was built by someone who saw the same problem
            students graduating with degrees but zero demonstrable skills. We fixed that
            by removing the classroom entirely and replacing it with real projects, real
            deadlines, and real portfolio output.
          </p>

          <div className="reveal-up reveal-delay-3 mt-12 flex justify-center">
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
      </div>

      {/* ═══════════════════════════════════════════
          STATS BAR
      ═══════════════════════════════════════════ */}
      <div className="relative w-full bg-[#0E235B]/70 border-y border-[rgba(171,171,171,0.2)] py-16 sm:mt-0">
        <div className="relative z-10 w-full max-w-[1100px] mx-auto px-6 flex flex-col lg:flex-row items-center justify-between gap-12">
          <div className="reveal-up max-w-[380px] text-center lg:text-left">
            <h3 className="font-museo font-normal text-white text-[30px] sm:text-[36px] leading-tight balance-text">
              Numbers That Come From Actual Work, Not Enrolment Counts
            </h3>
            <p className="font-nunito text-white/70 text-[15px] mt-4 leading-relaxed balance-text">
              Every figure below represents a project submitted, a career track completed,
              or a company that trusted us to send them a work-ready candidate.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-5 w-full max-w-[460px]">
            {stats.map((stat, i) => (
              <div key={i}
                className="reveal-up stat-card rounded-xl px-6 py-6 text-center"
                style={{
                  transitionDelay: `${i * 0.1}s`,
                  background: `linear-gradient(135deg, ${stat.bg} 0%, ${stat.bgEnd} 100%)`,
                  border: `1px solid ${stat.borderColor}`,
                  backdropFilter: 'blur(16px)',
                  WebkitBackdropFilter: 'blur(16px)',
                  boxShadow: `0 8px 32px ${stat.bg}55, inset 0 1px 0 rgba(255,255,255,0.18)`,
                }}>
                <p className="font-museo font-normal text-white text-[28px] sm:text-[32px]">
                  <CountUp value={stat.value} />
                </p>
                <p className="font-nunito text-white/85 text-[13px] mt-1">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ═══════════════════════════════════════════
          BRAGHU STORY — grid layout, non-zigzag
      ═══════════════════════════════════════════ */}
      <div className="relative w-full py-28">
        <div className="absolute pointer-events-none animate-[float_10s_ease-in-out_infinite]" aria-hidden="true"
          style={{ width:"500px", height:"500px", right:"-150px", top:"50%",
            transform:"translateY(-50%)",
            background:"linear-gradient(295deg, #424AFF 45%, #2032B8 100%)",
            filter:"blur(160px)", opacity:0.2 }} />

        <div className="relative z-10 w-full max-w-[1000px] mx-auto px-6 text-center mb-16">
          <span className="reveal-up inline-block font-nunito font-bold text-[16px] sm:text-[16px] tracking-[0.15em] uppercase text-[#EE8856] mb-6">
            Our Journey
          </span>
          <h2 className="reveal-up reveal-delay-1 font-museo font-normal text-white text-[34px] sm:text-[48px] lg:text-[52px] leading-tight">
            One Idea. A Growing Community.
          </h2>
          <p className="reveal-up reveal-delay-2 font-nunito text-white/65 text-[15px] sm:text-[17px] mt-5 max-w-[560px] mx-auto balance-text">
            A focused, step-by-step build no shortcuts, no investor hype, just consistent
            delivery of real outcomes for real learners.
          </p>
        </div>

        <div className="relative z-10 w-full max-w-[1100px] mx-auto px-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {milestones.map((m, i) => (
            <div key={i}
              className="reveal-up timeline-card rounded-2xl border border-white/10 p-6"
              style={{ background: m.bg, transitionDelay: `${i * 0.12}s` }}>
              <div className="flex items-center gap-3 mb-5">
                <div className="milestone-dot w-10 h-10 rounded-full flex items-center justify-center text-white text-sm font-black flex-shrink-0 shadow-lg font-nunito"
                  style={{ background:"linear-gradient(135deg, #EE8856 0%, #B9291D 100%)", boxShadow:"0 0 16px rgba(238,136,86,0.35)" }}>
                  {i + 1}
                </div>
                <span className="font-nunito text-[#EE8856] text-xs font-bold tracking-widest uppercase">{m.year}</span>
              </div>
              <div className="font-nunito font-bold text-white text-[16px] mb-2">{m.title}</div>
              <div className="font-nunito text-white/60 text-[13px] leading-relaxed">{m.desc}</div>
            </div>
          ))}
        </div>
      </div>

      {/* ═══════════════════════════════════════════
          CORE VALUES
      ═══════════════════════════════════════════ */}
      <div className="relative w-full py-28">
        <div className="abt-values-blob-a absolute pointer-events-none animate-[float_7s_ease-in-out_infinite]" aria-hidden="true"
          style={{ width:"564px", height:"1060px", top:"-150px", right:"-150px",
            transform:"rotate(12.496deg)",
            background:"linear-gradient(188deg, #B9291D 0%, #EE8856 100%)",
            filter:"blur(160px)", opacity:0.3 }} />
        <div className="abt-values-blob-b absolute pointer-events-none animate-[float_9s_ease-in-out_infinite_reverse]" aria-hidden="true"
          style={{ width:"500px", height:"500px", left:"-150px", bottom:"-150px",
            background:"linear-gradient(270deg, #9747FF 0%, #CA6E7C 100%)",
            opacity:0.25, filter:"blur(160px)" }} />

        <div className="relative z-10 w-full max-w-[1000px] mx-auto px-6 text-center mb-16">
          <span className="reveal-up inline-block font-nunito font-bold text-[16px] sm:text-[18px] tracking-[0.15em] uppercase text-[#EE8856] mb-6">
            What We Stand For
          </span>
          <h2 className="reveal-up reveal-delay-1 font-museo font-normal text-white text-[30px] sm:text-[44px] lg:text-[48px] leading-tight lg:whitespace-nowrap">
            Six Principles We Don't Compromise On
          </h2>
          <p className="reveal-up reveal-delay-2 font-nunito text-white/65 text-[15px] sm:text-[17px] mt-5 max-w-[580px] mx-auto balance-text">
            These shape every decision we make how programs are built, how learners
            are supported, and what we hold ourselves accountable to.
          </p>
        </div>

        <div className="relative z-10 w-full max-w-[1000px] mx-auto px-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {values.map((v, i) => (
            <div key={i}
              className="reveal-up glass-panel rounded-2xl p-7"
              style={{
                transitionDelay: `${i * 0.1}s`,
                borderTop: `2px solid ${v.accent}`,
                boxShadow: `0 4px 24px rgba(0,0,0,0.18), 0 0 20px ${v.accent}18, inset 0 1px 0 rgba(255,255,255,0.25)`,
              }}>
              <div className="value-icon-wrap w-12 h-12 rounded-xl flex items-center justify-center mb-5"
                style={{
                  background: `linear-gradient(135deg, ${v.accent} 0%, ${v.accent}88 100%)`,
                  boxShadow: `0 4px 16px ${v.accent}55`,
                }}>
                {v.icon}
              </div>
              <h4 className="font-nunito font-bold text-white text-[18px] mb-2">{v.title}</h4>
              <p className="font-nunito text-[#D1D1D1] text-[14px] leading-relaxed">{v.text}</p>
            </div>
          ))}
        </div>
      </div>

      {/* ═══════════════════════════════════════════
          WHAT MAKES US DIFFERENT
      ═══════════════════════════════════════════ */}
      <div className="relative w-full py-28 overflow-hidden">
        <div className="relative z-10 w-full max-w-[1000px] mx-auto px-6 text-center mb-16">
          <h2 className="reveal-up font-museo font-normal text-white text-[36px] sm:text-[52px] leading-tight">
            Why Braghu Is Not Like
            <br />
            <span className="text-[#EE8856] hero-text-glow">Any Other Platform You've Tried</span>
          </h2>
          <p className="reveal-up reveal-delay-1 font-nunito text-white/65 text-[15px] sm:text-[17px] mt-5 max-w-[580px] mx-auto balance-text">
            Most platforms sell you courses. We sell you outcomes a portfolio,
            a verified track record, and the confidence that comes from actually shipping something.
          </p>
        </div>

        <div className="relative z-10 w-full max-w-[1000px] mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
          <div className="reveal-up glass-panel rounded-2xl p-8"
            style={{
              borderTop: '2px solid #9747FF',
              boxShadow: '0 4px 24px rgba(0,0,0,0.18), 0 0 24px rgba(151,71,255,0.15), inset 0 1px 0 rgba(255,255,255,0.25)',
            }}>
            <div className="value-icon-wrap w-12 h-12 rounded-xl flex items-center justify-center mb-5"
              style={{
                background: "linear-gradient(135deg, #9747FF 0%, #9747FF88 100%)",
                boxShadow: "0 4px 16px rgba(151,71,255,0.5)",
              }}>
              <WhoIcon />
            </div>
            <h4 className="font-nunito font-bold text-white text-[19px] mb-3">Who Joins Braghu?</h4>
            <p className="font-nunito text-white/75 text-[14px] leading-relaxed">
              Students who are done watching tutorials that go nowhere. Final-year engineers
              who want something real on their resume before placements. Career switchers who
              need a portfolio fast. Anyone who learns better by doing than by listening.
            </p>
          </div>

          <div className="reveal-up reveal-delay-1 glass-panel rounded-2xl p-8"
            style={{
              borderTop: '2px solid #EE8856',
              boxShadow: '0 4px 24px rgba(0,0,0,0.18), 0 0 24px rgba(238,136,86,0.15), inset 0 1px 0 rgba(255,255,255,0.25)',
            }}>
            <div className="value-icon-wrap w-12 h-12 rounded-xl flex items-center justify-center mb-5"
              style={{
                background: "linear-gradient(135deg, #EE8856 0%, #EE885688 100%)",
                boxShadow: "0 4px 16px rgba(238,136,86,0.5)",
              }}>
              <WhatIcon />
            </div>
            <h4 className="font-nunito font-bold text-white text-[19px] mb-3">What You Actually Get</h4>
            <p className="font-nunito text-white/75 text-[14px] leading-relaxed">
              A structured program built around completing real projects under real deadlines.
              You don't get a progress bar you get a GitHub repository, a live deployed
              application, and a portfolio piece that proves your capability to any employer.
            </p>
          </div>
        </div>

        <div className="relative z-10 w-full max-w-[1000px] mx-auto px-6">
          <div className="reveal-up glass-panel rounded-2xl p-9 flex flex-col md:flex-row gap-9"
            style={{
              borderTop: '2px solid rgba(238,136,86,0.5)',
              boxShadow: '0 4px 32px rgba(0,0,0,0.22), inset 0 1px 0 rgba(255,255,255,0.25)',
            }}>
            <div className="flex flex-col gap-5 shrink-0">
              {[
                { step:"Pick Your Track",   color:"#EE8856" },
                { step:"Build the Project", color:"#9747FF" },
                { step:"Get Certified",     color:"#EE8856" },
              ].map((s, i) => (
                <div key={i} className="flex items-center gap-3 group cursor-pointer">
                  <span
                    className="w-9 h-9 rounded-full text-white font-nunito font-bold text-[14px] flex items-center justify-center shrink-0 transition-all duration-300 group-hover:scale-110"
                    style={{
                      background: s.color,
                      boxShadow: `0 0 15px ${s.color}55`,
                    }}>
                    {i + 1}
                  </span>
                  <span className="font-nunito text-white text-[15px] font-semibold group-hover:text-[#EE8856] transition-colors">
                    {s.step}
                  </span>
                </div>
              ))}
            </div>
            <div>
              <h4 className="font-nunito font-bold text-white text-[19px] mb-3">Three Steps. Zero Filler.</h4>
              <p className="font-nunito text-[#D1D1D1] text-[14px] leading-relaxed">
                Day one you pick a track Full Stack, Data, Design, Mobile, or more.
                From there, every week has a defined project milestone. No recorded lectures,
                no MCQ tests. You research, build, and submit. Mentors review your output
                and you iterate until it's production quality. Final week is showcase
                your completed project goes on GitHub and you walk away with something
                you can show in any interview room.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* ═══════════════════════════════════════════
          CLOSING SECTION
      ═══════════════════════════════════════════ */}
      <div className="relative w-full min-h-[520px] overflow-hidden flex items-center">
        <FloatingParticles />
        <RingCluster side="left" />
        <RingCluster side="right" />

        <div className="absolute inset-0 pointer-events-none" aria-hidden="true"
          style={{ background:"radial-gradient(ellipse at center, rgba(151,71,255,0.12) 0%, transparent 65%)" }} />

        <div className="relative z-10 w-full max-w-[860px] mx-auto px-6 py-20 text-center">
          <span className="reveal-up block w-10 h-[2px] bg-[#EE8856] mx-auto mb-6" />
          <span className="reveal-up reveal-delay-1 font-nunito font-bold text-[16px] sm:text-[16px] tracking-[0.15em] uppercase text-[#EE8856] mb-6 block">
            Our Commitment
          </span>
          <h2 className="reveal-up reveal-delay-2 font-museo font-normal text-white text-[36px] sm:text-[52px] leading-tight mb-6">
            We're Not Building a Platform.
            <br />
            <span className="text-[#EE8856] hero-text-glow">We're Building Careers.</span>
          </h2>
          <p className="reveal-up reveal-delay-3 font-nunito text-white/75 text-[16px] sm:text-[18px] leading-relaxed max-w-[620px] mx-auto mb-8 balance-text">
            Every program we run, every track we design, and every mentor we bring in
            is evaluated against one question does this get a learner closer to
            doing work they're proud of? If the answer isn't yes, we rebuild it.
          </p>

          <div className="reveal-up reveal-delay-4 flex flex-wrap justify-center gap-4 mt-6">
            {[
              { label: "Project-First Learning",  color: "#EE8856" },
              { label: "Mentor-Reviewed Output",  color: "#7A3FBF" },
              { label: "Portfolio on Completion", color: "#8F3439" },
              { label: "Real Deadlines",          color: "#B520B8" },
            ].map((b, i) => (
              <span key={i}
                className="badge-pill font-nunito text-white text-[13px] font-semibold px-5 py-2.5 rounded-full border border-white/20"
                style={{ background: b.color }}>
                {b.label}
              </span>
            ))}
          </div>
          <span className="reveal-up reveal-delay-5 block w-10 h-[2px] bg-[#EE8856] mx-auto mt-8" />
        </div>
      </div>

    </section>
  );
}
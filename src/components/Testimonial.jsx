


// import { useState, useEffect } from 'react';

// const testimonialsData = [
//   {
//     id: 1,
//     quote: '“The projects are practical and really helped me build my portfolio.”',
//     cite: '— Alex Developer'
//   },
//   {
//     id: 2,
//     quote: '“The step-by-step guidance made complex technical concepts easy to grasp.”',
//     cite: '— Sarah Codewell'
//   },
//   {
//     id: 3,
//     quote: '“Highly recommend! I went from zero knowledge to launching my first live web app.”',
//     cite: '— David Fullstack'
//   },
//   {
//     id: 4,
//     quote: '“Clean code structure, smart programming, and mentors who genuinely care about technique.”',
//     cite: '— Jessica React'
//   }
// ];

// // Layout constants — must match the CSS heights below.
// const REGULAR_HEIGHT = 85;
// const ACTIVE_HEIGHT = 140;
// const GAP = 12;
// const STEP = REGULAR_HEIGHT + GAP; // constant per-tick shift
// const VIEWPORT_HEIGHT = 260; // just tall enough to clip the neighbors above/below

// // How many items behind the active one stay mounted (peeking, dimmed, above
// // the active slot) and how many ahead are pre-rendered (below, not yet
// // reached). Keeps the DOM window small and bounded forever, instead of
// // pre-duplicating the data array a fixed number of times (which eventually
// // runs out once stepIndex outgrows it). Only the immediate neighbors are
// // ever actually visible — the rest stay clipped by the viewport.
// const BEFORE = 2;
// const AFTER = 2;

// export default function Testimonial() {
//   const [stepIndex, setStepIndex] = useState(0);

//   // Continuously increment forward without wrapping or reversing
//   useEffect(() => {
//     const timer = setInterval(() => {
//       setStepIndex((prev) => prev + 1);
//     }, 3500);
//     return () => clearInterval(timer);
//   }, []);

//   const windowStart = stepIndex - BEFORE;

//   // Every item that has already scrolled past (or hasn't been reached yet)
//   // renders at the regular height — only the single item that IS the
//   // current active index is tall. So the distance from the start of the
//   // rendered window to the top of the active item is a constant multiple
//   // of STEP. Center that active item in the viewport (matching the
//   // reference video, where the highlighted card always sits in the middle
//   // with a clipped neighbor peeking in above and below) by offsetting by
//   // half its own height minus half the viewport height.
//   const topOfActiveWithinWindow = BEFORE * STEP;
//   const centerOfActive = topOfActiveWithinWindow + ACTIVE_HEIGHT / 2;
//   const translateY = centerOfActive - VIEWPORT_HEIGHT / 2;

//   const windowItems = [];
//   for (let i = 0; i < BEFORE + 1 + AFTER; i++) {
//     const absoluteIndex = windowStart + i;
//     const data = testimonialsData[((absoluteIndex % testimonialsData.length) + testimonialsData.length) % testimonialsData.length];
//     windowItems.push({
//       key: absoluteIndex,
//       data,
//       isActive: absoluteIndex === stepIndex
//     });
//   }

//   return (
//     <section className="learner-testimonials" id="testimonials">
//       <style>{`
//         @import url('https://fonts.googleapis.com/css2?family=Comfortaa:wght@300;400&family=Montserrat:wght@200;300;400;500&display=swap');

//         .learner-testimonials {
//           background-color: #030833;
//           background-image: url('/testimonial/testimonial.png');
//           background-size: cover;
//           background-position: center;
//           min-height: 720px;
//           width: 100%;
//           display: grid;
//           grid-template-columns: 1.2fr 1fr;
//           align-items: center;
//           padding: 0 10%;
//           color: white;
//           overflow: hidden;
//           position: relative;
//         }

//         .slider-column {
//           position: relative;
//           z-index: 2;
//           height: 520px;
//           display: flex;
//           align-items: center;
//         }

//         .slider-viewport {
//           height: 260px;
//           width: 500px;
//           position: relative;
//           display: flex;
//           align-items: flex-start;
//           overflow: hidden;
//         }

//         .slider-track {
//           display: flex;
//           flex-direction: column;
//           position: absolute;
//           width: 100%;
//           top: 0;
//           transform: translateY(calc(-1 * var(--translate-y, 0px)));
//           transition: transform 0.8s cubic-bezier(0.25, 1, 0.5, 1);
//         }

//         .slide-item {
//           height: 85px; 
//           display: flex;
//           align-items: center;
//           padding: 0 30px;
//           border-radius: 16px;
//           background: rgba(13, 27, 75, 0.6);
//           border: 1px solid rgba(255, 255, 255, 0.15);
//           margin-bottom: 12px;
//           opacity: 0.4;
//           filter: blur(0.5px);
//           transform: scale(0.93);
//           transition: all 0.8s cubic-bezier(0.25, 1, 0.5, 1);
//           box-sizing: border-box;
//           box-shadow: inset 0 2px 4px rgba(255, 255, 255, 0.05);
//         }

//         .slide-item.active {
//           height: 140px; 
//           opacity: 1;
//           filter: blur(0px);
//           transform: scale(1);
//           background: rgba(250, 230, 205, 0.95);
//           color: #1a1a1a;
//           border-color: rgba(255, 255, 255, 0.9);
//           box-shadow: 0 15px 35px rgba(0, 0, 0, 0.4);
//           flex-direction: column;
//           justify-content: center;
//           align-items: flex-start;
//           padding: 20px 30px;
//           z-index: 10;
//         }

//         .slide-item:not(.active) .quote-cite {
//           display: none; 
//         }

//         .slide-item:not(.active) .quote-body {
//           font-size: 0.9rem;
//           white-space: nowrap;
//           overflow: hidden;
//           text-overflow: ellipsis;
//           color: rgba(255, 255, 255, 0.85);
//           margin: 0;
//           width: 100%;
//           font-family: 'Montserrat', sans-serif;
//           font-weight: 300;
//         }

//         .slide-item.active .quote-body {
//           font-family: 'Montserrat', sans-serif;
//           font-size: 1rem;
//           font-weight: 400;
//           line-height: 1.4;
//           color: #222222;
//           margin: 0 0 8px 0;
//         }

//         .slide-item.active .quote-cite {
//           font-family: 'Montserrat', sans-serif;
//           font-size: 0.85rem;
//           font-weight: 500;
//           color: #555555;
//           text-align: right;
//           width: 100%;
//           margin: 0;
//         }

//         .header-column {
//           z-index: 2;
//           text-align: right;
//           display: flex;
//           flex-direction: column;
//           align-items: flex-end;
//         }

//         .main-title {
//           font-family: 'Comfortaa', cursive;
//           display: flex;
//           flex-direction: column;
//           align-items: flex-end;
//           margin-bottom: 35px;
//         }

//         .title-line {
//           font-size: 82px;
//           font-weight: 300;
//           line-height: 1.05;
//           letter-spacing: 2px;
//           text-transform: uppercase;
//           position: relative;
//         }

//         .bar-above-what::before {
//           content: "";
//           position: absolute;
//           top: -15px;
//           right: 15px;
//           width: 60px;
//           height: 3px;
//           background: white;
//         }

//         .subtitle-block {
//           display: flex;
//           flex-direction: column;
//           align-items: flex-end;
//         }

//         .subtitle-text {
//           font-family: 'Montserrat', sans-serif;
//           font-size: 16px;
//           font-weight: 300;
//           letter-spacing: 4px; 
//           color: white;
//           margin-bottom: 15px;
//           opacity: 0.9;
//         }

//         .subtitle-line {
//           width: 65px;
//           height: 2px;
//           background: white;
//           opacity: 0.7;
//         }

//         @media (max-width: 1100px) {
//           .learner-testimonials { 
//             grid-template-columns: 1fr; 
//             padding: 60px 24px; 
//             min-height: auto;
//             height: auto; 
//           }
//           .header-column { 
//             grid-row: 1; 
//             align-items: center; 
//             text-align: center; 
//             margin-bottom: 40px; 
//           }
//           .main-title { align-items: center; margin-bottom: 20px; }
//           .title-line { font-size: 52px; }
//           .bar-above-what::before { right: auto; left: 50%; transform: translateX(-50%); }
//           .subtitle-block { align-items: center; }
//           .subtitle-text { font-size: 14px; text-align: center; letter-spacing: 2px; }
          
//           .slider-column { 
//             justify-content: center;
//             width: 100%; 
//             height: 320px;
//           }
//           .slider-viewport {
//             width: 100%;
//             max-width: 420px;
//           }
//         }
//       `}</style>

//       <div className="slider-column">
//         <div className="slider-viewport">
//           <div 
//             className="slider-track" 
//             style={{ '--translate-y': `${translateY}px` }}
//           >
//             {windowItems.map(({ key, data, isActive }) => (
//               <div 
//                 className={`slide-item ${isActive ? 'active' : ''}`} 
//                 key={key}
//               >
//                 <p className="quote-body">{data.quote}</p>
//                 <cite className="quote-cite">{data.cite}</cite>
//               </div>
//             ))}
//           </div>
//         </div>
//       </div>

//       <div className="header-column">
//         <h2 className="main-title">
//           <span className="title-line bar-above-what">What</span>
//           <span className="title-line">Learners</span>
//           <span className="title-line">Say</span>
//         </h2>
//         <div className="subtitle-block">
//           <p className="subtitle-text">Real Stories From Real Learners.</p>
//           <div className="subtitle-line"></div>
//         </div>
//       </div>
//     </section>
//   );
// }



// import { useState, useEffect } from 'react';

// const testimonialsData = [
//   {
//     id: 1,
//     quote: '“Their cloud migration strategy reduced our server downtime to absolute zero. Exceptional technical execution.”',
//     cite: '— Rohan Kulkarni, CTO'
//   },
//   {
//     id: 2,
//     quote: '“The full-stack web application they delivered scaled seamlessly as our user base grew past 100k.”',
//     cite: '— Sneha Deshmukh, Product Lead'
//   },
//   {
//     id: 3,
//     quote: '“Robust API architecture and clean code structure made integration with our legacy systems effortless.”',
//     cite: '— Amit Joshi, Lead Engineer'
//   },
//   {
//     id: 4,
//     quote: '“Their DevOps automation and CI/CD pipelines cut our deployment release cycles by half.”',
//     cite: '— Priyanka Patwardhan, Founder'
//   }
// ];

// export default function Testimonial() {
//   const [stepIndex, setStepIndex] = useState(0);

//   useEffect(() => {
//     const timer = setInterval(() => {
//       setStepIndex((prev) => (prev + 1) % (testimonialsData.length * 3));
//     }, 3500);
//     return () => clearInterval(timer);
//   }, []);

//   const infiniteList = [
//     ...testimonialsData,
//     ...testimonialsData,
//     ...testimonialsData
//   ];

//   const ITEM_HEIGHT = 80; 
//   const GAP = 12;

//   return (
//     <section className="learner-testimonials" id="testimonials">
//       <style>{`
//         @import url('https://fonts.googleapis.com/css2?family=Comfortaa:wght@300;400&family=Montserrat:wght@200;300;400;500&display=swap');

//         .learner-testimonials {
//           background-color: #030833;
//           background-image: url('/testimonial/testimonial.png');
//           background-size: cover;
//           background-position: center;
//           width: 100%;
//           box-sizing: border-box;
//           display: grid;
//           grid-template-columns: 1.1fr 0.9fr;
//           align-items: center;
//           padding: 80px 8%;
//           color: white;
//           overflow: hidden;
//           position: relative;
//         }

//         .slider-column {
//           position: relative;
//           z-index: 2;
//           width: 100%;
//           display: flex;
//           align-items: center;
//           justify-content: flex-start;
//         }

//         .slider-viewport {
//           height: 340px;
//           width: 100%;
//           max-width: 520px;
//           position: relative;
//           display: flex;
//           align-items: center;
//           overflow: hidden;
//         }

//         .slider-track {
//           display: flex;
//           flex-direction: column;
//           position: absolute;
//           width: 100%;
//           top: 0;
//           transform: translateY(var(--translate-y));
//           transition: transform 0.8s cubic-bezier(0.25, 1, 0.5, 1);
//         }

//         .slide-item {
//           min-height: 80px;
//           width: 100%;
//           display: flex;
//           flex-direction: column;
//           justify-content: center;
//           padding: 14px 24px;
//           border-radius: 14px;
//           background: rgba(13, 27, 75, 0.6);
//           border: 1px solid rgba(255, 255, 255, 0.15);
//           margin-bottom: 12px;
//           opacity: 0.4;
//           filter: blur(0.5px);
//           transform: scale(0.95);
//           transition: transform 0.8s cubic-bezier(0.25, 1, 0.5, 1), 
//                       opacity 0.8s cubic-bezier(0.25, 1, 0.5, 1), 
//                       background 0.8s cubic-bezier(0.25, 1, 0.5, 1);
//           box-sizing: border-box;
//         }

//         .slide-item.active {
//           opacity: 1;
//           filter: blur(0px);
//           transform: scale(1);
//           background: rgba(250, 230, 205, 0.95);
//           color: #1a1a1a;
//           border-color: rgba(255, 255, 255, 0.9);
//           box-shadow: 0 15px 35px rgba(0, 0, 0, 0.4);
//           z-index: 10;
//           padding: 18px 24px;
//         }

//         .slide-item:not(.active) .quote-cite {
//           display: none;
//         }

//         .slide-item:not(.active) .quote-body {
//           font-size: 0.88rem;
//           white-space: nowrap;
//           overflow: hidden;
//           text-overflow: ellipsis;
//           color: rgba(255, 255, 255, 0.85);
//           margin: 0;
//           font-family: 'Montserrat', sans-serif;
//           font-weight: 300;
//         }

//         .slide-item.active .quote-body {
//           font-family: 'Montserrat', sans-serif;
//           font-size: 0.92rem;
//           font-weight: 400;
//           line-height: 1.35;
//           color: #222222;
//           margin: 0 0 6px 0;
//           display: -webkit-box;
//           -webkit-line-clamp: 3;
//           -webkit-box-orient: vertical;
//           overflow: hidden;
//           white-space: normal;
//         }

//         .slide-item.active .quote-cite {
//           font-family: 'Montserrat', sans-serif;
//           font-size: 0.78rem;
//           font-weight: 500;
//           color: #555555;
//           text-align: right;
//           width: 100%;
//           margin: 0;
//         }

//         .header-column {
//           z-index: 2;
//           text-align: right;
//           display: flex;
//           flex-direction: column;
//           align-items: flex-end;
//           width: 100%;
//         }

//         .main-title {
//           font-family: 'Comfortaa', cursive;
//           display: flex;
//           flex-direction: column;
//           align-items: flex-end;
//           margin-bottom: 25px;
//         }

//         .title-line {
//           font-size: 72px;
//           font-weight: 300;
//           line-height: 1.05;
//           letter-spacing: 2px;
//           text-transform: uppercase;
//           position: relative;
//         }

//         .bar-above-what::before {
//           content: "";
//           position: absolute;
//           top: -15px;
//           right: 15px;
//           width: 60px;
//           height: 3px;
//           background: white;
//         }

//         .subtitle-block {
//           display: flex;
//           flex-direction: column;
//           align-items: flex-end;
//         }

//         .subtitle-text {
//           font-family: 'Montserrat', sans-serif;
//           font-size: 15px;
//           font-weight: 300;
//           letter-spacing: 3px; 
//           color: white;
//           margin-bottom: 12px;
//           opacity: 0.9;
//         }

//         .subtitle-line {
//           width: 65px;
//           height: 2px;
//           background: white;
//           opacity: 0.7;
//         }

//         @media (max-width: 1024px) {
//           .learner-testimonials { 
//             grid-template-columns: 1fr; 
//             padding: 50px 20px; 
//             text-align: center;
//           }
//           .header-column { 
//             grid-row: 1; 
//             align-items: center; 
//             text-align: center; 
//             margin-bottom: 30px; 
//           }
//           .main-title { align-items: center; margin-bottom: 15px; }
//           .title-line { font-size: 42px; }
//           .bar-above-what::before { right: auto; left: 50%; transform: translateX(-50%); }
//           .subtitle-block { align-items: center; }
//           .subtitle-text { font-size: 13px; text-align: center; letter-spacing: 2px; }
//           .slider-column { justify-content: center; }
//           .slider-viewport { max-width: 100%; height: 300px; }
//         }

//         @media (max-width: 480px) {
//           .learner-testimonials {
//             padding: 30px 12px;
//           }
//           .title-line { 
//             font-size: 30px; 
//           }
//           .slider-viewport {
//             height: 280px;
//           }
//           .slide-item {
//             padding: 10px 16px;
//           }
//           .slide-item.active {
//             padding: 12px 16px;
//           }
//         }
//       `}</style>

//       <div className="slider-column">
//         <div className="slider-viewport">
//           <div 
//             className="slider-track" 
//             style={{ '--translate-y': `-${stepIndex * (ITEM_HEIGHT + GAP)}px` }}
//           >
//             {infiniteList.map((item, index) => {
//               const isActive = index === stepIndex;
//               return (
//                 <div 
//                   className={`slide-item ${isActive ? 'active' : ''}`} 
//                   key={`${item.id}-${index}`}
//                 >
//                   <p className="quote-body">{item.quote}</p>
//                   <cite className="quote-cite">{item.cite}</cite>
//                 </div>
//               );
//             })}
//           </div>
//         </div>
//       </div>

//       <div className="header-column">
//         <h2 className="main-title">
//           <span className="title-line bar-above-what">What</span>
//           <span className="title-line">Clients</span>
//           <span className="title-line">Say</span>
//         </h2>
//         <div className="subtitle-block">
//           <p className="subtitle-text">Trusted By Industry Leaders.</p>
//           <div className="subtitle-line"></div>
//         </div>
//       </div>
//     </section>
//   );
// }


import { useState, useEffect } from 'react';

const testimonialsData = [
  {
    id: 1,
    quote: '“Their cloud migration strategy reduced our server downtime to absolute zero. Exceptional technical execution.”',
    cite: '— Rohan Kulkarni, CTO'
  },
  {
    id: 2,
    quote: '“The full-stack web application they delivered scaled seamlessly as our user base grew past 100k.”',
    cite: '— Sneha Deshmukh, Product Lead'
  },
  {
    id: 3,
    quote: '“Robust API architecture and clean code structure made integration with our legacy systems effortless.”',
    cite: '— Amit Joshi, Lead Engineer'
  },
  {
    id: 4,
    quote: '“Their DevOps automation and CI/CD pipelines cut our deployment release cycles by half.”',
    cite: '— Priyanka Patwardhan, Founder'
  }
];

export default function Testimonial() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(true);

  // Duplicate list to create a seamless infinite buffer
  const infiniteList = [...testimonialsData, ...testimonialsData, ...testimonialsData];
  const totalOriginal = testimonialsData.length;

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => prev + 1);
    }, 3500);
    return () => clearInterval(timer);
  }, []);

  // Handle seamless infinite loop jump
  useEffect(() => {
    if (currentIndex >= totalOriginal * 2) {
      const timeout = setTimeout(() => {
        setIsTransitioning(false);
        setCurrentIndex((prev) => prev % totalOriginal);
      }, 800); // Matches CSS transition duration

      return () => clearTimeout(timeout);
    } else if (!isTransitioning) {
      // Re-enable transition on the next tick
      const frame = requestAnimationFrame(() => {
        setIsTransitioning(true);
      });
      return () => cancelAnimationFrame(frame);
    }
  }, [currentIndex, totalOriginal, isTransitioning]);

  const ITEM_HEIGHT = 80; 
  const GAP = 12;
  const totalItemSize = ITEM_HEIGHT + GAP;

  return (
    <section className="learner-testimonials" id="testimonials">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Comfortaa:wght@300;400&family=Montserrat:wght@200;300;400;500&display=swap');

        .learner-testimonials {
          background-color: #030833;
          background-image: url('/testimonial/testimonial.png');
          background-size: cover;
          background-position: center;
          width: 100%;
          box-sizing: border-box;
          display: grid;
          grid-template-columns: 1.1fr 0.9fr;
          align-items: center;
          padding: 80px 8%;
          color: white;
          overflow: hidden;
          position: relative;
        }

        .slider-column {
          position: relative;
          z-index: 2;
          width: 100%;
          display: flex;
          align-items: center;
          justify-content: flex-start;
        }

        .slider-viewport {
          height: 320px;
          width: 100%;
          max-width: 520px;
          position: relative;
          display: flex;
          align-items: center;
          overflow: hidden;
        }

        .slider-track {
          display: flex;
          flex-direction: column;
          position: absolute;
          width: 100%;
          top: 0;
          transform: translateY(calc(-1 * var(--translate-y)));
        }

        .slider-track.transitioning {
          transition: transform 0.8s cubic-bezier(0.25, 1, 0.5, 1);
        }

        .slide-item {
          min-height: 80px;
          width: 100%;
          display: flex;
          flex-direction: column;
          justify-content: center;
          padding: 14px 24px;
          border-radius: 14px;
          background: rgba(13, 27, 75, 0.6);
          border: 1px solid rgba(255, 255, 255, 0.15);
          margin-bottom: 12px;
          opacity: 0.4;
          filter: blur(0.5px);
          transform: scale(0.95);
          transition: transform 0.8s cubic-bezier(0.25, 1, 0.5, 1), 
                      opacity 0.8s cubic-bezier(0.25, 1, 0.5, 1), 
                      background 0.8s cubic-bezier(0.25, 1, 0.5, 1);
          box-sizing: border-box;
        }

        .slide-item.active {
          opacity: 1;
          filter: blur(0px);
          transform: scale(1);
          background: rgba(250, 230, 205, 0.95);
          color: #1a1a1a;
          border-color: rgba(255, 255, 255, 0.9);
          box-shadow: 0 15px 35px rgba(0, 0, 0, 0.4);
          z-index: 10;
          padding: 18px 24px;
        }

        .slide-item:not(.active) .quote-cite {
          display: none;
        }

        .slide-item:not(.active) .quote-body {
          font-size: 0.88rem;
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
          color: rgba(255, 255, 255, 0.85);
          margin: 0;
          font-family: 'Montserrat', sans-serif;
          font-weight: 300;
        }

        .slide-item.active .quote-body {
          font-family: 'Montserrat', sans-serif;
          font-size: 0.92rem;
          font-weight: 400;
          line-height: 1.35;
          color: #222222;
          margin: 0 0 6px 0;
          display: -webkit-box;
          -webkit-line-clamp: 3;
          -webkit-box-orient: vertical;
          overflow: hidden;
          white-space: normal;
        }

        .slide-item.active .quote-cite {
          font-family: 'Montserrat', sans-serif;
          font-size: 0.78rem;
          font-weight: 500;
          color: #555555;
          text-align: right;
          width: 100%;
          margin: 0;
        }

        .header-column {
          z-index: 2;
          text-align: right;
          display: flex;
          flex-direction: column;
          align-items: flex-end;
          width: 100%;
        }

        .main-title {
          font-family: 'Comfortaa', cursive;
          display: flex;
          flex-direction: column;
          align-items: flex-end;
          margin-bottom: 25px;
        }

        .title-line {
          font-size: 72px;
          font-weight: 300;
          line-height: 1.05;
          letter-spacing: 2px;
          text-transform: uppercase;
          position: relative;
        }

        .bar-above-what::before {
          content: "";
          position: absolute;
          top: -15px;
          right: 15px;
          width: 60px;
          height: 3px;
          background: white;
        }

        .subtitle-block {
          display: flex;
          flex-direction: column;
          align-items: flex-end;
        }

        .subtitle-text {
          font-family: 'Montserrat', sans-serif;
          font-size: 15px;
          font-weight: 300;
          letter-spacing: 3px; 
          color: white;
          margin-bottom: 12px;
          opacity: 0.9;
        }

        .subtitle-line {
          width: 65px;
          height: 2px;
          background: white;
          opacity: 0.7;
        }

        @media (max-width: 1024px) {
          .learner-testimonials { 
            grid-template-columns: 1fr; 
            padding: 50px 20px; 
            text-align: center;
          }
          .header-column { 
            grid-row: 1; 
            align-items: center; 
            text-align: center; 
            margin-bottom: 30px; 
          }
          .main-title { align-items: center; margin-bottom: 15px; }
          .title-line { font-size: 42px; }
          .bar-above-what::before { right: auto; left: 50%; transform: translateX(-50%); }
          .subtitle-block { align-items: center; }
          .subtitle-text { font-size: 13px; text-align: center; letter-spacing: 2px; }
          .slider-column { justify-content: center; }
          .slider-viewport { max-width: 100%; height: 280px; }
        }

        @media (max-width: 480px) {
          .learner-testimonials {
            padding: 30px 12px;
          }
          .title-line { 
            font-size: 30px; 
          }
          .slider-viewport {
            height: 260px;
          }
        }
      `}</style>

      <div className="slider-column">
        <div className="slider-viewport">
          <div 
            className={`slider-track ${isTransitioning ? 'transitioning' : ''}`}
            style={{ '--translate-y': `${currentIndex * totalItemSize}px` }}
          >
            {infiniteList.map((item, index) => {
              const activeTargetIndex = currentIndex + 1;
              const isActive = index === activeTargetIndex;
              return (
                <div 
                  className={`slide-item ${isActive ? 'active' : ''}`} 
                  key={`${item.id}-${index}`}
                >
                  <p className="quote-body">{item.quote}</p>
                  <cite className="quote-cite">{item.cite}</cite>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      <div className="header-column">
        <h2 className="main-title">
          <span className="title-line bar-above-what">What</span>
          <span className="title-line">Clients</span>
          <span className="title-line">Say</span>
        </h2>
        <div className="subtitle-block">
          <p className="subtitle-text">Trusted By Industry Leaders.</p>
          <div className="subtitle-line"></div>
        </div>
      </div>
    </section>
  );
}
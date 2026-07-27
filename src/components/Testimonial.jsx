// import React, { useState, useEffect } from 'react';

// // Mock data for the vertical slider
// const testimonialsData = [
//   {
//     id: 1,
//     image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=600&h=800',
//     text: 'The projects are practical and really helped me build my portfolio.'
//   },
//   {
//     id: 2,
//     image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=600&h=800',
//     text: 'The step-by-step guidance made complex technical concepts easy to grasp.'
//   },
//   {
//     id: 3,
//     image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=600&h=800',
//     text: 'Highly recommend! I went from zero knowledge to launching my first live web app.'
//   }
// ];

// export default function TestimonialSlider() {
//   const [currentIndex, setCurrentIndex] = useState(0);

//   // Vertical sliding logic - transitions every 4 seconds
//   useEffect(() => {
//     const timer = setInterval(() => {
//       setCurrentIndex((prev) => (prev + 1) % testimonialsData.length);
//     }, 4000);
//     return () => clearInterval(timer);
//   }, []);

//   return (
//     <section className="learner-testimonials">
//       <style>{`
//         @import url('https://fonts.googleapis.com/css2?family=Comfortaa:wght@300;400&family=Montserrat:wght@200;300;400&display=swap');

//         .learner-testimonials {
//           background-color: #030833;
//           background-image: url('/testimonial/testimonial.png');
//           background-size: cover;
//           background-position: center;
//           min-height: 720px;
//           width: 100%;
//           display: grid;
//           grid-template-columns: 1fr 1fr;
//           align-items: center;
//           padding: 0 10%;
//           color: white;
//           overflow: hidden;
//           position: relative;
//         }

//         /* --- LEFT SIDE: VERTICAL SLIDER --- */
//         .slider-column {
//           position: relative;
//           z-index: 2;
//           height: 520px;
//           display: flex;
//           align-items: center;
//         }

//         .slider-viewport {
//           height: 480px; 
//           width: 550px;
//           overflow: hidden;
//           position: relative;
//         }

//         .slider-track {
//           display: flex;
//           flex-direction: column;
//           transition: transform 0.8s cubic-bezier(0.65, 0, 0.35, 1);
//           height: 100%;
//         }

//         .slide-item {
//           flex: 0 0 100%;
//           height: 100%;
//           position: relative;
//           display: flex;
//           flex-direction: column;
//           justify-content: flex-start;
//         }

//         .image-frame {
//           width: 320px;
//           height: 400px;
//           border-radius: 40px;
//           overflow: hidden;
//           box-shadow: 0 30px 60px rgba(0,0,0,0.5);
//           border: 1px solid rgba(255,255,255,0.1);
//         }

//         .image-frame img {
//           width: 100%;
//           height: 100%;
//           object-fit: cover;
//         }

//         /* Testimonial text: Positioned next to the bottom-right of the image */
//         .testimonial-text-block {
//           position: absolute;
//           bottom: 30px;
//           left: 340px; 
//           width: 220px;
//           text-align: left;
//           font-family: 'Montserrat', sans-serif;
//         }

//         .quote-marks {
//           font-size: 32px;
//           line-height: 1;
//           margin-bottom: 5px;
//           display: block;
//           font-weight: 400;
//         }

//         .quote-body {
//           font-size: 14px;
//           font-weight: 300;
//           line-height: 1.5;
//           opacity: 0.85;
//           color: #d1d5db;
//         }

//         /* --- RIGHT SIDE: TYPOGRAPHY --- */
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

//         /* Accent bar strictly above the 'W' in 'WHAT' */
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
//           letter-spacing: 4px; /* Wide tracking requested */
//           color: white;
//           margin-bottom: 15px;
//           opacity: 0.9;
//         }

//         /* Accent line below the right side of the subtitle */
//         .subtitle-line {
//           width: 65px;
//           height: 2px;
//           background: white;
//           opacity: 0.7;
//         }

//         /* Responsiveness */
//         @media (max-width: 1100px) {
//           .learner-testimonials { grid-template-columns: 1fr; padding: 60px 5%; height: auto; }
//           .header-column { align-items: center; text-align: center; margin-bottom: 40px; }
//           .main-title { align-items: center; }
//           .title-line { font-size: 50px; }
//           .bar-above-what::before { right: auto; left: 50%; transform: translateX(-50%); }
//           .subtitle-block { align-items: center; }
//           .slider-column { justify-self: center; width: 100%; max-width: 550px; }
//           .testimonial-text-block { position: relative; left: 0; bottom: 0; width: 100%; margin-top: 20px; }
//           .image-frame { margin: 0 auto; }
//         }
//       `}</style>

//       {/* LEFT: SLIDER AREA */}
//       <div className="slider-column">
//         <div className="slider-viewport">
//           <div 
//             className="slider-track" 
//             style={{ transform: `translateY(-${currentIndex * 100}%)` }}
//           >
//             {testimonialsData.map((item) => (
//               <div className="slide-item" key={item.id}>
//                 <div className="image-frame">
//                   <img src={item.image} alt="Learner Portrait" />
//                 </div>
//                 <div className="testimonial-text-block">
//                   <span className="quote-marks">,,</span>
//                   <p className="quote-body">{item.text}</p>
//                 </div>
//               </div>
//             ))}
//           </div>
//         </div>
//       </div>

//       {/* RIGHT: HEADLINE AREA */}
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


import { useState, useEffect } from 'react';

// Mock data for the vertical slider
const testimonialsData = [
  {
    id: 1,
    image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=600&h=800',
    text: 'The projects are practical and really helped me build my portfolio.'
  },
  {
    id: 2,
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=600&h=800',
    text: 'The step-by-step guidance made complex technical concepts easy to grasp.'
  },
  {
    id: 3,
    image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=600&h=800',
    text: 'Highly recommend! I went from zero knowledge to launching my first live web app.'
  }
];

export default function Testimonial() {
  const [currentIndex, setCurrentIndex] = useState(0);

  // Vertical sliding logic - transitions every 4 seconds
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % testimonialsData.length);
    }, 4000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="learner-testimonials" id='testimonial'>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Comfortaa:wght@300;400&family=Montserrat:wght@200;300;400&display=swap');

        .learner-testimonials {
          background-color: #030833;
          background-image: url('/testimonial/testimonial.png');
          background-size: cover;
          background-position: center;
          min-height: 720px;
          width: 100%;
          display: grid;
          grid-template-columns: 1fr 1fr;
          align-items: center;
          padding: 0 10%;
          color: white;
          overflow: hidden;
          position: relative;
        }

        /* --- LEFT SIDE: VERTICAL SLIDER --- */
        .slider-column {
          position: relative;
          z-index: 2;
          height: 520px;
          display: flex;
          align-items: center;
        }

        .slider-viewport {
          height: 480px; 
          width: 550px;
          overflow: hidden;
          position: relative;
        }

        .slider-track {
          display: flex;
          flex-direction: column;
          transition: transform 0.8s cubic-bezier(0.65, 0, 0.35, 1);
          height: 100%;
        }

        .slide-item {
          flex: 0 0 100%;
          height: 100%;
          position: relative;
          display: flex;
          flex-direction: column;
          justify-content: flex-start;
        }

        .image-frame {
          width: 320px;
          height: 400px;
          border-radius: 40px;
          overflow: hidden;
          box-shadow: 0 30px 60px rgba(0,0,0,0.5);
          border: 1px solid rgba(255,255,255,0.1);
        }

        .image-frame img {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }

        /* Testimonial text: Positioned next to the bottom-right of the image */
        .testimonial-text-block {
          position: absolute;
          bottom: 30px;
          left: 340px; 
          width: 220px;
          text-align: left;
          font-family: 'Montserrat', sans-serif;
        }

        .quote-marks {
          font-size: 32px;
          line-height: 1;
          margin-bottom: 5px;
          display: block;
          font-weight: 400;
        }

        .quote-body {
          font-size: 14px;
          font-weight: 300;
          line-height: 1.5;
          opacity: 0.85;
          color: #d1d5db;
        }

        /* --- RIGHT SIDE: TYPOGRAPHY --- */
        .header-column {
          z-index: 2;
          text-align: right;
          display: flex;
          flex-direction: column;
          align-items: flex-end;
        }

        .main-title {
          font-family: 'Comfortaa', cursive;
          display: flex;
          flex-direction: column;
          align-items: flex-end;
          margin-bottom: 35px;
        }

        .title-line {
          font-size: 82px;
          font-weight: 300;
          line-height: 1.05;
          letter-spacing: 2px;
          text-transform: uppercase;
          position: relative;
        }

        /* Accent bar strictly above the 'W' in 'WHAT' */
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
          font-size: 16px;
          font-weight: 300;
          letter-spacing: 4px; 
          color: white;
          margin-bottom: 15px;
          opacity: 0.9;
        }

        /* Accent line below the right side of the subtitle */
        .subtitle-line {
          width: 65px;
          height: 2px;
          background: white;
          opacity: 0.7;
        }

        /* --- MODERN RESPONSIVENESS FIXES --- */
        @media (max-width: 1100px) {
          .learner-testimonials { 
            grid-template-columns: 1fr; 
            padding: 60px 24px; 
            min-height: auto;
            height: auto; 
          }
          .header-column { 
            grid-row: 1; /* Dynamically order typography above the slider on mobile */
            align-items: center; 
            text-align: center; 
            margin-bottom: 40px; 
          }
          .main-title { align-items: center; margin-bottom: 20px; }
          .title-line { font-size: 52px; }
          .bar-above-what::before { right: auto; left: 50%; transform: translateX(-50%); }
          .subtitle-block { align-items: center; }
          .subtitle-text { font-size: 14px; text-align: center; letter-spacing: 2px; }
          
          .slider-column { 
            justify-content: center;
            justify-self: center; 
            width: 100%; 
            max-width: 360px; 
            height: 540px; /* Adjusted track wrapper height to host both image and stacked description safely */
          }
          .slider-viewport {
            width: 100%;
            height: 100%;
          }
          .slide-item {
            align-items: center;
          }
          .image-frame { 
            width: 280px;
            height: 350px;
            border-radius: 30px;
            margin: 0 auto; 
          }
          .testimonial-text-block { 
            position: relative; 
            left: 0; 
            bottom: 0; 
            width: 100%; 
            margin-top: 20px; 
            text-align: center;
            padding: 0 15px;
          }
        }

        @media (max-width: 480px) {
          .title-line { font-size: 38px; }
          .slider-column { height: 480px; max-width: 300px; }
          .image-frame { width: 220px; height: 280px; border-radius: 24px; }
          .quote-marks { font-size: 24px; margin-bottom: 0; }
          .quote-body { font-size: 13px; }
        }
      `}</style>

      {/* LEFT: SLIDER AREA */}
      <div className="slider-column">
        <div className="slider-viewport">
          <div 
            className="slider-track" 
            style={{ transform: `translateY(-${currentIndex * 100}%)` }}
          >
            {testimonialsData.map((item) => (
              <div className="slide-item" key={item.id}>
                <div className="image-frame">
                  <img src={item.image} alt="Learner Portrait" />
                </div>
                <div className="testimonial-text-block">
                  <span className="quote-marks">,,</span>
                  <p className="quote-body">{item.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* RIGHT: HEADLINE AREA */}
      <div className="header-column">
        <h2 className="main-title">
          <span className="title-line bar-above-what">What</span>
          <span className="title-line">Learners</span>
          <span className="title-line">Say</span>
        </h2>
        <div className="subtitle-block">
          <p className="subtitle-text">Real Stories From Real Learners.</p>
          <div className="subtitle-line"></div>
        </div>
      </div>
    </section>
  );
}
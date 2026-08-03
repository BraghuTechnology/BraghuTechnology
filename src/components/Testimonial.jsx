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

  const infiniteList = [...testimonialsData, ...testimonialsData, ...testimonialsData];
  const totalOriginal = testimonialsData.length;

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => prev + 1);
    }, 3500);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    if (currentIndex >= totalOriginal * 2) {
      const timeout = setTimeout(() => {
        setIsTransitioning(false);
        setCurrentIndex((prev) => prev % totalOriginal);
      }, 800);
      return () => clearTimeout(timeout);
    } else if (!isTransitioning) {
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
          transition: transform 0.8s cubic-bezier(0.25, 1, 0.5, 1), opacity 0.8s cubic-bezier(0.25, 1, 0.5, 1);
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

        .slide-item:not(.active) .quote-cite { display: none; }
        .slide-item:not(.active) .quote-body {
          font-size: 0.88rem;
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
          color: rgba(255, 255, 255, 0.85);
          margin: 0;
        }

        .slide-item.active .quote-body {
          font-size: 0.92rem;
          font-weight: 400;
          line-height: 1.35;
          color: #222222;
          margin: 0 0 6px 0;
        }

        .slide-item.active .quote-cite {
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

        @media (max-width: 1024px) {
          .learner-testimonials { grid-template-columns: 1fr; padding: 50px 20px; text-align: center; }
          .header-column { grid-row: 1; align-items: center; text-align: center; margin-bottom: 30px; }
          .main-title { align-items: center; }
          .title-line { font-size: 42px; }
          .bar-above-what::before { right: auto; left: 50%; transform: translateX(-50%); }
          .slider-column { justify-content: center; }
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

      <div className="header-column ">
        <h2 className="main-title">
          <span className="title-line bar-above-what font-[MuseoModerno]">What</span>
          <span className="title-line font-[MuseoModerno]">Clients</span>
          <span className="title-line font-[MuseoModerno]">Say</span>
        </h2>
        <div className="subtitle-block">
          <p className="subtitle-text" style={{ fontFamily: 'Montserrat', fontSize: '15px', letterSpacing: '3px' }}>Trusted By Industry Leaders.</p>
          <div className="subtitle-line" style={{ width: '65px', height: '2px', background: 'white', opacity: 0.7 }}></div>
        </div>
      </div>
    </section>
  );
}
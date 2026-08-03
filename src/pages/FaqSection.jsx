
// import { useState } from "react";
// const faqData = [
//   [
//     {
//       category: "Programs",
//       question: "What kind of projects will I actually build during the program?",
//       answer: "Every track is built around real deliverables — not toy examples. Depending on your track, you'll build fully deployed web applications, live data pipelines, published mobile apps, or complete product design systems. By the end, you have a GitHub portfolio and working projects you can walk through in any interview.",
//     },
//     {
//       category: "Programs",
//       question: "Do I need prior experience to join a Braghu program?",
//       answer: "It depends on the track. Our foundation tracks are open to complete beginners — you need curiosity and the willingness to put in the work. Advanced tracks assume you already know the basics of your chosen domain. We'll be clear about prerequisites when you pick your track so there are no surprises.",
//     },
//   ],
//   [
//     {
//       category: "Learning",
//       question: "How is this different from watching YouTube tutorials or buying an online course?",
//       answer: "Tutorials give you information. Braghu gives you structured accountability. Every week has a defined project milestone with a mentor reviewing your output. You don't move forward until the work is done. That's the difference between consuming knowledge and actually building skill.",
//     },
//     {
//       category: "Learning",
//       question: "How much time do I need to commit each week?",
//       answer: "Most learners spend 10–15 hours per week on their track. The work is self-paced within weekly milestones, so you can spread it across mornings, evenings, or weekends — whatever fits your schedule. The commitment you put in directly determines the quality of the portfolio you walk away with.",
//     },
//   ],
//   [
//     {
//       category: "Learning",
//       question: "What does mentorship actually look like — is it just a chat group?",
//       answer: "No. Mentors at Braghu review your submitted project work and give specific, actionable feedback on your code, design decisions, or data outputs. It's not a community forum where questions get lost. Your work gets eyes on it from someone actively working in the industry.",
//     },
//     {
//       category: "Outcomes",
//       question: "What happens after I complete the program?",
//       answer: "You leave with a portfolio of real project work on GitHub, a completion credential tied to your output, and the ability to walk through your decisions in any technical interview. We also offer placement guidance — resume review, LinkedIn optimization, and mock interviews — to help you put your work in front of the right people.",
//     },
//   ],
//   [
//     {
//       category: "Tracks",
//       question: "How do I choose the right track for my career goals?",
//       answer: "Start with what kind of work you want to do daily — building products, working with data, designing experiences, or writing code that scales. If you're unsure, reach out before enrolling. We'd rather help you pick the right track than have you switch halfway through.",
//     },
//     {
//       category: "Support",
//       question: "What if I get stuck on a project and need help?",
//       answer: "You're never stuck alone. Each track has async mentor support for technical blockers, plus a peer community of learners working on similar projects. If you're truly blocked, mentors will help you break down the problem and point you toward the right resources — but they won't write the code for you.",
//     },
//   ],
// ];

// const ChevronIcon = ({ open }) => (
//   <svg
//     width="20"
//     height="20"
//     viewBox="0 0 24 24"
//     fill="none"
//     xmlns="http://www.w3.org/2000/svg"
//     style={{
//       transform: open ? "rotate(180deg)" : "rotate(0deg)",
//       transition: "transform 0.3s ease",
//     }}
//   >
//     <path
//       d="M6 9l6 6 6-6"
//       stroke="#fff"
//       strokeWidth="2"
//       strokeLinecap="round"
//       strokeLinejoin="round"
//     />
//   </svg>
// );

// const BackArrowIcon = () => (
//   <svg
//     width="18"
//     height="18"
//     viewBox="0 0 24 24"
//     fill="none"
//     xmlns="http://www.w3.org/2000/svg"
//   >
//     <path
//       d="M19 12H5M5 12L12 19M5 12L12 5"
//       stroke="currentColor"
//       strokeWidth="2"
//       strokeLinecap="round"
//       strokeLinejoin="round"
//     />
//   </svg>
// );

// const FaqItem = ({ item, index, isOpen, onClick }) => (
//   <div
//     className={`w-full rounded-2xl border overflow-hidden transition-all duration-300 self-start ${
//       isOpen
//         ? "border-[rgba(238,136,86,0.5)] bg-white/[0.1]"
//         : "border-[rgba(171,171,171,0.3)] bg-white/[0.05]"
//     }`}
//   >
//     <button
//       onClick={onClick}
//       className="w-full flex items-center gap-4 sm:gap-5 px-4 sm:px-6 py-4 sm:py-5 text-left"
//     >
//       <span
//         className={`shrink-0 w-8 h-8 sm:w-9 sm:h-9 rounded-full flex items-center justify-center font-nunito font-bold text-[13px] sm:text-[14px] transition-colors duration-300 ${
//           isOpen ? "bg-[#EE8856] text-[#030E41]" : "bg-white/10 text-white/70"
//         }`}
//       >
//         {String(index + 1).padStart(2, "0")}
//       </span>
//       <span className="flex-1 font-nunito font-semibold text-white text-[14px] sm:text-[15px] leading-snug">
//         {item.question}
//       </span>
//       <span className="shrink-0">
//         <ChevronIcon open={isOpen} />
//       </span>
//     </button>
//     <div
//       className="grid transition-all duration-300 ease-in-out"
//       style={{ gridTemplateRows: isOpen ? "1fr" : "0fr" }}
//     >
//       <div className="overflow-hidden">
//         <p className="font-nunito text-[#D1D1D1] text-[13px] sm:text-[14px] leading-relaxed pl-12 sm:pl-[56px] pr-4 sm:pr-6 pb-4 sm:pb-6">
//           {item.answer}
//         </p>
//       </div>
//     </div>
//   </div>
// );

// export default function FaqSection() {
//   const [openIndex, setOpenIndex] = useState({ row: -1, col: -1 });

//   const handleToggle = (row, col) => {
//     if (openIndex.row === row && openIndex.col === col) {
//       setOpenIndex({ row: -1, col: -1 });
//     } else {
//       setOpenIndex({ row, col });
//     }
//   };

//   return (
//     <section className="relative w-full min-h-[900px] overflow-hidden bg-[linear-gradient(180deg,#020E2B_0%,#1C2589_100%)] py-16 sm:py-20 lg:py-28">
//       {/* Blob 1 - orange/red glow, TOP-right */}
//       <div
//         className="absolute pointer-events-none"
//         style={{
//           width: "900px",
//           height: "1000px",
//           right: "-250px",
//           top: "-400px",
//           background: "linear-gradient(265deg, #8F3439 0%, #04142B 100%)",
//           filter: "blur(80px)",
//           opacity: "0.9",
//         }}
//         aria-hidden="true"
//       />

//       {/* Blob 2 - diagonal red-orange streak, BOTTOM-left */}
//       <div
//         className="absolute pointer-events-none"
//         style={{
//           width: "700px",
//           height: "1200px",
//           bottom: "-500px",
//           left: "-250px",
//           transform: "rotate(-12.496deg)",
//           background: "linear-gradient(188deg, #B9291D 0%, #EE8856 100%)",
//           filter: "blur(80px)",
//           opacity: "0.85",
//         }}
//         aria-hidden="true"
//       />

//       {/* Blob 3 - #8F3439 glow, BOTTOM-left corner */}
//       <div
//         className="absolute pointer-events-none"
//         style={{
//           width: "800px",
//           height: "1000px",
//           left: "-300px",
//           bottom: "400px",
//           background: "linear-gradient(265deg, #8F3439 0%, #04142B 100%)",
//           filter: "blur(80px)",
//           opacity: "0.9",
//         }}
//         aria-hidden="true"
//       />

//       {/* Blob 4 - purple glow, TOP-left */}
//       <div
//         className="absolute pointer-events-none"
//         style={{
//           width: "600px",
//           height: "800px",
//           left: "-200px",
//           top: "-200px",
//           background: "linear-gradient(135deg, #9747FF 0%, #1C2589 100%)",
//           filter: "blur(90px)",
//           opacity: "0.7",
//         }}
//         aria-hidden="true"
//       />

//       {/* Content */}
//       <div className="relative z-10 w-full max-w-[1200px] mx-auto px-4 sm:px-6">
        
//         {/* Back Button Navigation */}
//         {/* <div className="mb-8"> */}
//           {/* Replace with <Link to="/"> if using React Router */}
//           {/* <a
//             href="/"
//             className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-[rgba(171,171,171,0.3)] bg-white/[0.05] text-white/80 hover:text-white hover:bg-white/[0.1] hover:border-[#EE8856] transition-all duration-300 font-nunito text-[14px]"
//           >
//             <BackArrowIcon />
//             <span>Back to Home</span>
//           </a>
//         </div> */}

//         {/* Header */}
//         <div className="text-center mb-10 sm:mb-14">
//           <span className="inline-block font-nunito font-semibold text-[13px] sm:text-[16px] tracking-[0.15em] uppercase text-[#EE8856] mb-3 sm:mb-4 ">
//             Got questions?
//           </span>
//           <h2 className="font-museo font-normal text-white text-[26px] sm:text-[40px] lg:text-[56px] leading-tight font-[MuseoModerno]">
//             Frequently Asked Questions
//           </h2>
//           <p className="font-nunito text-white/70 text-[14px] sm:text-[17px] mt-2 sm:mt-3 px-2 ">
//             The answers our community asks for most.
//           </p>
//         </div>

//         {/* FAQ list - row by row, 2 per row, FLEX with align-start */}
//         <div className="flex flex-col gap-4 sm:gap-6">
//           {faqData.map((row, rowIndex) => (
//             <div key={rowIndex} className="flex flex-col md:flex-row gap-4 sm:gap-6 items-start">
//               {row.map((item, colIndex) => {
//                 const globalIndex = rowIndex * 2 + colIndex;
//                 const isOpen = openIndex.row === rowIndex && openIndex.col === colIndex;
//                 return (
//                   <FaqItem
//                     key={globalIndex}
//                     item={item}
//                     index={globalIndex}
//                     isOpen={isOpen}
//                     onClick={() => handleToggle(rowIndex, colIndex)}
//                   />
//                 );
//               })}
//             </div>
//           ))}
//         </div>
//       </div>
//     </section>
//   );
// }


import { useState } from "react";

const faqData = [
  [
    {
      category: "Programs",
      question: "What kind of projects will I actually build during the program?",
      answer: "Every track is built around real deliverables — not toy examples. Depending on your track, you'll build fully deployed web applications, live data pipelines, published mobile apps, or complete product design systems. By the end, you have a GitHub portfolio and working projects you can walk through in any interview.",
    },
    {
      category: "Programs",
      question: "Do I need prior experience to join a Braghu program?",
      answer: "It depends on the track. Our foundation tracks are open to complete beginners — you need curiosity and the willingness to put in the work. Advanced tracks assume you already know the basics of your chosen domain. We'll be clear about prerequisites when you pick your track so there are no surprises.",
    },
  ],
  [
    {
      category: "Learning",
      question: "How is this different from watching YouTube tutorials or buying an online course?",
      answer: "Tutorials give you information. Braghu gives you structured accountability. Every week has a defined project milestone with a mentor reviewing your output. You don't move forward until the work is done. That's the difference between consuming knowledge and actually building skill.",
    },
    {
      category: "Learning",
      question: "How much time do I need to commit each week?",
      answer: "Most learners spend 10–15 hours per week on their track. The work is self-paced within weekly milestones, so you can spread it across mornings, evenings, or weekends — whatever fits your schedule. The commitment you put in directly determines the quality of the portfolio you walk away with.",
    },
  ],
  [
    {
      category: "Learning",
      question: "What does mentorship actually look like — is it just a chat group?",
      answer: "No. Mentors at Braghu review your submitted project work and give specific, actionable feedback on your code, design decisions, or data outputs. It's not a community forum where questions get lost. Your work gets eyes on it from someone actively working in the industry.",
    },
    {
      category: "Outcomes",
      question: "What happens after I complete the program?",
      answer: "You leave with a portfolio of real project work on GitHub, a completion credential tied to your output, and the ability to walk through your decisions in any technical interview. We also offer placement guidance — resume review, LinkedIn optimization, and mock interviews — to help you put your work in front of the right people.",
    },
  ],
  [
    {
      category: "Tracks",
      question: "How do I choose the right track for my career goals?",
      answer: "Start with what kind of work you want to do daily — building products, working with data, designing experiences, or writing code that scales. If you're unsure, reach out before enrolling. We'd rather help you pick the right track than have you switch halfway through.",
    },
    {
      category: "Support",
      question: "What if I get stuck on a project and need help?",
      answer: "You're never stuck alone. Each track has async mentor support for technical blockers, plus a peer community of learners working on similar projects. If you're truly blocked, mentors will help you break down the problem and point you toward the right resources — but they won't write the code for you.",
    },
  ],
];

const ChevronIcon = ({ open }) => (
  <svg
    width="20"
    height="20"
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    style={{
      transform: open ? "rotate(180deg)" : "rotate(0deg)",
      transition: "transform 0.3s ease",
    }}
  >
    <path
      d="M6 9l6 6 6-6"
      stroke="#fff"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const FaqItem = ({ item, index, isOpen, onClick }) => (
  <div
    className={`w-full rounded-2xl border overflow-hidden transition-all duration-300 self-start ${
      isOpen
        ? "border-[rgba(238,136,86,0.5)] bg-white/[0.1]"
        : "border-[rgba(171,171,171,0.3)] bg-white/[0.05]"
    }`}
  >
    <button
      onClick={onClick}
      className="w-full flex items-center gap-3.5 sm:gap-5 px-4 sm:px-6 py-4 sm:py-5 text-left cursor-pointer touch-manipulation"
    >
      <span
        className={`shrink-0 w-7 h-7 sm:w-9 sm:h-9 rounded-full flex items-center justify-center font-nunito font-bold text-xs sm:text-sm transition-colors duration-300 ${
          isOpen ? "bg-[#EE8856] text-[#030E41]" : "bg-white/10 text-white/70"
        }`}
      >
        {String(index + 1).padStart(2, "0")}
      </span>
      <span className="flex-1 font-nunito font-semibold text-white text-sm sm:text-[15px] leading-snug">
        {item.question}
      </span>
      <span className="shrink-0">
        <ChevronIcon open={isOpen} />
      </span>
    </button>
    <div
      className="grid transition-all duration-300 ease-in-out"
      style={{ gridTemplateRows: isOpen ? "1fr" : "0fr" }}
    >
      <div className="overflow-hidden">
        <p className="font-nunito text-[#D1D1D1] text-xs sm:text-sm leading-relaxed pl-11 sm:pl-[56px] pr-4 sm:pr-6 pb-4 sm:pb-6">
          {item.answer}
        </p>
      </div>
    </div>
  </div>
);

export default function FaqSection() {
  const [openIndex, setOpenIndex] = useState({ row: -1, col: -1 });

  const handleToggle = (row, col) => {
    if (openIndex.row === row && openIndex.col === col) {
      setOpenIndex({ row: -1, col: -1 });
    } else {
      setOpenIndex({ row, col });
    }
  };

  return (
    <section className="relative w-full min-h-[900px] overflow-hidden bg-[linear-gradient(180deg,#020E2B_0%,#1C2589_100%)] pt-24 sm:pt-28 lg:pt-32 pb-16 sm:pb-20 lg:pb-28">
      {/* Blob 1 - orange/red glow, TOP-right */}
      <div
        className="absolute pointer-events-none opacity-60 sm:opacity-90"
        style={{
          width: "min(900px, 120vw)",
          height: "1000px",
          right: "-250px",
          top: "-400px",
          background: "linear-gradient(265deg, #8F3439 0%, #04142B 100%)",
          filter: "blur(80px)",
        }}
        aria-hidden="true"
      />

      {/* Blob 2 - diagonal red-orange streak, BOTTOM-left */}
      <div
        className="absolute pointer-events-none opacity-60 sm:opacity-85"
        style={{
          width: "min(700px, 120vw)",
          height: "1200px",
          bottom: "-500px",
          left: "-250px",
          transform: "rotate(-12.496deg)",
          background: "linear-gradient(188deg, #B9291D 0%, #EE8856 100%)",
          filter: "blur(80px)",
        }}
        aria-hidden="true"
      />

      {/* Blob 3 - #8F3439 glow, BOTTOM-left corner */}
      <div
        className="absolute pointer-events-none opacity-60 sm:opacity-90"
        style={{
          width: "min(800px, 120vw)",
          height: "1000px",
          left: "-300px",
          bottom: "400px",
          background: "linear-gradient(265deg, #8F3439 0%, #04142B 100%)",
          filter: "blur(80px)",
        }}
        aria-hidden="true"
      />

      {/* Blob 4 - purple glow, TOP-left */}
      <div
        className="absolute pointer-events-none opacity-50 sm:opacity-70"
        style={{
          width: "min(600px, 100vw)",
          height: "800px",
          left: "-200px",
          top: "-200px",
          background: "linear-gradient(135deg, #9747FF 0%, #1C2589 100%)",
          filter: "blur(90px)",
        }}
        aria-hidden="true"
      />

      {/* Content */}
      <div className="relative z-10 w-full max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-9">
        {/* Header */}
        <div className="text-center mb-10 sm:mb-14">
          <span className="inline-block font-nunito font-semibold text-xs sm:text-base tracking-[0.15em] uppercase text-[#EE8856] mb-3 sm:mb-4">
            Got questions?
          </span>
          <h2 className="font-museo font-normal text-white text-3xl sm:text-4xl lg:text-[56px] leading-tight font-[MuseoModerno]">
            Frequently Asked Questions
          </h2>
          <p className="font-nunito text-white/70 text-sm sm:text-[17px] mt-2 sm:mt-3 px-2">
            The answers our community asks for most.
          </p>
        </div>

        {/* FAQ list - row by row, 2 per row, FLEX with align-start */}
        <div className="flex flex-col gap-4 sm:gap-6">
          {faqData.map((row, rowIndex) => (
            <div key={rowIndex} className="flex flex-col md:flex-row gap-4 sm:gap-6 items-stretch md:items-start">
              {row.map((item, colIndex) => {
                const globalIndex = rowIndex * 2 + colIndex;
                const isOpen = openIndex.row === rowIndex && openIndex.col === colIndex;
                return (
                  <div key={globalIndex} className="w-full md:w-1/2 flex">
                    <FaqItem
                      item={item}
                      index={globalIndex}
                      isOpen={isOpen}
                      onClick={() => handleToggle(rowIndex, colIndex)}
                    />
                  </div>
                );
              })}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
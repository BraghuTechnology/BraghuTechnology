// import { useState } from "react";
// import emailjs from "@emailjs/browser";

// const MailIcon = () => (
//   <svg width="18" height="18" viewBox="0 0 24 24" fill="#fff" xmlns="http://www.w3.org/2000/svg">
//     <path d="M4 4h16a2 2 0 0 1 2 2v.35l-10 6.15L2 6.35V6a2 2 0 0 1 2-2Z"/>
//     <path d="M2 8.65V18a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V8.65l-10 6.15L2 8.65Z"/>
//   </svg>
// );

// const PhoneIcon = () => (
//   <svg width="18" height="18" viewBox="0 0 24 24" fill="#fff" xmlns="http://www.w3.org/2000/svg">
//     <path d="M6.6 10.8c1.4 2.8 3.8 5.2 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1C10.6 21 3 13.4 3 4c0-.6.4-1 1-1h3.2c.6 0 1 .4 1 1 0 1.3.2 2.5.6 3.6.1.4 0 .8-.2 1.1L6.6 10.8Z"/>
//   </svg>
// );

// const PinIcon = () => (
//   <svg width="18" height="18" viewBox="0 0 24 24" fill="#fff" xmlns="http://www.w3.org/2000/svg">
//     <path fillRule="evenodd" clipRule="evenodd" d="M12 22s7-7.4 7-12.5A7 7 0 0 0 5 9.5C5 14.6 12 22 12 22Zm0-9.5a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z"/>
//   </svg>
// );

// const ContactItem = ({ icon, label, value }) => (
//   <div className="flex items-start gap-3">
//     <div className="w-10 h-10 rounded-lg bg-white/10 flex items-center justify-center shrink-0">
//       {icon}
//     </div>
//     <div>
//       <p className="font-nunito text-white font-semibold text-[16px] leading-tight">{label}</p>
//       <p className="font-nunito text-[#D1D1D1] text-[14px] mt-0.5">{value}</p>
//     </div>
//   </div>
// );

// export default function ContactSection() {
//   const [form, setForm] = useState({ name: "", email: "", message: "" });
//   const [status, setStatus] = useState("idle");

//   const handleChange = (e) => {
//     setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
//     if (status !== "idle" && status !== "sending") setStatus("idle");
//   };

//   const handleSubmit = (e) => {
//     e.preventDefault();
//     setStatus("sending");

//     const templateParams = {
//       name: form.name,
//       email: form.email,
//       message: form.message,
//       time: new Date().toLocaleString("en-IN", {
//         dateStyle: "medium",
//         timeStyle: "short",
//       }),
//     };

//     emailjs
//       .send(
//         import.meta.env.VITE_EMAILJS_SERVICE_ID,
//         import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
//         templateParams,
//         import.meta.env.VITE_EMAILJS_PUBLIC_KEY
//       )
//       .then(() => {
//         setStatus("success");
//         setForm({ name: "", email: "", message: "" });
//         setTimeout(() => setStatus("idle"), 3000);
//       })
//       .catch((error) => {
//         console.error("EmailJS error:", error);
//         setStatus("error");
//         setTimeout(() => setStatus("idle"), 3000);
//       });
//   };

//   const getButtonStyles = () => {
//     if (status === "success") return "bg-green-500";
//     if (status === "error") return "bg-red-500";
//     return "bg-white";
//   };

//   const getButtonText = () => {
//     if (status === "sending") return "Sending...";
//     if (status === "success") return "Message Sent!";
//     if (status === "error") return "Try Again";
//     return "Send Message";
//   };

//   return (
//     <section className="relative w-full min-h-[800px] lg:h-[800px] overflow-hidden bg-[linear-gradient(180deg,#020E2B_0%,#1C2589_100%)] py-16 lg:py-0" id="contactus">
//       {/* Blob 1 - orange/red glow, bottom-right */}
//       <div
//         className="absolute pointer-events-none"
//         style={{
//           width: "705px",
//           height: "817px",
//           right: "-150px",
//           bottom: "-250px",
//           background: "linear-gradient(265deg, #8F3439 0%, #04142B 100%)",
//           filter: "blur(100px)",
//         }}
//         aria-hidden="true"
//       />

//       {/* Blob 2 - diagonal red-orange streak */}
// <div
//   className="absolute pointer-events-none"
//   style={{
//     width: "574.38px",
//     height: "1060.855px",
//     top: "-150px",
//     right: "-150px",
//     transform: "rotate(12.496deg)",
//     background: "linear-gradient(188deg, #B9291D 0%, #EE8856 100%)",
//     filter: "blur(100px)",
//   }}
//   aria-hidden="true"
// />

//       {/* Giant "B" watermark - exact Figma frame: W 342px x H 587px (hidden on small screens to avoid overlap) */}
//       <div
//         className="hidden md:block absolute overflow-hidden pointer-events-none select-none"
//         style={{
//           width: "342px",
//           height: "587px",
//           left: "-100px",
//           top: "-10px",
//           transform: "rotate(-40.584deg)",
//           transformOrigin: "top left",
//         }}
//         aria-hidden="true"
//       >
//         <span
//           style={{
//             position: "absolute",
//             left: "-60px",
//             top: "-90px",
//             fontFamily: '"Work Sans", sans-serif',
//             fontSize: "500px",
//             fontStyle: "normal",
//             fontWeight: 700,
//             lineHeight: "normal",
//             background: "linear-gradient(180deg, #0E235B 28.68%, #030E41 99.73%)",
//             backgroundClip: "text",
//             WebkitBackgroundClip: "text",
//             WebkitTextFillColor: "transparent",
//           }}
//         >
//           B
//         </span>
//       </div>

//       {/* Content */}
//       <div className="relative z-10 w-full h-full max-w-[1200px] mx-auto flex flex-col lg:flex-row items-center lg:items-center justify-center lg:justify-between gap-12 lg:gap-0 px-6 lg:px-6">
//         {/* Left column - fixed 342px on desktop, fluid on mobile */}
//         <div className="w-full max-w-[420px] lg:w-[420px] flex flex-col gap-10">
//           <div className="relative lg:top-[-80px] lg:left-[10px]">
//             <h2 className="font-museo font-normal text-white text-[36px] sm:text-[48px] lg:text-[64px] leading-tight lg:leading-none lg:whitespace-nowrap text-center lg:text-left font-[MuseoModerno]">
//               GET IN TOUCH
//             </h2>
//             <p className="font-nunito text-white/70 text-[15px] sm:text-[17px] lg:text-[19px] mt-3 text-center lg:text-left">
//               Have questions? We're here to help.
//             </p>
//           </div>

//           <div className="flex flex-col gap-6 lg:gap-10 w-full max-w-[285px] mx-auto lg:mx-0">
//             <ContactItem icon={<MailIcon />} label="Email" value="braghutechnology@gmail.com" />
//             <ContactItem icon={<PhoneIcon />} label="Phone" value="+91 9322209360" />
//             <ContactItem icon={<PinIcon />} label="Location" value="Maharashtra, India" />
//           </div>
//         </div>

//         {/* Form - fixed 550px on desktop, fluid on mobile */}
//         <form
//           onSubmit={handleSubmit}
//           className="w-full max-w-[550px] lg:w-[550px] flex flex-col gap-5 lg:gap-[26px] p-5 rounded-xl border border-[rgba(171,171,171,0.3)] bg-white/10"
//         >
//           <input
//             type="text"
//             name="name"
//             placeholder="Your Name"
//             value={form.name}
//             onChange={handleChange}
//             required
//             className="w-full bg-white/10 border border-white/20 rounded-lg px-4 py-3 text-white placeholder-white/60 font-nunito text-[15px] outline-none transition-colors duration-200 hover:border-white/40 focus:border-white/60"
//           />
//           <input
//             type="email"
//             name="email"
//             placeholder="Your Email"
//             value={form.email}
//             onChange={handleChange}
//             required
//             className="w-full bg-white/10 border border-white/20 rounded-lg px-4 py-3 text-white placeholder-white/60 font-nunito text-[15px] outline-none transition-colors duration-200 hover:border-white/40 focus:border-white/60"
//           />
//           <textarea
//             name="message"
//             placeholder="Your Message"
//             rows={5}
//             value={form.message}
//             onChange={handleChange}
//             required
//             className="w-full bg-white/10 border border-white/20 rounded-lg px-4 py-3 text-white placeholder-white/60 font-nunito text-[15px] outline-none resize-none transition-colors duration-200 hover:border-white/40 focus:border-white/60"
//           />
//           <button
//             type="submit"
//             disabled={status === "sending"}
//             className={`w-full py-4 rounded-full transition-all duration-300 hover:scale-[1.02] hover:shadow-[0_0_20px_rgba(255,255,255,0.3)] disabled:cursor-not-allowed ${getButtonStyles()}`}
//           >
//             <span
//               className={`font-nunito font-bold text-[16px] ${
//                 status === "success" || status === "error"
//                   ? "text-[#0E235B]"
//                   : "bg-gradient-to-b from-[#0E235B] to-[#030E41] bg-clip-text text-transparent"
//               }`}
//             >
//               {getButtonText()}
//             </span>
//           </button>
//         </form>
//       </div>
//     </section>
//   );
// }




import { useState } from "react";
import emailjs from "@emailjs/browser";

const MailIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="#fff" xmlns="http://www.w3.org/2000/svg">
    <path d="M4 4h16a2 2 0 0 1 2 2v.35l-10 6.15L2 6.35V6a2 2 0 0 1 2-2Z"/>
    <path d="M2 8.65V18a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V8.65l-10 6.15L2 8.65Z"/>
  </svg>
);

const PhoneIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="#fff" xmlns="http://www.w3.org/2000/svg">
    <path d="M6.6 10.8c1.4 2.8 3.8 5.2 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1C10.6 21 3 13.4 3 4c0-.6.4-1 1-1h3.2c.6 0 1 .4 1 1 0 1.3.2 2.5.6 3.6.1.4 0 .8-.2 1.1L6.6 10.8Z"/>
  </svg>
);

const PinIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="#fff" xmlns="http://www.w3.org/2000/svg">
    <path fillRule="evenodd" clipRule="evenodd" d="M12 22s7-7.4 7-12.5A7 7 0 0 0 5 9.5C5 14.6 12 22 12 22Zm0-9.5a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z"/>
  </svg>
);

const ContactItem = ({ icon, label, value }) => (
  <div className="flex items-start gap-3">
    <div className="w-10 h-10 rounded-lg bg-white/10 flex items-center justify-center shrink-0">
      {icon}
    </div>
    <div>
      <p className="font-nunito text-white font-semibold text-[16px] leading-tight">{label}</p>
      <p className="font-nunito text-[#D1D1D1] text-[14px] mt-0.5">{value}</p>
    </div>
  </div>
);

export default function ContactSection() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState("idle");

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    if (status !== "idle" && status !== "sending") setStatus("idle");
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setStatus("sending");

    const templateParams = {
      name: form.name,
      email: form.email,
      message: form.message,
      time: new Date().toLocaleString("en-IN", {
        dateStyle: "medium",
        timeStyle: "short",
      }),
    };

    emailjs
      .send(
        import.meta.env.VITE_EMAILJS_SERVICE_ID,
        import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
        templateParams,
        import.meta.env.VITE_EMAILJS_PUBLIC_KEY
      )
      .then(() => {
        setStatus("success");
        setForm({ name: "", email: "", message: "" });
        setTimeout(() => setStatus("idle"), 3000);
      })
      .catch((error) => {
        console.error("EmailJS error:", error);
        setStatus("error");
        setTimeout(() => setStatus("idle"), 3000);
      });
  };

  const getButtonStyles = () => {
    if (status === "success") return "bg-green-500";
    if (status === "error") return "bg-red-500";
    return "bg-white";
  };

  const getButtonText = () => {
    if (status === "sending") return "Sending...";
    if (status === "success") return "Message Sent!";
    if (status === "error") return "Try Again";
    return "Send Message";
  };

  return (
    <section className="relative w-full min-h-[800px] lg:h-[800px] overflow-hidden bg-[linear-gradient(180deg,#020E2B_0%,#1C2589_100%)] py-16 lg:py-0" id="contactus">
{/* Blob 1 - orange/red glow, bottom-right */}
      <div
        className="absolute pointer-events-none w-[480px] h-[900px] -right-28 -bottom-40 lg:w-[705px] lg:h-[817px] lg:right-[-150px] lg:bottom-[-250px]"
        style={{
          background: "linear-gradient(265deg, #8F3439 0%, #04142B 100%)",
          filter: "blur(100px)",
        }}
        aria-hidden="true"
      />

      {/* Blob 2 - diagonal red-orange streak */}
      <div
        className="absolute pointer-events-none w-[420px] h-[1300px] -top-28 -right-24 rotate-[12deg] lg:w-[574.38px] lg:h-[1060.855px] lg:top-[-150px] lg:right-[-150px] lg:rotate-[12.496deg]"
        style={{
          background: "linear-gradient(188deg, #B9291D 0%, #EE8856 100%)",
          filter: "blur(100px)",
        }}
        aria-hidden="true"
      />

      {/* Giant "B" watermark - exact Figma frame: W 342px x H 587px (hidden on small screens to avoid overlap) */}
      <div
        className="hidden md:block absolute overflow-hidden pointer-events-none select-none"
        style={{
          width: "342px",
          height: "587px",
          left: "-100px",
          top: "-10px",
          transform: "rotate(-40.584deg)",
          transformOrigin: "top left",
        }}
        aria-hidden="true"
      >
        <span
          style={{
            position: "absolute",
            left: "-60px",
            top: "-90px",
            fontFamily: '"Work Sans", sans-serif',
            fontSize: "500px",
            fontStyle: "normal",
            fontWeight: 700,
            lineHeight: "normal",
            background: "linear-gradient(180deg, #0E235B 28.68%, #030E41 99.73%)",
            backgroundClip: "text",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
          }}
        >
          B
        </span>
      </div>

      {/* Content */}
      <div className="relative z-10 w-full h-full max-w-[1200px] mx-auto flex flex-col lg:flex-row items-center lg:items-center justify-center lg:justify-between gap-12 lg:gap-0 px-6 lg:px-6">
        {/* Left column - fixed 342px on desktop, fluid on mobile */}
        <div className="w-full max-w-[420px] lg:w-[420px] flex flex-col gap-10">
          <div className="relative lg:top-[-80px] lg:left-[10px]">
            <h2 className="font-museo font-normal text-white text-[38px] sm:text-[48px] lg:text-[64px] leading-tight lg:leading-none lg:whitespace-nowrap text-center lg:text-left">
              GET IN TOUCH
            </h2>
            <p className="font-nunito text-white/70 text-[15px] sm:text-[17px] lg:text-[19px] mt-3 text-center lg:text-left">
              Have questions? We're here to help.
            </p>
          </div>

          <div className="flex flex-col gap-6 lg:gap-10 w-full max-w-[285px] mx-auto lg:mx-0">
            <ContactItem icon={<MailIcon />} label="Email" value="braghutechnology@gmail.com" />
            <ContactItem icon={<PhoneIcon />} label="Phone" value="+91 9322209360" />
            <ContactItem icon={<PinIcon />} label="Location" value="Maharashtra, India" />
          </div>
        </div>

        {/* Form - fixed 550px on desktop, fluid on mobile */}
        <form
          onSubmit={handleSubmit}
          className="w-full max-w-[550px] lg:w-[550px] flex flex-col gap-5 lg:gap-[26px] p-5 rounded-xl border border-[rgba(171,171,171,0.3)] bg-white/10"
        >
          <input
            type="text"
            name="name"
            placeholder="Your Name"
            value={form.name}
            onChange={handleChange}
            required
            className="w-full bg-white/10 border border-white/20 rounded-lg px-4 py-3 text-white placeholder-white/60 font-nunito text-[15px] outline-none transition-colors duration-200 hover:border-white/40 focus:border-white/60"
          />
          <input
            type="email"
            name="email"
            placeholder="Your Email"
            value={form.email}
            onChange={handleChange}
            required
            className="w-full bg-white/10 border border-white/20 rounded-lg px-4 py-3 text-white placeholder-white/60 font-nunito text-[15px] outline-none transition-colors duration-200 hover:border-white/40 focus:border-white/60"
          />
          <textarea
            name="message"
            placeholder="Your Message"
            rows={5}
            value={form.message}
            onChange={handleChange}
            required
            className="w-full bg-white/10 border border-white/20 rounded-lg px-4 py-3 text-white placeholder-white/60 font-nunito text-[15px] outline-none resize-none transition-colors duration-200 hover:border-white/40 focus:border-white/60"
          />
          <button
            type="submit"
            disabled={status === "sending"}
            className={`group relative w-full py-4 rounded-full overflow-hidden transition-all duration-300 hover:scale-[1.02] hover:shadow-[0_0_20px_rgba(255,255,255,0.3)] disabled:cursor-not-allowed disabled:hover:scale-100 ${getButtonStyles()}`}
          >
            <div className="absolute inset-0 transition-[clip-path] duration-700 ease-out [clip-path:circle(0%_at_0%_50%)] group-hover:[clip-path:circle(150%_at_0%_50%)] group-active:[clip-path:circle(150%_at_0%_50%)] bg-gradient-to-r from-[#6d28d9] to-[#9333ea]" />
            <span
              className={`relative z-10 font-nunito font-bold text-[16px] transition-colors duration-300 ${
                status === "success" || status === "error"
                  ? "text-[#0E235B]"
                  : "bg-gradient-to-b from-[#0E235B] to-[#030E41] bg-clip-text text-transparent group-hover:text-white group-hover:bg-none"
              }`}
            >
              {getButtonText()}
            </span>
          </button>
        </form>
      </div>
    </section>
  );
}
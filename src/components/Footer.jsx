
// const Footer = () => {
//   return (
//     <footer className="w-full bg-gradient-to-b from-[#0f0c29] via-[#1e1635] to-[#0a0818] border-t border-white/5">
//       <div className="max-w-7xl mx-auto px-6 py-14">

//         {/* Main Footer Grid */}
//         <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">

//           {/* Brand Column */}
//           <div className="space-y-5">
//             {/* Logo */}
//             <div className="flex items-center gap-2.5">
//               <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-purple-500 to-indigo-600 flex items-center justify-center shadow-lg shadow-purple-500/20">
//                 <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                   <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
//                 </svg>
//               </div>
//               <span className="text-white font-bold text-xl tracking-tight">BRAGHU</span>
//             </div>

//             {/* Contact Info */}
//             <div className="space-y-3">
//               <a href="mailto:support@innovexis.in" className="flex items-center gap-3 text-white/50 hover:text-purple-300 transition-colors text-sm group">
//                 <div className="w-8 h-8 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center group-hover:border-purple-500/30 group-hover:bg-purple-500/10 transition-all">
//                   <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                     <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
//                   </svg>
//                 </div>
//                 support@braghu.in
//               </a>
//               <a href="tel:+919673343190" className="flex items-center gap-3 text-white/50 hover:text-purple-300 transition-colors text-sm group">
//                 <div className="w-8 h-8 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center group-hover:border-purple-500/30 group-hover:bg-purple-500/10 transition-all">
//                   <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                     <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
//                   </svg>
//                 </div>
//                 +91 93222 09360
//               </a>
//             </div>

//             {/* Social Icons */}
//             <div className="flex items-center gap-3">
//               <a href="#" className="w-9 h-9 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-white/50 hover:text-white hover:bg-purple-500/20 hover:border-purple-500/30 transition-all">
//                 <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
//                   <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
//                 </svg>
//               </a>
//               <a href="#" className="w-9 h-9 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-white/50 hover:text-white hover:bg-purple-500/20 hover:border-purple-500/30 transition-all">
//                 <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
//                   <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/>
//                 </svg>
//               </a>
//             </div>
//           </div>

//           {/* Company Column */}
//           <div>
//             <h4 className="text-white font-semibold text-sm mb-5 tracking-wide">Company</h4>
//             <div className="h-px w-12 bg-gradient-to-r from-purple-500 to-transparent mb-5"></div>
//             <ul className="space-y-3">
//               {['About us', 'Privacy policy', 'Refund policy'].map((item) => (
//                 <li key={item}>
//                   <a href="#" className="text-white/50 hover:text-purple-300 transition-colors text-sm flex items-center gap-2 group">
//                     <span className="w-1 h-1 rounded-full bg-purple-500/40 group-hover:bg-purple-400 transition-colors"></span>
//                     {item}
//                   </a>
//                 </li>
//               ))}
//             </ul>
//           </div>

//           {/* Support Column */}
//           <div>
//             <h4 className="text-white font-semibold text-sm mb-5 tracking-wide">Support</h4>
//             <div className="h-px w-12 bg-gradient-to-r from-purple-500 to-transparent mb-5"></div>
//             <ul className="space-y-3">
//               {['Contact us', 'Terms and conditions'].map((item) => (
//                 <li key={item}>
//                   <a href="#" className="text-white/50 hover:text-purple-300 transition-colors text-sm flex items-center gap-2 group">
//                     <span className="w-1 h-1 rounded-full bg-purple-500/40 group-hover:bg-purple-400 transition-colors"></span>
//                     {item}
//                   </a>
//                 </li>
//               ))}
//             </ul>
//           </div>

//           {/* Internship Domains Column */}
//           <div>
//             <h4 className="text-white font-semibold text-sm mb-5 tracking-wide">Internship Domains</h4>
//             <div className="h-px w-12 bg-gradient-to-r from-purple-500 to-transparent mb-5"></div>
//             <ul className="space-y-3">
//               {['Full Stack Development', 'Data Science', 'Data Analytics', 'Python Development', 'Java Development'].map((item) => (
//                 <li key={item}>
//                   <a href="#" className="text-white/50 hover:text-purple-300 transition-colors text-sm flex items-center gap-2 group">
//                     <span className="w-1 h-1 rounded-full bg-purple-500/40 group-hover:bg-purple-400 transition-colors"></span>
//                     {item}
//                   </a>
//                 </li>
//               ))}
//             </ul>
//           </div>
//         </div>

//         {/* Bottom Bar */}
//         <div className="mt-12 pt-6 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4">
//           <p className="text-white/30 text-xs">
//             &copy; {new Date().getFullYear()} Braghu. All rights reserved.
//           </p>
//           <div className="flex items-center gap-1.5 text-white/20 text-xs">
//             <span>Made with</span>
//             <svg className="w-3.5 h-3.5 text-purple-500/60" fill="currentColor" viewBox="0 0 24 24">
//               <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
//             </svg>
//             <span>for learners</span>
//           </div>
//         </div>
//       </div>
//     </footer>
//   );
// };

// export default Footer;



// import NALogo from '/public/logo/logo1.png';

// const Footer = () => {
//   return (
//     <footer className="bg-[#1a1f2e] text-gray-400 py-14 px-6">
//       <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-8">

//         {/* Brand Section */}
//         <div className="space-y-5">
//           <div className="flex items-center gap-3">
//             <img src={NALogo} alt="NA Logo" className="w-12 h-12 object-contain" />
//             <h2 className="text-white text-xl font-bold tracking-wide">Nanda Aluminium</h2>
//           </div>
//           <p className="text-sm text-gray-500 leading-relaxed max-w-xs">
//             Leading provider of premium aluminium and glass solutions for residential and commercial projects. Quality craftsmanship, innovative designs, and exceptional service.
//           </p>
//         </div>

//         {/* Quick Links */}
//         <div className="space-y-5">
//           <h3 className="text-white text-lg font-bold tracking-wide">Quick Links</h3>
//           <ul className="space-y-4">
//             <li>
//               <a 
//                 href="#home" 
//                 className="text-red-500 hover:text-red-400 transition-colors duration-200 text-sm font-medium"
//               >
//                 Home
//               </a>
//             </li>
//             <li>
//               <a 
//                 href="#about" 
//                 className="text-gray-500 hover:text-white transition-colors duration-200 text-sm"
//               >
//                 About Us
//               </a>
//             </li>
//             <li>
//               <a 
//                 href="#contact" 
//                 className="text-gray-500 hover:text-white transition-colors duration-200 text-sm"
//               >
//                 Contact Us
//               </a>
//             </li>
//           </ul>
//         </div>

//         {/* Contact Info */}
//         <div className="space-y-5">
//           <h3 className="text-white text-lg font-bold tracking-wide">Contact Info</h3>
//           <ul className="space-y-4">
//             <li className="flex items-start gap-3">
//               <svg className="w-4 h-4 text-gray-500 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
//                 <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z" />
//               </svg>
//               <div className="text-sm text-gray-500 space-y-1">
//                 <p>+91 9890399884</p>
//                 <p>+91 8237399884</p>
//               </div>
//             </li>
//             <li className="flex items-start gap-3">
//               <svg className="w-4 h-4 text-gray-500 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
//                 <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75" />
//               </svg>
//               <span className="text-sm text-gray-500">alu4nanda@gmail.com</span>
//             </li>
//             <li className="flex items-start gap-3">
//               <svg className="w-4 h-4 text-gray-500 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
//                 <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
//                 <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
//               </svg>
//               <span className="text-sm text-gray-500 leading-relaxed">
//                 2125/1, Shri Datt Krupa<br />
//                 Apartment, Mandlik Galli, near<br />
//                 Turbat, Mangalwar Peth,<br />
//                 Kolhapur 416012
//               </span>
//             </li>
//           </ul>
//         </div>
//       </div>

//       {/* Bottom Bar */}
//       <div className="max-w-6xl mx-auto mt-14 pt-6">
//         <p className="text-center text-xs text-gray-600">
//           2026 Nanda Aluminium. All rights reserved. Crafted with precision and quality.
//         </p>
//       </div>
//     </footer>
//   );
// };

// export default Footer;

export default function Footer() {
  return (
    <footer 
      className="w-full bg-[#070b19] text-gray-300 py-16 px-6 md:px-16 font-sans border-t border-blue-950 relative bg-cover bg-center"
      style={{ backgroundImage: "url('/footer/footer-bg.jpg')" }}
    >
      {/* Optional dark overlay to ensure text remains readable over the background image */}
      <div className="absolute inset-0 bg-[#070b19]/90 z-0"></div>

      <div className="relative z-10 max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-12 items-start">
        
        {/* Column 1: Custom Logo & Description */}
        <div className="space-y-4">
          <div className="flex items-center gap-3">
            {/* Logo Icon */}
            <div className="relative h-14 w-14 flex items-center justify-center shrink-0">
              <img
                src="/logo/logo1.png"
                alt="Logo icon"
                className="w-[70px] h-[60px] md:w-[85px] md:h-[75px] object-contain drop-shadow-2xl"
              />
            </div>

            {/* Logo Text & Sub-bar */}
            <div className="flex flex-col justify-center">
              <img
                src="/logo/logo4.png"
                alt="Nanda Aluminium"
                className="w-[140px] h-[24px] md:w-[180px] md:h-[32px] object-contain"
              />
              <img
                src="/logo/logo3.png"
                alt="Sub-bar"
                className="w-[135px] h-[5px] md:w-[175px] md:h-[7px] object-contain mt-1"
              />
            </div>
          </div>

          <p className="text-gray-400 text-sm leading-relaxed max-w-sm pt-2">
Challenging industry standards with smart, custom aluminium and glass solutions. As a dynamic startup, we combine agile innovation with meticulous craftsmanship to bring your architectural visions to life.          </p>
        </div>

        {/* Column 2: Quick Links */}
        <div className="space-y-4 md:pl-8">
          <h3 className="text-white font-bold text-lg tracking-wide">Quick Links</h3>
          <ul className="space-y-3 text-sm">
            <li>
              <a href="/#home" className="text-orange-500 hover:text-orange-400 transition-colors font-medium">Home</a>
            </li>
            <li>
              <a href="#about" className="text-gray-400 hover:text-white transition-colors">About Us</a>
            </li>
            <li>
              <a href="#contactus" className="text-gray-400 hover:text-white transition-colors">Contact Us</a>
            </li>
             <li>
              <a href="/faq" className="text-gray-400 hover:text-white transition-colors">FAQ</a>
            </li>
          </ul>
        </div>

        {/* Column 3: Contact Info */}
        <div className="space-y-4">
          <h3 className="text-white font-bold text-lg tracking-wide">Contact Info</h3>
          <div className="space-y-3 text-sm text-gray-400">
            {/* Phone Numbers */}
            <div className="flex items-start space-x-3">
              <svg className="w-5 h-5 text-gray-400 mt-0.5 shrink-0" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
              </svg>
              <div>
                <p>+91 9890399884</p>
                <p>+91 8237399884</p>
              </div>
            </div>
            
            {/* Email */}
            <div className="flex items-center space-x-3">
              <svg className="w-5 h-5 text-gray-400 shrink-0" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
              <span>braghutechnology@gmail.com</span>
            </div>

            {/* Address */}
            <div className="flex items-start space-x-3">
              <svg className="w-5 h-5 text-gray-400 mt-0.5 shrink-0" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
              <span>Satara, Maharashtra</span>
            </div>
          </div>
        </div>

      </div>

      {/* Bottom Copyright Bar */}
      <div className="relative z-10 max-w-7xl mx-auto mt-16 pt-6 border-t border-gray text-center text-md text-gray-500">
        2026 BraghuTechnology. All rights reserved.
      </div>
    </footer>
  );
}
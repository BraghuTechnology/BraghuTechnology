// export default function Footer() {
//   return (
//     <footer
//       className="w-full bg-[#070b19] text-gray-300 py-16 px-6 md:px-16 font-sans border-t border-blue-950 relative bg-cover bg-center"
//       style={{ backgroundImage: "url('/footer/footer-bg.jpg')" }}
//     >
//       {/* Optional dark overlay to ensure text remains readable over the background image */}
//       <div className="absolute inset-0 bg-[#070b19]/90 z-0"></div>

//       <div className="relative z-10 max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12 items-start">
//         {/* Column 1: Custom Logo & Description */}
//         <div className="space-y-4">
//           <div className="flex items-center gap-3">
//             {/* Logo Icon */}
//             <div className="relative h-14 w-14 flex items-center justify-center shrink-0">
//               <img
//                 src="/logo/logo1.png"
//                 alt="Logo icon"
//                 className="w-[70px] h-[60px] md:w-[85px] md:h-[75px] object-contain drop-shadow-2xl"
//               />
//             </div>

//             {/* Logo Text & Sub-bar */}
//             <div className="flex flex-col justify-center">
//               <img
//                 src="/logo/logo2.png"
//                 alt="braghu technology"
//                 className="w-[140px] h-[24px] md:w-[180px] md:h-[32px] object-contain"
//               />
//               <img
//                 src="/logo/logo3.png"
//                 alt="Sub-bar"
//                 className="w-[135px] h-[5px] md:w-[175px] md:h-[7px] object-contain mt-1"
//               />
//             </div>
//           </div>

//           <p className="text-gray-400 text-sm leading-relaxed max-w-sm pt-2">
//             Challenging industry standards with smart, custom aluminium and
//             glass solutions. As a dynamic startup, we combine agile innovation
//             with meticulous craftsmanship to bring your architectural visions to
//             life.{" "}
//           </p>
//         </div>

//         {/* Column 2: Quick Links */}
//         <div className="space-y-4 md:pl-8">
//           <h3 className="text-white font-bold text-lg tracking-wide">
//             Quick Links
//           </h3>
//           <ul className="space-y-3 text-sm">
//             <li>
//               <a
//                 href="/#home"
//                 className="text-orange-500 hover:text-orange-400 transition-colors font-medium"
//               >
//                 Home
//               </a>
//             </li>
//             <li>
//               <a
//                 href="#about"
//                 className="text-gray-400 hover:text-white transition-colors"
//               >
//                 About Us
//               </a>
//             </li>
//             <li>
//               <a
//                 href="#contactus"
//                 className="text-gray-400 hover:text-white transition-colors"
//               >
//                 Contact Us
//               </a>
//             </li>
//             <li>
//               <a
//                 href="/faq"
//                 className="text-gray-400 hover:text-white transition-colors"
//               >
//                 FAQ
//               </a>
//             </li>
//           </ul>
//         </div>

//          {/* Column 2: Quick Links */}
//         <div className="space-y-4 md:pl-8">
//           <h3 className="text-white font-bold text-lg tracking-wide">
//             Quick Links
//           </h3>
//           <ul className="space-y-3 text-sm">
//             <li>
//               <a
//                 href="/#home"
//                 className="text-orange-500 hover:text-orange-400 transition-colors font-medium"
//               >
//                 Home
//               </a>
//             </li>
//             <li>
//               <a
//                 href="#about"
//                 className="text-gray-400 hover:text-white transition-colors"
//               >
//                 About Us
//               </a>
//             </li>
//             <li>
//               <a
//                 href="#contactus"
//                 className="text-gray-400 hover:text-white transition-colors"
//               >
//                 Contact Us
//               </a>
//             </li>
//             <li>
//               <a
//                 href="/faq"
//                 className="text-gray-400 hover:text-white transition-colors"
//               >
//                 FAQ
//               </a>
//             </li>
//           </ul>
//         </div>

//         {/* Column 3: Contact Info & Social Links */}
//         <div className="space-y-4">
//           <h3 className="text-white font-bold text-lg tracking-wide">
//             Contact Info
//           </h3>
//           <div className="space-y-3 text-sm text-gray-400">
//             {/* Email */}
//             <div className="flex items-center space-x-3">
//               <svg
//                 className="w-5 h-5 text-gray-400 shrink-0"
//                 fill="none"
//                 stroke="currentColor"
//                 strokeWidth="2"
//                 viewBox="0 0 24 24"
//               >
//                 <path
//                   strokeLinecap="round"
//                   strokeLinejoin="round"
//                   d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
//                 />
//               </svg>
//               <span>braghutechnology@gmail.com</span>
//             </div>

//             <h3 className="text-white font-bold text-lg tracking-wide">
//               Social Links
//             </h3>
//             {/* Social Media Links */}
//             <div className="pt-2 flex items-center space-x-4">
//               {/* LinkedIn */}
//               <a
//                 href="https://linkedin.com"
//                 target="_blank"
//                 rel="noopener noreferrer"
//                 className="text-gray-400 hover:text-white transition-colors"
//                 aria-label="LinkedIn"
//               >
//                 <svg
//                   className="w-5 h-5"
//                   fill="currentColor"
//                   viewBox="0 0 24 24"
//                 >
//                   <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
//                 </svg>
//               </a>

//               {/* Facebook */}
//               <a
//                 href="https://facebook.com"
//                 target="_blank"
//                 rel="noopener noreferrer"
//                 className="text-gray-400 hover:text-white transition-colors"
//                 aria-label="Facebook"
//               >
//                 <svg
//                   className="w-5 h-5"
//                   fill="currentColor"
//                   viewBox="0 0 24 24"
//                 >
//                   <path d="M9 8h-3v4h3v12h5v-12h3.642l.358-4h-4v-1.667c0-.955.192-1.333 1.115-1.333h2.885v-5h-3.808c-3.596 0-5.192 1.583-5.192 4.615v3.385z" />
//                 </svg>
//               </a>

//               {/* Instagram */}
//               <a
//                 href="https://instagram.com"
//                 target="_blank"
//                 rel="noopener noreferrer"
//                 className="text-gray-400 hover:text-white transition-colors"
//                 aria-label="Instagram"
//               >
//                 <svg
//                   className="w-5 h-5"
//                   fill="currentColor"
//                   viewBox="0 0 24 24"
//                 >
//                   <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
//                 </svg>
//               </a>
//             </div>
//           </div>
//         </div>
//       </div>

//       {/* Bottom Copyright Bar */}
//       <div className="relative z-10 max-w-7xl mx-auto mt-16 pt-6 border-t border-gray text-center text-md text-gray-500">
//         © 2025 BraghuTechnology. All rights reserved.
//       </div>
//     </footer>
//   );
// }

export default function Footer() {
  return (
    <footer
      className="w-full bg-[#070b19] text-gray-300 py-16 px-6 md:px-16 font-sans border-t border-blue-950 relative bg-cover bg-center"
      style={{ backgroundImage: "url('/footer/footer-bg.jpg')" }}
    >
      {/* Optional dark overlay to ensure text remains readable over the background image */}
      <div className="absolute inset-0 bg-[#070b19]/90 z-0"></div>

      <div className="relative z-10 max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 justify-between gap-x-8 lg:gap-x-16 gap-y-12 items-start">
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
                src="/logo/logo2.png"
                alt="braghu technology"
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
            Challenging industry standards with smart, custom aluminium and
            glass solutions. As a dynamic startup, we combine agile innovation
            with meticulous craftsmanship to bring your architectural visions to
            life.{" "}
          </p>
        </div>

        {/* Column 2: Quick Links (First Instance) */}
        <div className="space-y-4">
          <h3 className="text-white font-bold text-lg tracking-wide">
            Company
          </h3>
          <ul className="space-y-3 text-sm">
            <li>
              <a
                href="/#home"
                className="text-orange-500 hover:text-orange-400 transition-colors font-medium"
              >
                Home
              </a>
            </li>
            <li>
              <a
                href="#about"
                className="text-gray-400 hover:text-white transition-colors"
              >
                About Us
              </a>
            </li>
            <li>
              <a
                href="/#contactus"
                className="text-gray-400 hover:text-white transition-colors"
              >
                Contact Us
              </a>
            </li>
            <li>
              <a
                href="/faq"
                className="text-gray-400 hover:text-white transition-colors"
              >
                FAQ
              </a>
            </li>
          </ul>
        </div>

        {/* Column 2: Quick Links (Second Instance - Kept as requested) */}
        <div className="space-y-4">
          <h3 className="text-white font-bold text-lg tracking-wide">
            Quick Links
          </h3>
          <ul className="space-y-3 text-sm">
            <li>
              <a
                href="/exploreProjects"
                className="text-orange-500 hover:text-orange-400 transition-colors font-medium"
              >
               Braghu Projects
              </a>
            </li>
            <li>
              <a
                href="/internship-programs"
                className="text-gray-400 hover:text-white transition-colors"
              >
                Braghu Programs
              </a>
            </li>
            <li>
              <a
                href="/aboutdetails"
                className="text-gray-400 hover:text-white transition-colors"
              >
                Braghu story
              </a>
            </li>
          </ul>
        </div>

        {/* Column 3: Contact Info & Social Links */}
        <div className="space-y-4">
          <h3 className="text-white font-bold text-lg tracking-wide">
            Contact Info
          </h3>
          <div className="space-y-3 text-sm text-gray-400">
            {/* Email */}
            <div className="flex items-center space-x-3">
              <svg
                className="w-5 h-5 text-gray-400 shrink-0"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                />
              </svg>
              <span>braghutechnology@gmail.com</span>
            </div>

            <h3 className="text-white font-bold text-lg tracking-wide pt-2">
              Social Links
            </h3>
            {/* Social Media Links */}
            <div className="pt-2 flex items-center space-x-4">
              {/* LinkedIn */}
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-white transition-colors"
                aria-label="LinkedIn"
              >
                <svg
                  className="w-5 h-5"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
                </svg>
              </a>

              {/* Facebook */}
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-white transition-colors"
                aria-label="Facebook"
              >
                <svg
                  className="w-5 h-5"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M9 8h-3v4h3v12h5v-12h3.642l.358-4h-4v-1.667c0-.955.192-1.333 1.115-1.333h2.885v-5h-3.808c-3.596 0-5.192 1.583-5.192 4.615v3.385z" />
                </svg>
              </a>

              {/* Instagram */}
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-white transition-colors"
                aria-label="Instagram"
              >
                <svg
                  className="w-5 h-5"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                </svg>
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Copyright Bar */}
      <div className="relative z-10 max-w-7xl mx-auto mt-16 pt-6 border-t border-gray-800 text-center text-sm text-gray-500">
        © 2025 BraghuTechnology. All rights reserved.
      </div>
    </footer>
  );
}

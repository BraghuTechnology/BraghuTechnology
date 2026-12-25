// import { useState } from "react";
// import { Link } from "react-router-dom";

// export default function Navbar() {
//   const [isOpen, setIsOpen] = useState(false);

//   return (
//     <nav className="absolute top-0 left-0 w-full z-50 bg-transparent font-['Work_Sans']">
//       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//         <div className="flex items-center justify-between h-24">
//           {/* Logo & Brand Section */}
//           <Link
//             to="/"
//             className="flex items-center space-x-2 sm:space-x-3 no-underline shrink-0"
//           >
//             <div className="h-12 md:h-15 sm:h-10 flex items-center shrink-0">
//               <img
//                 src="/logo/logo1.png"
//                 alt="Braghu Logo"
//                 className="h-full w-auto object-contain"
//               />
//             </div>

//             <div className="flex flex-col justify-center space-y-0.5 sm:space-y-1">
//               <div className="h-5 sm:h-6 flex items-center">
//                 <img
//                   src="/logo/logo2.png"
//                   alt="BRAGHU"
//                   className="h-full w-auto object-contain"
//                 />
//               </div>
//               {/* <div className="h-2 sm:h-2.5 flex mt-3 items-center">
//                 <img
//                   src="/logo/logo3.png"
//                   alt="Innovative Technology Solutions"
//                   className="h-full w-auto object-contain opacity-95"
//                 />
//               </div> */}
//               <div className="h-2 sm:h-2.5 flex mt-2 items-center">
//                 <span
//                   className="h-full flex items-center text-md  tracking-wide uppercase opacity-95"
//                   style={{ color: "#D1D1D1" }}
//                 >
//                   Innovative Technology Solutions
//                 </span>
//               </div>
//             </div>
//           </Link>

//           {/* Desktop Vertical Right-Aligned Menu */}
//           <div className="hidden lg:flex flex-col items-end space-y-1 text-right mt-38">
//             <div className="flex items-center space-x-2 px-3 pb-1 text-orange-400 font-medium text-sm">
//               <span className="w-6 h-[2px] bg-orange-400 inline-block"></span>
//               <span className="font-['Work_Sans'] text-lg font-light">
//                 Menu
//               </span>
//             </div>

//             <div className="flex flex-col items-end space-y-1 text-sm sm:text-base font-medium">
//               <Link
//                 to="/"
//                 className="group relative w-fit px-3 py-1 text-gray-200 hover:text-orange-400 transition-colors no-underline font-['Work_Sans'] font-light"
//               >
//                 Home
//                 <span className="absolute bottom-0 left-3 w-0 h-[2px] bg-orange-400 transition-all duration-300 group-hover:w-[calc(100%-24px)]"></span>
//               </Link>
//               <Link
//                 to="/#about"
//                 className="group relative w-fit px-3 py-1 text-gray-200 hover:text-orange-400 transition-colors no-underline font-['Work_Sans'] font-light"
//               >
//                 About Us
//                 <span className="absolute bottom-0 left-3 w-0 h-[2px] bg-orange-400 transition-all duration-300 group-hover:w-[calc(100%-24px)]"></span>
//               </Link>
//               <Link
//                 to="/#why-braghu"
//                 className="group relative w-fit px-3 py-1 text-gray-200 hover:text-orange-400 transition-colors no-underline font-['Work_Sans'] font-light"
//               >
//                 Why Braghu
//                 <span className="absolute bottom-0 left-3 w-0 h-[2px] bg-orange-400 transition-all duration-300 group-hover:w-[calc(100%-24px)]"></span>
//               </Link>
//               <Link
//                 to="/#explore"
//                 className="group relative w-fit px-3 py-1 text-gray-200 hover:text-orange-400 transition-colors no-underline font-['Work_Sans'] font-light"
//               >
//                 Explore
//                 <span className="absolute bottom-0 left-3 w-0 h-[2px] bg-orange-400 transition-all duration-300 group-hover:w-[calc(100%-24px)]"></span>
//               </Link>
//               <Link
//                 to="/#testimonials"
//                 className="group relative w-fit px-3 py-1 text-gray-200 hover:text-orange-400 transition-colors no-underline font-['Work_Sans'] font-light"
//               >
//                 Testimonials
//                 <span className="absolute bottom-0 left-3 w-0 h-[2px] bg-orange-400 transition-all duration-300 group-hover:w-[calc(100%-24px)]"></span>
//               </Link>
//               <Link
//                 to="/#contactus"
//                 className="group relative w-fit px-3 py-1 text-gray-200 hover:text-orange-400 transition-colors no-underline font-['Work_Sans'] font-light"
//               >
//                 Contact Us
//                 <span className="absolute bottom-0 left-3 w-0 h-[2px] bg-orange-400 transition-all duration-300 group-hover:w-[calc(100%-24px)]"></span>
//               </Link>
//             </div>
//           </div>

//           {/* Mobile Hamburger / Menu Button */}
//           <div className="lg:hidden flex items-center">
//             <button
//               onClick={() => setIsOpen(true)}
//               className="text-white hover:text-orange-400 focus:outline-none flex items-center"
//               aria-label="Open navigation menu"
//             >
//               <svg
//                 className="h-9 w-9"
//                 fill="none"
//                 viewBox="0 0 24 24"
//                 stroke="currentColor"
//               >
//                 <path
//                   strokeLinecap="round"
//                   strokeLinejoin="round"
//                   strokeWidth={2}
//                   d="M4 6h16M4 12h16M4 18h16"
//                 />
//               </svg>
//             </button>
//           </div>
//         </div>
//       </div>

//       {/* Mobile Left Sidebar Drawer */}
//       <div
//         className={`fixed inset-0 z-50 lg:hidden transition-opacity duration-300 ease-in-out ${
//           isOpen
//             ? "opacity-100 pointer-events-auto"
//             : "opacity-0 pointer-events-none"
//         }`}
//       >
//         {/* Backdrop Overlay */}
//         <div
//           className={`fixed inset-0 bg-black/50 backdrop-blur-sm transition-opacity duration-300 ${
//             isOpen ? "opacity-100" : "opacity-0"
//           }`}
//           onClick={() => setIsOpen(false)}
//         />

//         {/* Sidebar Panel */}
//         <div
//           className={`fixed inset-y-0 left-0 w-72 bg-black/80 backdrop-blur-xl border-r border-white/10 text-white shadow-2xl p-6 flex flex-col justify-between transform transition-transform duration-300 ease-in-out overflow-y-auto ${
//             isOpen ? "translate-x-0" : "-translate-x-full"
//           }`}
//         >
//           <div>
//             {/* Top Bar with Close Button */}
//             <div className="flex items-center justify-between pb-6 border-b border-white/10">
//               <span className="text-lg font-semibold tracking-wide text-orange-400 flex items-center gap-2 font-['Work_Sans']">
//                 <span className="w-3 h-[2px] bg-orange-400 inline-block"></span>{" "}
//                 Menu
//               </span>
//               <button
//                 onClick={() => setIsOpen(false)}
//                 className="text-gray-400 hover:text-white p-1.5 rounded-lg hover:bg-white/10 transition-colors"
//                 aria-label="Close navigation menu"
//               >
//                 <svg
//                   className="h-6 w-6"
//                   fill="none"
//                   viewBox="0 0 24 24"
//                   stroke="currentColor"
//                 >
//                   <path
//                     strokeLinecap="round"
//                     strokeLinejoin="round"
//                     strokeWidth={2}
//                     d="M6 18L18 6M6 6l12 12"
//                   />
//                 </svg>
//               </button>
//             </div>

//             {/* Navigation Links */}
//             <div className="flex flex-col space-y-3 pt-6">
//               <Link
//                 to="/"
//                 onClick={() => setIsOpen(false)}
//                 className="group relative w-fit px-3 py-2.5 rounded-lg text-base font-medium text-gray-200 hover:text-orange-400 transition-colors font-['Work_Sans']"
//               >
//                 Home
//                 <span className="absolute bottom-1 left-3 w-0 h-[2px] bg-orange-400 transition-all duration-300 group-hover:w-[calc(100%-24px)]"></span>
//               </Link>
//               <Link
//                 to="/#about"
//                 onClick={() => setIsOpen(false)}
//                 className="group relative w-fit px-3 py-2.5 rounded-lg text-base font-medium text-gray-200 hover:text-orange-400 transition-colors font-['Work_Sans']"
//               >
//                 About Us
//                 <span className="absolute bottom-1 left-3 w-0 h-[2px] bg-orange-400 transition-all duration-300 group-hover:w-[calc(100%-24px)]"></span>
//               </Link>
//               <Link
//                 to="/#why-braghu"
//                 onClick={() => setIsOpen(false)}
//                 className="group relative w-fit px-3 py-2.5 rounded-lg text-base font-medium text-gray-200 hover:text-orange-400 transition-colors font-['Work_Sans']"
//               >
//                 Why Braghu
//                 <span className="absolute bottom-1 left-3 w-0 h-[2px] bg-orange-400 transition-all duration-300 group-hover:w-[calc(100%-24px)]"></span>
//               </Link>
//               <Link
//                 to="/#explore"
//                 onClick={() => setIsOpen(false)}
//                 className="group relative w-fit px-3 py-2.5 rounded-lg text-base font-medium text-gray-200 hover:text-orange-400 transition-colors font-['Work_Sans']"
//               >
//                 Explore
//                 <span className="absolute bottom-1 left-3 w-0 h-[2px] bg-orange-400 transition-all duration-300 group-hover:w-[calc(100%-24px)]"></span>
//               </Link>
//               <Link
//                 to="/#testimonials"
//                 onClick={() => setIsOpen(false)}
//                 className="group relative w-fit px-3 py-2.5 rounded-lg text-base font-medium text-gray-200 hover:text-orange-400 transition-colors font-['Work_Sans']"
//               >
//                 Testimonials
//                 <span className="absolute bottom-1 left-3 w-0 h-[2px] bg-orange-400 transition-all duration-300 group-hover:w-[calc(100%-24px)]"></span>
//               </Link>
//               <Link
//                 to="/#contactus"
//                 onClick={() => setIsOpen(false)}
//                 className="group relative w-fit px-3 py-2.5 rounded-lg text-base font-medium text-gray-200 hover:text-orange-400 transition-colors font-['Work_Sans']"
//               >
//                 Contact Us
//                 <span className="absolute bottom-1 left-3 w-0 h-[2px] bg-orange-400 transition-all duration-300 group-hover:w-[calc(100%-24px)]"></span>
//               </Link>
//             </div>
//           </div>
//         </div>
//       </div>
//     </nav>
//   );
// }



// import { useState } from "react";
// import { Link } from "react-router-dom";

// export default function Navbar() {
//   const [isOpen, setIsOpen] = useState(false);

//   return (
//     <nav className="absolute top-0 left-0 w-full z-50 bg-transparent font-['Work_Sans']">
//       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//         <div className="flex items-center justify-between h-24">
//           {/* Logo & Brand Section */}
//           <Link
//             to="/"
//             className="flex items-center space-x-2 sm:space-x-3 no-rule shrink min-w-0"
//           >
//             <div className="h-10 sm:h-12 md:h-15 flex items-center shrink-0">
//               <img
//                 src="/logo/logo1.png"
//                 alt="Braghu Logo"
//                 className="h-full w-auto object-contain"
//               />
//             </div>

//             <div className="flex flex-col justify-center space-y-0.5 min-w-0">
//               <div className="h-4 sm:h-5 md:h-6 flex items-center">
//                 <img
//                   src="/logo/logo2.png"
//                   alt="BRAGHU"
//                   className="h-full w-auto object-contain"
//                 />
//               </div>
//               <div className="flex mt-1 items-center">
//                 <span
//                   className="text-[10px] sm:text-xs md:text-sm tracking-wide uppercase opacity-95 truncate"
//                   style={{ color: "#D1D1D1" }}
//                 >
//                   Innovative Technology Solutions
//                 </span>
//               </div>
//             </div>
//           </Link>

//           {/* Desktop Vertical Right-Aligned Menu */}
//           <div className="hidden lg:flex flex-col items-end space-y-1 text-right mt-38">
//             <div className="flex items-center space-x-2 px-3 pb-1 text-orange-400 font-medium text-sm">
//               <span className="w-6 h-[2px] bg-orange-400 inline-block"></span>
//               <span className="font-['Work_Sans'] text-lg font-light">
//                 Menu
//               </span>
//             </div>

//             <div className="flex flex-col items-end space-y-1 text-sm sm:text-base font-medium">
//               {[
//                 { name: "Home", path: "/" },
//                 { name: "About Us", path: "/#about" },
//                 { name: "Why Braghu", path: "/#why-braghu" },
//                 { name: "Explore", path: "/#explore" },
//                 { name: "Testimonials", path: "/#testimonials" },
//                 { name: "Contact Us", path: "/#contactus" },
//               ].map((item) => (
//                 <Link
//                   key={item.name}
//                   to={item.path}
//                   className="group relative w-fit px-3 py-1 text-gray-200 hover:text-orange-400 transition-colors no-underline font-['Work_Sans'] font-light"
//                 >
//                   {item.name}
//                   <span className="absolute bottom-0 left-3 w-0 h-[2px] bg-orange-400 transition-all duration-300 group-hover:w-[calc(100%-24px)]"></span>
//                 </Link>
//               ))}
//             </div>
//           </div>

//           {/* Mobile Hamburger / Menu Button */}
//           <div className="lg:hidden flex items-center">
//             <button
//               onClick={() => setIsOpen(true)}
//               className="text-white hover:text-orange-400 focus:outline-none flex items-center p-2"
//               aria-label="Open navigation menu"
//             >
//               <svg
//                 className="h-8 w-8"
//                 fill="none"
//                 viewBox="0 0 24 24"
//                 stroke="currentColor"
//               >
//                 <path
//                   strokeLinecap="round"
//                   strokeLinejoin="round"
//                   strokeWidth={2}
//                   d="M4 6h16M4 12h16M4 18h16"
//                 />
//               </svg>
//             </button>
//           </div>
//         </div>
//       </div>

//       {/* Mobile Left Sidebar Drawer */}
//       <div
//         className={`fixed inset-0 z-50 lg:hidden transition-opacity duration-300 ease-in-out ${
//           isOpen
//             ? "opacity-100 pointer-events-auto"
//             : "opacity-0 pointer-events-none"
//         }`}
//       >
//         {/* Backdrop Overlay */}
//         <div
//           className={`fixed inset-0 bg-black/60 backdrop-blur-sm transition-opacity duration-300 ${
//             isOpen ? "opacity-100" : "opacity-0"
//           }`}
//           onClick={() => setIsOpen(false)}
//         />

//         {/* Sidebar Panel */}
//         <div
//           className={`fixed inset-y-0 left-0 w-72 bg-black/90 backdrop-blur-xl border-r border-white/10 text-white shadow-2xl p-6 flex flex-col justify-between transform transition-transform duration-300 ease-in-out overflow-y-auto ${
//             isOpen ? "translate-x-0" : "-translate-x-full"
//           }`}
//         >
//           <div>
//             {/* Top Bar with Close Button */}
//             <div className="flex items-center justify-between pb-6 border-b border-white/10">
//               <span className="text-lg font-semibold tracking-wide text-orange-400 flex items-center gap-2 font-['Work_Sans']">
//                 <span className="w-3 h-[2px] bg-orange-400 inline-block"></span>{" "}
//                 Menu
//               </span>
//               <button
//                 onClick={() => setIsOpen(false)}
//                 className="text-gray-400 hover:text-white p-1.5 rounded-lg hover:bg-white/10 transition-colors"
//                 aria-label="Close navigation menu"
//               >
//                 <svg
//                   className="h-6 w-6"
//                   fill="none"
//                   viewBox="0 0 24 24"
//                   stroke="currentColor"
//                 >
//                   <path
//                     strokeLinecap="round"
//                     strokeLinejoin="round"
//                     strokeWidth={2}
//                     d="M6 18L18 6M6 6l12 12"
//                   />
//                 </svg>
//               </button>
//             </div>

//             {/* Navigation Links */}
//             <div className="flex flex-col space-y-3 pt-6">
//               {[
//                 { name: "Home", path: "/" },
//                 { name: "About Us", path: "/#about" },
//                 { name: "Why Braghu", path: "/#why-braghu" },
//                 { name: "Explore", path: "/#explore" },
//                 { name: "Testimonials", path: "/#testimonials" },
//                 { name: "Contact Us", path: "/#contactus" },
//               ].map((item) => (
//                 <Link
//                   key={item.name}
//                   to={item.path}
//                   onClick={() => setIsOpen(false)}
//                   className="group relative w-fit px-3 py-2.5 rounded-lg text-base font-medium text-gray-200 hover:text-orange-400 transition-colors font-['Work_Sans'] no-underline"
//                 >
//                   {item.name}
//                   <span className="absolute bottom-1 left-3 w-0 h-[2px] bg-orange-400 transition-all duration-300 group-hover:w-[calc(100%-24px)]"></span>
//                 </Link>
//               ))}
//             </div>
//           </div>
//         </div>
//       </div>
//     </nav>
//   );
// }







import { useState } from "react";
import { Link, useLocation } from "react-router-dom";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();
  // Only on the Explore page should the navbar show just the hamburger (all screen sizes).
  // Every other page keeps the original behavior: desktop menu always visible, hamburger on mobile only.
  const isExplorePage = location.pathname === "/exploreProjects";

  return (
    <nav className="absolute top-0 left-0 w-full z-50 bg-transparent font-['Work_Sans']">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-24">
          {/* Logo & Brand Section */}
          <Link
            to="/"
            className="flex items-center space-x-2 sm:space-x-3 no-rule shrink min-w-0"
          >
            <div className="h-10 sm:h-12 md:h-15 flex items-center shrink-0">
              <img
                src="/logo/logo1.png"
                alt="Braghu Logo"
                width="275"
                height="245"
                style={{ maxWidth: "60px", maxHeight: "60px" }}
                className="h-full w-auto object-contain"
              />
            </div>

            <div className="flex flex-col justify-center space-y-0.5 min-w-0">
              <div className="h-4 sm:h-5 md:h-6 flex items-center">
                <img
                  src="/logo/logo2.png"
                  alt="BRAGHU"
                  width="634"
                  height="104"
                  style={{ maxWidth: "160px", maxHeight: "26px" }}
                  className="h-full w-auto object-contain"
                />
              </div>
              <div className="flex mt-1 items-center">
                <span
                  className="text-[10px] sm:text-xs md:text-sm tracking-wide uppercase opacity-95 truncate"
                  style={{ color: "#D1D1D1" }}
                >
                  Innovative Technology Solutions
                </span>
              </div>
            </div>
          </Link>

          {/* Desktop Vertical Right-Aligned Menu - hidden entirely on the Explore page */}
          <div
            className={`${
              isExplorePage ? "hidden" : "hidden lg:flex"
            } flex-col items-end space-y-1 text-right mt-38`}
          >
            <div className="flex items-center space-x-2 px-3 pb-1 text-orange-400 font-medium text-sm">
              <span className="w-6 h-[2px] bg-orange-400 inline-block"></span>
              <span className="font-['Work_Sans'] text-lg font-light">
                Menu
              </span>
            </div>

            <div className="flex flex-col items-end space-y-1 text-sm sm:text-base font-medium">
              {[
                { name: "Home", path: "/" },
                { name: "About Us", path: "/#about" },
                { name: "Why Braghu", path: "/#why-braghu" },
                { name: "Explore", path: "/#explore" },
                { name: "Testimonials", path: "/#testimonials" },
                { name: "Contact Us", path: "/#contactus" },
              ].map((item) => (
                <Link
                  key={item.name}
                  to={item.path}
                  className="group relative w-fit px-3 py-1 text-gray-200 hover:text-orange-400 transition-colors no-underline font-['Work_Sans'] font-light"
                >
                  {item.name}
                  <span className="absolute bottom-0 left-3 w-0 h-[2px] bg-orange-400 transition-all duration-300 group-hover:w-[calc(100%-24px)]"></span>
                </Link>
              ))}
            </div>
          </div>

          {/* Hamburger / Menu Button - visible on all screen sizes on the Explore page, mobile-only elsewhere */}
          <div
            className={`flex items-center ${isExplorePage ? "" : "lg:hidden"}`}
          >
            <button
              onClick={() => setIsOpen(true)}
              className="text-white hover:text-orange-400 focus:outline-none flex items-center p-2"
              aria-label="Open navigation menu"
            >
              <svg
                className="h-8 w-8"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 6h16M4 12h16M4 18h16"
                />
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Sliding Drawer - shows on all screen sizes on the Explore page, mobile-only elsewhere */}
      <div
        className={`fixed inset-0 z-50 ${
          isExplorePage ? "" : "lg:hidden"
        } transition-opacity duration-300 ease-in-out ${
          isOpen
            ? "opacity-100 pointer-events-auto"
            : "opacity-0 pointer-events-none"
        }`}
      >
        {/* Backdrop Overlay */}
        <div
          className={`fixed inset-0 bg-black/60 backdrop-blur-sm transition-opacity duration-300 ${
            isOpen ? "opacity-100" : "opacity-0"
          }`}
          onClick={() => setIsOpen(false)}
        />

        {/* Sidebar Panel */}
        <div
          className={`fixed inset-y-0 left-0 w-72 bg-black/90 backdrop-blur-xl border-r border-white/10 text-white shadow-2xl p-6 flex flex-col justify-between transform transition-transform duration-300 ease-in-out overflow-y-auto ${
            isOpen ? "translate-x-0" : "-translate-x-full"
          }`}
        >
          <div>
            {/* Top Bar with Close Button */}
            <div className="flex items-center justify-between pb-6 border-b border-white/10">
              <span className="text-lg font-semibold tracking-wide text-orange-400 flex items-center gap-2 font-['Work_Sans']">
                <span className="w-3 h-[2px] bg-orange-400 inline-block"></span>{" "}
                Menu
              </span>
              <button
                onClick={() => setIsOpen(false)}
                className="text-gray-400 hover:text-white p-1.5 rounded-lg hover:bg-white/10 transition-colors"
                aria-label="Close navigation menu"
              >
                <svg
                  className="h-6 w-6"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M6 18L18 6M6 6l12 12"
                  />
                </svg>
              </button>
            </div>

            {/* Navigation Links */}
            <div className="flex flex-col space-y-3 pt-6">
              {[
                { name: "Home", path: "/" },
                { name: "About Us", path: "/#about" },
                { name: "Why Braghu", path: "/#why-braghu" },
                { name: "Explore", path: "/#explore" },
                { name: "Testimonials", path: "/#testimonials" },
                { name: "Contact Us", path: "/#contactus" },
              ].map((item) => (
                <Link
                  key={item.name}
                  to={item.path}
                  onClick={() => setIsOpen(false)}
                  className="group relative w-fit px-3 py-2.5 rounded-lg text-base font-medium text-gray-200 hover:text-orange-400 transition-colors font-['Work_Sans'] no-underline"
                >
                  {item.name}
                  <span className="absolute bottom-1 left-3 w-0 h-[2px] bg-orange-400 transition-all duration-300 group-hover:w-[calc(100%-24px)]"></span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
}
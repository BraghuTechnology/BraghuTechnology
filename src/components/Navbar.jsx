// import { useState } from 'react';
// import { Link } from 'react-router-dom';

// export default function Navbar() {
//   const [isOpen, setIsOpen] = useState(false);

//   const navLinks = [
//     { name: 'Home', to: '/', icon: '/images/home-icon.png' },
//     { name: 'About Us', to: '/#about', icon: '/images/about-icon.png' },
//     { name: 'Why Braghu', to: '/#why-braghu', icon: '/images/why-icon.png' },
//     { name: 'Explore', to: '/#explore', icon: '/images/explore-icon.png' },
//     { name: 'Testimonials', to: '/#testimonials', icon: '/images/testimonials-icon.png' },
//   ];

//   return (
//     <nav className="absolute top-0 left-0 w-full z-50 bg-transparent  font-['Work_Sans']">
//       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//         <div className="flex items-center justify-between h-24">
          
//           {/* Logo & Brand Section */}
//           <div className="flex items-center space-x-3">
//             <div className="h-10 sm:h-11 flex items-center shrink-0">
//               <img 
//                 src="/logo/logo1.png" 
//                 alt="Braghu Logo" 
//                 className="h-full w-auto object-contain" 
//               />
//             </div>
            
//             <div className="flex flex-col justify-center space-y-1.5">
//               <div className="h-7 sm:h-8 flex items-center">
//                 <img 
//                   src="/logo/logo2.png" 
//                   alt="BRAGHU" 
//                   className="h-full w-auto object-contain" 
//                 />
//               </div>
//               <div className="h-2.5 sm:h-3 flex items-center">
//                 <img 
//                   src="/logo/logo3.png" 
//                   alt="Innovative Technology Solutions" 
//                   className="h-full w-auto object-contain opacity-95" 
//                 />
//               </div>
//             </div>
//           </div>

//           {/* Desktop Navigation Links */}
//           <div className="hidden md:flex items-center space-x-6 lg:space-x-8">
//             {navLinks.map((link) => (
//               <Link
//                 key={link.name}
//                 to={link.to}
//                 className="relative flex items-center space-x-2 text-white hover:text-orange-400 font-medium text-sm py-2 transition-colors duration-200 group drop-shadow-md"
//               >
//                 <img 
//                   src={link.icon} 
//                   alt="" 
//                   className="w-4 h-4 object-contain opacity-90 group-hover:opacity-100 transition-opacity" 
//                 />
//                 <span>{link.name}</span>
                
//                 {/* Animated Bottom Line */}
//                 <span className="absolute bottom-0 left-0 w-0 h-[2px] bg-gradient-to-r from-orange-400 to-[#6150CF] transition-all duration-300 ease-out group-hover:w-full" />
//               </Link>
//             ))}
//           </div>

//           {/* Mobile Hamburger Button */}
//           <div className="md:hidden flex items-center">
//             <button
//               onClick={() => setIsOpen(!isOpen)}
//               className="text-white hover:text-orange-400 focus:outline-none p-2 rounded-lg bg-black/30 border border-white/10 backdrop-blur-md"
//               aria-label="Toggle navigation menu"
//             >
//               <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
//                 {isOpen ? (
//                   <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
//                 ) : (
//                   <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
//                 )}
//               </svg>
//             </button>
//           </div>
//         </div>
//       </div>

//       {/* Mobile Menu Dropdown */}
//       {isOpen && (
//         <div className="md:hidden bg-[#0c0d1b]/95 border-b border-white/10 px-6 pt-4 pb-6 space-y-3 shadow-2xl backdrop-blur-md">
//           {navLinks.map((link) => (
//             <Link
//               key={link.name}
//               to={link.to}
//               onClick={() => setIsOpen(false)}
//               className="block px-3 py-2.5 rounded-lg text-base font-medium text-white hover:text-orange-400 hover:bg-white/5 transition-colors"
//             >
//               <span>{link.name}</span>
//             </Link>
//           ))}
//         </div>
//       )}
//     </nav>
//   );
// }


import { useState } from 'react';
import { Link } from 'react-router-dom';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { name: 'Home', to: '/', icon: '/images/home-icon.png' },
    { name: 'About Us', to: '/#about', icon: '/images/about-icon.png' },
    { name: 'Why Braghu', to: '/#why-braghu', icon: '/images/why-icon.png' },
    { name: 'Explore Projects', to: '/#explore', icon: '/images/explore-icon.png' },
    { name: 'Testimonials', to: '/#testimonials', icon: '/images/testimonials-icon.png' },
  ];

  return (
    <nav className="absolute top-0 left-0 w-full z-50 bg-transparent font-['Work_Sans']">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-24">
          
          {/* Logo & Brand Section */}
          <div className="flex items-center space-x-3">
            <div className="h-10 sm:h-11 flex items-center shrink-0">
              <img 
                src="/logo/logo1.png" 
                alt="Braghu Logo" 
                className="h-full w-auto object-contain" 
              />
            </div>
            
            <div className="flex flex-col justify-center space-y-1.5">
              <div className="h-7 sm:h-8 flex items-center">
                <img 
                  src="/logo/logo2.png" 
                  alt="BRAGHU" 
                  className="h-full w-auto object-contain" 
                />
              </div>
              <div className="h-2.5 sm:h-3 flex items-center">
                <img 
                  src="/logo/logo3.png" 
                  alt="Innovative Technology Solutions" 
                  className="h-full w-auto object-contain opacity-95" 
                />
              </div>
            </div>
          </div>

          {/* Desktop Navigation Links */}
          <div className="hidden md:flex items-center space-x-6 lg:space-x-8">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.to}
                className="relative flex items-center space-x-2 text-white hover:text-orange-400 font-medium text-sm py-2 transition-colors duration-200 group drop-shadow-md"
              >
                <img 
                  src={link.icon} 
                  alt="" 
                  className="w-4 h-4 object-contain opacity-90 group-hover:opacity-100 transition-opacity" 
                />
                <span>{link.name}</span>
                
                {/* Animated Bottom Line */}
                <span className="absolute bottom-0 left-0 w-0 h-[2px] bg-gradient-to-r from-orange-400 to-[#6150CF] transition-all duration-300 ease-out group-hover:w-full" />
              </Link>
            ))}
          </div>

          {/* Mobile Hamburger Button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsOpen(true)}
              className="text-white hover:text-orange-400 focus:outline-none p-2 rounded-lg bg-black/30 border border-white/10 backdrop-blur-md"
              aria-label="Open navigation menu"
            >
              <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Left Sidebar Drawer with Smooth Transition */}
      <div 
        className={`fixed inset-0 z-50 md:hidden transition-opacity duration-300 ease-in-out ${
          isOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
      >
        {/* Backdrop Overlay */}
        <div 
          className={`fixed inset-0 bg-black/50 backdrop-blur-sm transition-opacity duration-300 ${
            isOpen ? 'opacity-100' : 'opacity-0'
          }`}
          onClick={() => setIsOpen(false)}
        />

        {/* Sidebar Panel */}
        <div 
          className={`fixed inset-y-0 left-0 w-72 bg-black/40 backdrop-blur-xl border-r border-white/10 text-white shadow-2xl p-6 flex flex-col justify-between transform transition-transform duration-300 ease-in-out ${
            isOpen ? 'translate-x-0' : '-translate-x-full'
          }`}
        >
          <div>
            {/* Top Bar with Close Button */}
            <div className="flex items-center justify-between pb-6 border-b border-white/10">
              <span className="text-lg font-semibold tracking-wide text-orange-400">Menu</span>
              <button
                onClick={() => setIsOpen(false)}
                className="text-gray-400 hover:text-white p-1.5 rounded-lg hover:bg-white/10 transition-colors"
                aria-label="Close navigation menu"
              >
                <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            {/* Navigation Links */}
            <div className="flex flex-col space-y-3 pt-6">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  to={link.to}
                  onClick={() => setIsOpen(false)}
                  className="block px-3 py-2.5 rounded-lg text-base font-medium text-gray-200 hover:text-orange-400 hover:bg-white/10 transition-colors"
                >
                  <span>{link.name}</span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
}
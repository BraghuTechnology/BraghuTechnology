// export default function Navbar() {
//   return (
//     <header className="relative z-10 flex flex-col md:flex-row md:items-center md:justify-between p-6 md:p-10 md:px-16 md:pt-10 max-w-7xl mx-auto w-full">
//       {/* Logo Section */}
//       <div className="flex items-center gap-4">
//         <div className="relative h-16 w-16 flex items-center justify-center">
//           <img
//             src="/logo/logo1.png"
//             alt="B letter"
//             className="w-[90px] h-[80px] md:w-[110px] md:h-[95px] object-contain drop-shadow-2xl"
//           />
//         </div>

//         <div className="flex flex-col justify-center">
//           <img
//             src="/logo/logo4.png"
//             alt="Braghu Logo"
//             className="w-[180px] h-[30px] md:w-[240px] md:h-[40px] object-contain"
//           />
//           <img
//             src="/logo/logo3.png"
//             alt="Braghu Sub-bar"
//             className="w-[175px] h-[7px] md:w-[235px] md:h-[9px] object-contain mt-1"
//           />
//         </div>
//       </div>

//       {/* Navigation Section */}
//       <div className="flex flex-col items-start md:items-end mt-6 md:mt-0">
//         <div className="flex items-center gap-2 text-[#D7321F] mb-1.5 md:hidden">
//           <span className="w-5 h-[1.5px] bg-[#D7321F]"></span>
//           <span className="text-[15px] font-sans font-normal leading-none capitalize tracking-wide">Menu</span>
//         </div>

//         <nav
//           className="flex flex-wrap md:flex-row items-center gap-x-6 md:gap-x-8 text-[15px] md:text-[16px] font-sans font-normal text-gray-300/90 leading-none capitalize"
//           style={{ fontFamily: "'Work Sans', sans-serif" }}
//         >
//           <a href="/#home" className="group relative pb-0.5 hover:text-[#F66353] transition-colors duration-300">
//             Home
//             <span className="absolute bottom-0 left-0 h-[1.5px] w-0 bg-[#F66353] transition-all duration-300 ease-out group-hover:w-full" />
//           </a>
//           <a href="/#why-braghu" className="group relative pb-0.5 hover:text-[#F66353] transition-colors duration-300 whitespace-nowrap">
//             Why Braghu
//             <span className="absolute bottom-0 left-0 h-[1.5px] w-0 bg-[#F66353] transition-all duration-300 ease-out group-hover:w-full" />
//           </a>
//           <a href="/#about" className="group relative pb-0.5 hover:text-[#F66353] transition-colors duration-300 whitespace-nowrap">
//             About Us
//             <span className="absolute bottom-0 left-0 h-[1.5px] w-0 bg-[#F66353] transition-all duration-300 ease-out group-hover:w-full" />
//           </a>
//           <a href="/#explore" className="group relative pb-0.5 hover:text-[#F66353] transition-colors duration-300">
//             Explore
//             <span className="absolute bottom-0 left-0 h-[1.5px] w-0 bg-[#F66353] transition-all duration-300 ease-out group-hover:w-full" />
//           </a>
//           <a href="/#testimonial" className="group relative pb-0.5 hover:text-[#F66353] transition-colors duration-300">
//             Testimonials
//             <span className="absolute bottom-0 left-0 h-[1.5px] w-0 bg-[#F66353] transition-all duration-300 ease-out group-hover:w-full" />
//           </a>
//         </nav>
//       </div>
//     </header>
//   );
// }




export default function Navbar() {
  return (
    <header className="relative z-10 flex flex-col md:flex-row md:items-center md:justify-between p-6 md:p-10 md:px-16 md:pt-10 max-w-7xl mx-auto w-full">
      {/* Logo Section */}
      <div className="flex items-center gap-4">
        <div className="relative h-16 w-16 flex items-center justify-center">
          <img
            src="/logo/logo1.png"
            alt="B letter"
            className="w-[90px] h-[80px] md:w-[110px] md:h-[95px] object-contain drop-shadow-2xl"
          />
        </div>

        <div className="flex flex-col justify-center">
          <img
            src="/logo/logo4.png"
            alt="Braghu Logo"
            className="w-[180px] h-[30px] md:w-[240px] md:h-[40px] object-contain"
          />
          <img
            src="/logo/logo3.png"
            alt="Braghu Sub-bar"
            className="w-[175px] h-[7px] md:w-[235px] md:h-[9px] object-contain mt-1"
          />
        </div>
      </div>

      {/* Navigation Section */}
      <div className="flex flex-col items-start md:items-end mt-6 md:mt-0">
        <div className="flex items-center gap-2 text-[#D7321F] mb-1.5 md:hidden">
          <span className="w-5 h-[1.5px] bg-[#D7321F]"></span>
          <span className="text-[15px] font-sans font-normal leading-none capitalize tracking-wide">Menu</span>
        </div>

        <nav
          className="flex flex-wrap md:flex-row items-center gap-x-6 md:gap-x-8 text-[15px] md:text-[16px] font-sans font-normal text-gray-300/90 leading-none capitalize"
          style={{ fontFamily: "'Work Sans', sans-serif" }}
        >
          <a href="/" className="group relative pb-0.5 hover:text-[#F66353] transition-colors duration-300">
            Home
            <span className="absolute bottom-0 left-0 h-[1.5px] w-0 bg-[#F66353] transition-all duration-300 ease-out group-hover:w-full" />
          </a>
          <a href="/#why-braghu" className="group relative pb-0.5 hover:text-[#F66353] transition-colors duration-300 whitespace-nowrap">
            Why Braghu
            <span className="absolute bottom-0 left-0 h-[1.5px] w-0 bg-[#F66353] transition-all duration-300 ease-out group-hover:w-full" />
          </a>
          <a href="/#about" className="group relative pb-0.5 hover:text-[#F66353] transition-colors duration-300 whitespace-nowrap">
            About Us
            <span className="absolute bottom-0 left-0 h-[1.5px] w-0 bg-[#F66353] transition-all duration-300 ease-out group-hover:w-full" />
          </a>
          <a href="/#explore" className="group relative pb-0.5 hover:text-[#F66353] transition-colors duration-300">
            Explore
            <span className="absolute bottom-0 left-0 h-[1.5px] w-0 bg-[#F66353] transition-all duration-300 ease-out group-hover:w-full" />
          </a>
          <a href="/#testimonial" className="group relative pb-0.5 hover:text-[#F66353] transition-colors duration-300">
            Testimonials
            <span className="absolute bottom-0 left-0 h-[1.5px] w-0 bg-[#F66353] transition-all duration-300 ease-out group-hover:w-full" />
          </a>
        </nav>
      </div>
    </header>
  );
}
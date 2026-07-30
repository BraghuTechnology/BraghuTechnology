// export default function WhyChooseUsSection() {
//   const features = [
//     {
//       title: 'Custom Software Development',
//       description: 'We build tailored, scalable web and mobile applications designed to solve your unique business challenges and drive growth.',
//       icon: (
//         <svg className="w-6 h-6 text-orange-400" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
//           <path strokeLinecap="round" strokeLinejoin="round" d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
//         </svg>
//       ),
//       borderColor: 'border-orange-500/40 hover:border-orange-400/80',
//       bgGradient: 'from-orange-950/10 to-gray-950/40',
//       iconBg: 'bg-orange-950/40 border-orange-500/40',
//     },
//     {
//       title: 'Agile & Rapid Delivery',
//       description: 'We follow agile methodologies to ensure fast turnarounds, continuous feedback, and high-quality product releases on schedule.',
//       icon: (
//         <svg className="w-6 h-6 text-blue-400" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
//           <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
//         </svg>
//       ),
//       borderColor: 'border-blue-500/40 hover:border-blue-400/80',
//       bgGradient: 'from-blue-950/10 to-gray-950/40',
//       iconBg: 'bg-blue-950/40 border-blue-500/40',
//     },
//     {
//       title: 'Cutting-Edge Tech Stack',
//       description: 'We leverage modern frameworks and cloud technologies like React, Node.js, Next.js, and AWS to ensure peak performance and security.',
//       icon: (
//         <svg className="w-6 h-6 text-emerald-400" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
//           <path strokeLinecap="round" strokeLinejoin="round" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
//         </svg>
//       ),
//       borderColor: 'border-emerald-500/40 hover:border-emerald-400/80',
//       bgGradient: 'from-emerald-950/10 to-gray-950/40',
//       iconBg: 'bg-emerald-950/40 border-emerald-500/40',
//     },
//     {
//       title: 'Dedicated Support & Maintenance',
//       description: 'Our commitment doesn’t end at deployment. We provide ongoing maintenance, updates, and 24/7 reliability to keep your systems running smoothly.',
//       icon: (
//         <svg className="w-6 h-6 text-purple-400" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
//           <path strokeLinecap="round" strokeLinejoin="round" d="M18.364 5.636l-3.536 3.536m0 5.656l3.536 3.536M9.172 9.172L5.636 5.636l3.536 9.192l-3.536 3.536M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-5 0a4 4 0 11-8 0 4 4 0 018 0z" />
//         </svg>
//       ),
//       borderColor: 'border-purple-500/40 hover:border-purple-400/80',
//       bgGradient: 'from-purple-950/10 to-gray-950/40',
//       iconBg: 'bg-purple-950/40 border-purple-500/40',
//     },
//   ];

//   return (
//     <section className="py-24 bg-[url('/why-choose/why-choose.png')] bg-cover bg-center text-white relative overflow-hidden font-['Work_Sans']"   id="why-braghu">
      
//       {/* Lighter background overlay (reduced from /75 to /40 to make the image brighter) */}
//       <div className="absolute inset-0 bg-[#030712]/40 pointer-events-none" />

//       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
//         {/* Section Header */}
//         <div className="text-center max-w-3xl mx-auto mb-16">
//           <h2 className="text-3xl sm:text-5xl  tracking-tight mb-4  font-[MuseoModerno]">
//             Why Partner With <span className="bg-gradient-to-r from-orange-400 via-rose-500 to-[#6150CF] bg-clip-text text-transparent">Braghu</span>?
//           </h2>
//           <p className="text-gray-200 text-base sm:text-lg font-normal leading-relaxed">
//             We accelerate your digital transformation with <span className="text-blue-300 font-medium">innovative technology</span> solutions and expert engineering teams.
//           </p>
//         </div>

//         {/* Feature Cards Grid */}
//         <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
//           {features.map((feature, index) => (
//             <div
//               key={index}
//               className={`p-8 rounded-2xl bg-gradient-to-br ${feature.bgGradient} backdrop-blur-md border ${feature.borderColor} shadow-[0_8px_32px_rgba(0,0,0,0.3)] transition-all duration-300 hover:scale-[1.01] flex flex-col justify-between`}
//             >
//               <div>
//                 {/* Icon Wrapper */}
//                 <div className={`w-12 h-12 rounded-xl ${feature.iconBg} border flex items-center justify-center mb-6 shadow-inner`}>
//                   {feature.icon}
//                 </div>

//                 {/* Card Title */}
//                 <h3 className="text-xl sm:text-2xl font-bold tracking-tight text-white mb-3">
//                   {feature.title}
//                 </h3>

//                 {/* Card Description */}
//                 <p className="text-gray-200 text-sm sm:text-base leading-relaxed">
//                   {feature.description}
//                 </p>
//               </div>
//             </div>
//           ))}
//         </div>

//       </div>
//     </section>
//   );
// }



export default function WhyChooseUsSection() {
  const features = [
    {
      title: 'Custom Software Development',
      description: 'We build tailored, scalable web and mobile applications designed to solve your unique business challenges and drive growth.',
      icon: (
        <svg className="w-5 h-5 text-orange-400" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
        </svg>
      ),
      borderColor: 'border-orange-500/40 hover:border-orange-400/80',
      bgGradient: 'from-orange-950/10 to-gray-950/40',
      iconBg: 'bg-orange-950/40 border-orange-500/40',
    },
    {
      title: 'Agile & Rapid Delivery',
      description: 'We follow agile methodologies to ensure fast turnarounds, continuous feedback, and high-quality product releases on schedule.',
      icon: (
        <svg className="w-5 h-5 text-blue-400" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
        </svg>
      ),
      borderColor: 'border-blue-500/40 hover:border-blue-400/80',
      bgGradient: 'from-blue-950/10 to-gray-950/40',
      iconBg: 'bg-blue-950/40 border-blue-500/40',
    },
    {
      title: 'Cutting-Edge Tech Stack',
      description: 'We leverage modern frameworks and cloud technologies like React, Node.js, Next.js, and AWS to ensure peak performance and security.',
      icon: (
        <svg className="w-5 h-5 text-emerald-400" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
        </svg>
      ),
      borderColor: 'border-emerald-500/40 hover:border-emerald-400/80',
      bgGradient: 'from-emerald-950/10 to-gray-950/40',
      iconBg: 'bg-emerald-950/40 border-emerald-500/40',
    },
    {
      title: 'Dedicated Support & Maintenance',
      description: 'Our commitment doesn’t end at deployment. We provide ongoing maintenance, updates, and 24/7 reliability to keep your systems running smoothly.',
      icon: (
        <svg className="w-5 h-5 text-purple-400" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M18.364 5.636l-3.536 3.536m0 5.656l3.536 3.536M9.172 9.172L5.636 5.636l3.536 9.192l-3.536 3.536M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-5 0a4 4 0 11-8 0 4 4 0 018 0z" />
        </svg>
      ),
      borderColor: 'border-purple-500/40 hover:border-purple-400/80',
      bgGradient: 'from-purple-950/10 to-gray-950/40',
      iconBg: 'bg-purple-950/40 border-purple-500/40',
    },
  ];

  return (
    <section className="py-24 bg-[url('/why-choose/why-choose.png')] bg-cover bg-center text-white relative overflow-hidden font-['Work_Sans']" id="why-braghu">
      
      {/* Lighter background overlay */}
      <div className="absolute inset-0 bg-[#030712]/40 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl sm:text-5xl tracking-tight mb-4 font-[MuseoModerno]">
            Why Partner With <span className="bg-gradient-to-r from-orange-400 via-rose-500 to-[#6150CF] bg-clip-text text-transparent">Braghu</span>?
          </h2>
          <p className="text-gray-200 text-base sm:text-lg font-normal leading-relaxed">
            We accelerate your digital transformation with <span className="text-blue-300 font-medium">innovative technology</span> solutions and expert engineering teams.
          </p>
        </div>

        {/* Feature Cards Grid with narrower max width for smaller cards */}
        <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-5">
          {features.map((feature, index) => (
            <div
              key={index}
              className={`p-5 sm:p-6 rounded-2xl bg-gradient-to-br ${feature.bgGradient} backdrop-blur-md border ${feature.borderColor} shadow-[0_8px_32px_rgba(0,0,0,0.3)] transition-all duration-300 hover:scale-[1.01] flex flex-col justify-between`}
            >
              <div>
                {/* Icon Wrapper */}
                <div className={`w-10 h-10 rounded-xl ${feature.iconBg} border flex items-center justify-center mb-4 shadow-inner`}>
                  {feature.icon}
                </div>

                {/* Card Title */}
                <h3 className="text-lg sm:text-xl font-bold tracking-tight text-white mb-2">
                  {feature.title}
                </h3>

                {/* Card Description */}
                <p className="text-gray-200 text-xs sm:text-sm leading-relaxed">
                  {feature.description}
                </p>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
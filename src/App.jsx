// import "./App.css";

// // component imported

// import Header from "./components/Header";
// import AboutUs from "./components/AboutUs";
// import WhyChooseUsSection from "./components/WhyChooseUsSection";
// import ExploreProjects from "./components/ExploreProjects";
// import Testimonial from "./components/Testimonial";
// import OnlineCommunitySection from "./components/OnlineCommunitySection";
// import ContactSection from "./components/ContactSection";

// import Footer from "./components/Footer";

// function App() {
//   return (
//     <>
//       <Header />
//       <AboutUs />
//       <WhyChooseUsSection />
//       <ExploreProjects />
//       <Testimonial/>
//       <OnlineCommunitySection />
//       <ContactSection/>
//       <Footer/>

//     </>
//   );
// }

// export default App;

// import "./App.css";
// import { useEffect } from "react";
// import {
//   BrowserRouter as Router,
//   Routes,
//   Route,
//   useLocation,
// } from "react-router-dom";

// // component deatails
// import Navbar from "./components/Navbar";
// import Home from "./components/Home";
// import AboutUs from "./components/AboutUs";
// import WhyChooseUsSection from "./components/WhyChooseUsSection";
// import ExploreProjects from "./components/ExploreProjects";
// import Testimonial from "./components/Testimonial";
// import OnlineCommunitySection from "./components/OnlineCommunitySection";
// import ContactSection from "./components/ContactSection";
// import Footer from "./components/Footer";

// // pages import
// import ExploreDetails from "./pages/ExploreDetails";
// import AboutUsSection from "./pages/AboutDetails";
// import FaqSection from "./pages/FaqSection";
// import InternshipsSection from "./pages/InternshipSection";

// // Helper component to handle smooth hash scrolling & top resets
// function ScrollToHashElement() {
//   const location = useLocation();

//   useEffect(() => {
//     if (location.hash) {
//       const elem = document.getElementById(location.hash.replace("#", ""));
//       if (elem) {
//         elem.scrollIntoView({ behavior: "smooth" });
//       }
//     } else {
//       window.scrollTo(0, 0);
//     }
//   }, [location]);

//   return null;
// }

// function HomePage() {
//   return (
//     <>
//       <Home />
//       <div id="about">
//         <AboutUs />
//       </div>
//       <div id="why-braghu">
//         <WhyChooseUsSection />
//       </div>
//       <div id="explore">
//         <ExploreProjects />
//       </div>
//       <div id="testimonials">
//         <Testimonial />
//       </div>
//       <div id="online-community">
//         <OnlineCommunitySection />
//       </div>
//       <div id="contactus">
//         <ContactSection />
//       </div>
//     </>
//   );
// }

// function App() {
//   return (
//     <Router>
//       <ScrollToHashElement />
//       <Navbar />
//       <Routes>
//         <Route path="/" element={<HomePage />} />
//         <Route path="/exploreProjects" element={<ExploreDetails />} />

//         <Route path="/aboutdetails" element={<AboutUsSection />} />
//         <Route path="/faq" element={<FaqSection />} />
//         <Route path="/internship-programs" element={<InternshipsSection />} />
//       </Routes>
//       <Footer />
//     </Router>
//   );
// }

// export default App;



import "./App.css";
import { useEffect } from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  useLocation,
} from "react-router-dom";

// Components
import Navbar from "./components/Navbar";
import Home from "./components/Home";
import AboutUs from "./components/AboutUs";
import WhyChooseUsSection from "./components/WhyChooseUsSection";
import ExploreProjects from "./components/ExploreProjects";
import Testimonial from "./components/Testimonial";
import OnlineCommunitySection from "./components/OnlineCommunitySection";
import ContactSection from "./components/ContactSection";
import Footer from "./components/Footer";

// Pages
import ExploreDetails from "./pages/ExploreDetails";
import AboutUsSection from "./pages/AboutDetails";
import FaqSection from "./pages/FaqSection";
import InternshipsSection from "./pages/InternshipSection";

// Helper component to handle smooth hash scrolling & top resets
function ScrollToHashElement() {
  const location = useLocation();

  useEffect(() => {
    if (location.hash) {
      const elem = document.getElementById(location.hash.replace("#", ""));
      if (elem) {
        elem.scrollIntoView({ behavior: "smooth" });
      }
    } else {
      window.scrollTo(0, 0);
    }
  }, [location]);

  return null;
}

function HomePage() {
  return (
    <>
      <Home />
      <div id="about">
        <AboutUs />
      </div>
      <div id="why-braghu">
        <WhyChooseUsSection />
      </div>
      <div id="explore">
        <ExploreProjects />
      </div>
      <div id="testimonials">
        <Testimonial />
      </div>
      <div id="online-community">
        <OnlineCommunitySection />
      </div>
      <div id="contactus">
        <ContactSection />
      </div>
    </>
  );
}

function App() {
  return (
    <Router>
      <ScrollToHashElement />
      <Navbar />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/exploreProjects" element={<ExploreDetails />} />
        <Route path="/aboutdetails" element={<AboutUsSection />} />
        <Route path="/faq" element={<FaqSection />} />
        <Route path="/internship-programs" element={<InternshipsSection />} />
      </Routes>
      <Footer />
    </Router>
  );
}

export default App;
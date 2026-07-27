// import "./App.css";

// import { Router,ro } from "react-router-dom";

// import HomeSection from "./components/HomeSection";
// import TestimonialSlider from "./components/TestimonialSlider";
// import ExploreSection from "./components/ExploreSection";

// import AboutUs from './components/AboutUs'

// import Footer from "./components/Footer"

// // import WebDevCourse from "./pages/WebDevCourse";

// function App() {
//   return (
//     <>
//        <HomeSection />

//       <ExploreSection />
//       <TestimonialSlider />

//       <AboutUs />

//     <Footer />

//     {/* <WebDevCourse/> */}

//     </>
//   );
// }

// export default App;

import "./App.css";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import HomeSection from "./components/HomeSection";
import ExploreSection from "./components/ExploreSection";
import AboutUs from "./components/AboutUs";
import Testimonial from "./components/Testimonial";
import Footer from "./components/Footer";

import AboutUsSection from "./pages/AboutDetails";

import WebDevCourse from "./pages/WebDevCourse";
import DataScienceCourse from "./pages/DataScienceCourse";
import UIUXDesignCourse from "./pages/UiuxDevCourse";
import AppDevCourse from "./pages/AppDevCourse";

import ContactSection from "./components/ContactSection";

import FaqSection from "./pages/FaqSection";

function LandingPage() {
  return (
    <>
      <HomeSection />
      <AboutUs />
      <ExploreSection />

      <Testimonial />
      <ContactSection />
    </>
  );
}

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route
          path="/courses/web-development"
          element={<WebDevCourse />}
        />{" "}
        <Route path="/courses/data-science" element={<DataScienceCourse />} />{" "}
        <Route path="/courses/app-development" element={<AppDevCourse />} />{" "}
        <Route path="/courses/ui-ux-design" element={<UIUXDesignCourse />} />{" "}
        <Route path="/faq" element={<FaqSection />} />{" "}
        <Route path="/about-details" element={<AboutUsSection />} />{" "}

      </Routes>

      <Footer />
    </Router>
  );
}

export default App;

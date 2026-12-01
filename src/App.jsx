import React from "react";
import { Routes, Route } from "react-router-dom";
import ScrollToTop from "./components/ScrollToTop";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import About from "/src/pages/About";
import Portfolio from "/src/pages/Portfolio";
import Services from "/src/pages/Services";
import ServiceDetail from "/src/pages/ServiceDetail";
import Career from "/src/pages/Career";
import CareerDetail from "/src/pages/CareerDetail";
import ContactUs from "/src/pages/ContactUs";
import PortfolioDetail from "./pages/PortfolioDetail";
import SocialMediaMarketing from "./pages/SocialMediaMarketing";
import ThankYouPage from "./pages/ThankYouPage";
import UGCAIContent from "./pages/UGCAIContent";

export default function App() {
  return (
    <> 
      <ScrollToTop />

      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/portfolio" element={<Portfolio />} />
        <Route path="/services" element={<Services />} />
        <Route path="/servicesdetail" element={<ServiceDetail />} />
        <Route path="/career" element={<Career />} />
        <Route path="/jobs/:slug" element={<CareerDetail />} />
        <Route path="/contact" element={<ContactUs />} />
        <Route path="thankyou" element={<ThankYouPage/>} />
        <Route path="/industries/real-estate-and-construction" element={<PortfolioDetail />} />
        <Route path="/services/social-media-marketing" element={<SocialMediaMarketing />} />
        <Route path="/services/ugc-ai-content" element={<UGCAIContent />} />

      </Routes>

      <Footer />
    </>
  );
}
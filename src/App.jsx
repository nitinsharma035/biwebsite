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
import SocialMediaMarketing from "./pages/SocialMediaMarketing";
import ThankYouPage from "./pages/ThankYouPage";
import RealEstateAndConstruction from "./pages/RealEstateAndConstruction";
import EcommerceAndBrands from "./pages/EcommerceAndBrands";
import HealthcareAndHospitals from "./pages/HealthcareAndHospitals";
import EducationAndEdtech from "./pages/EducationAndEdtech";
import BeautyWellness from "./pages/BeautyWellness";
import HotelsAndTravels from "./pages/HotelsAndTravels"; 
import UGCAIContent from "./pages/UGCAIContent";
import BrandingCommunication from "./pages/BrandingCommunication";
import PodcastVideoProduction from "./pages/PodcastVideoProduction";
import WebDevelopment from "./pages/WebDevelopment";
import LeadGeneration from "./pages/LeadGeneration";
import SearchEngineOptimization from "./pages/SearchEngineOptimization";
import EcommerceMarketing from "./pages/EcommerceMarketing";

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
        <Route path="/industries/real-estate-and-construction" element={<RealEstateAndConstruction />} />
        <Route path="/industries/e-commerce-and-d2c-brands" element={<EcommerceAndBrands />} />
        <Route path="/industries/healthcare-and-hospitals" element={<HealthcareAndHospitals />} />
        <Route path="/industries/education-and-edtech" element={<EducationAndEdtech />} />
        <Route path="/industries/hotels-and-travels" element={<HotelsAndTravels />} />
        <Route path="/industries/beauty-wellness-and-personal-care" element={<BeautyWellness />} /> 
        <Route path="/services/social-media-marketing" element={<SocialMediaMarketing />} />
        <Route path="/services/ugc-ai-content" element={<UGCAIContent />} />
        <Route path="/services/web-development" element={<WebDevelopment />} />
        <Route path="/services/branding-communication" element={<BrandingCommunication />} />
        <Route path="/services/lead-genration" element={<LeadGeneration />} />
        <Route path="/services/podcast-video-production" element={<PodcastVideoProduction />} />
        <Route path="/services/seo-digital-marketing" element={<SearchEngineOptimization />} />
        <Route path="/services/ecommerce-marketing" element={<EcommerceMarketing />} />

      </Routes>

      <Footer />
    </>
  );
}
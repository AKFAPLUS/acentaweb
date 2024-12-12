import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Features from './components/Features';
import PopularDestinations from './components/PopularDestinations';
import PopularTours from './components/PopularTours';
import BlogPosts from './components/BlogPosts';
import Testimonials from './components/Testimonials';
import Newsletter from './components/Newsletter';
import Footer from './components/Footer';
import LiveChat from './components/LiveChat';
import DomesticTours from './pages/DomesticTours';
import InternationalTours from './pages/InternationalTours';
import CruiseTours from './pages/CruiseTours';
import Hotels from './pages/Hotels';
import Flights from './pages/Flights';
import VisaServices from './pages/VisaServices';

function HomePage() {
  return (
    <>
      <Hero />
      <Features />
      <PopularDestinations />
      <PopularTours />
      <BlogPosts />
      <Testimonials />
      <Newsletter />
    </>
  );
}

function App() {
  return (
    <Router>
      <div className="min-h-screen">
        <Navbar />
        <main>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/yurtici-turlar" element={<DomesticTours />} />
            <Route path="/yurtdisi-turlar" element={<InternationalTours />} />
            <Route path="/gemi-turlari" element={<CruiseTours />} />
            <Route path="/oteller" element={<Hotels />} />
            <Route path="/ucak-bileti" element={<Flights />} />
            <Route path="/vize-islemleri" element={<VisaServices />} />
          </Routes>
        </main>
        <Footer />
        <LiveChat />
      </div>
    </Router>
  );
}

export default App;
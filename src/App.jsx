import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Services from './components/Services';
import WhyChooseUs from './components/WhyChooseUs';
import StudentSection from './components/StudentSection';
import AboutUs from './components/AboutUs';
import Footer from './components/Footer';
import WhatsAppButton from './components/WhatsAppButton';
import Profiles from './pages/Profiles';
import ProfileDetail from './pages/ProfileDetail';
import StudentProfiles from './pages/StudentProfiles';
import ScrollToTop from './components/ScrollToTop';
import SEO from './components/SEO';

const Home = () => (
  <>
    <SEO
      title="Ignite Your Digital Presence"
      description="At Sparkz, we create elite personal, business, and portfolio websites that help you stand out and scale fast."
      keywords="web design agency, creative digital solutions, portfolio builder, student portfolios"
    />
    <Hero />
    <Services />
    <WhyChooseUs />
    <StudentSection />
    <AboutUs />
  </>
);

function App() {
  const organizationSchema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "name": "Sparkz Digital Labs",
    "url": "https://sparkzdigital.tech",
    "logo": "https://sparkzdigital.tech/logo.png",
    "sameAs": [
      "https://twitter.com/sparkzdigital",
      "https://github.com/sparkzdigital"
    ],
    "contactPoint": {
      "@type": "ContactPoint",
      "telephone": "+919080039165",
      "contactType": "customer service"
    }
  };

  return (
    <div className="bg-[#0a0a0c] selection:bg-cyan-500 selection:text-black min-h-screen text-white font-sans">
      <script type="application/ld+json">
        {JSON.stringify(organizationSchema)}
      </script>
      <ScrollToTop />
      <Navbar />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/profiles" element={<Profiles />} />
          <Route path="/profiles/:id" element={<ProfileDetail />} />
          <Route path="/student-profiles" element={<StudentProfiles />} />
        </Routes>
      </main>
      <Footer />
      <WhatsAppButton />
    </div>
  );
}

export default App;

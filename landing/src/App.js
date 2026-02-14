import React, { useState, useEffect } from 'react';
import api from './services/api';
import './App.css';

// Import Login Component
import Login from './auth/Login';
import Signup from './auth/Signup';
import ForgotPassword from './auth/ForgotPassword';

// Import Admin Component
import AdminDashboard from './admin/AdminDashboard';
import useCustomerSessionTimeout from './hooks/useCustomerSessionTimeout';

// Import your EXISTING components
import Header from './components/Header';
import Hero from './components/Hero';
import TrustIndicators from './components/TrustIndicators';
import TargetBusinesses from './components/TargetBusinesses';
import Features from './components/Features';
import HowItWorks from './components/HowItWorks';
import ProductDemo from './components/ProductDemo';
import Benefits from './components/Benefits';
import Pricing from './components/Pricing';
import WhyChoose from './components/WhyChoose';
import Testimonials from './components/Testimonials';
import FAQ from './components/FAQ';
import FinalCTA from './components/FinalCTA';
import Footer from './components/Footer';

function App() {
  // ========================================
  // AUTHENTICATION STATE
  // ========================================
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userRole, setUserRole] = useState(null); // 'admin' or 'customer'

  // ========================================
  // SESSION RESTORATION
  // ========================================
  useEffect(() => {
    const token = localStorage.getItem('token');
    const role = localStorage.getItem('role');
    if (token) {
      setIsLoggedIn(true);
      setUserRole(role);
    }
  }, []);

  // ========================================
  // NAVIGATION STATE
  // ========================================
  const [activeSection, setActiveSection] = useState('home');

  // ========================================
  // SECTION VISIBILITY STATE
  // ========================================
  const [sectionsConfig, setSectionsConfig] = useState({});

  // Fetch sections on load and when role changes (to ensure fresh data)
  useEffect(() => {
    if (isLoggedIn) {
      fetchSections();
    }
  }, [isLoggedIn]);

  const fetchSections = async () => {
    try {
      // Ensure backend defaults exist
      await api.post('/sections/setup');
      const response = await api.get('/sections');

      // Convert array to dict for easier lookup { 'pricing': true, 'hero': false }
      const config = {};
      response.data.forEach(sec => {
        config[sec.section_key] = sec.is_enabled;
      });
      setSectionsConfig(config);
    } catch (error) {
      console.error("Failed to fetch sections", error);
    }
  };

  // ========================================
  // LOGIN HANDLER
  // ========================================
  const handleLogin = (role) => {
    setIsLoggedIn(true);
    setUserRole(role);
    setActiveSection('home');
  };

  // ========================================
  // INACTIVITY TIMEOUT HOOK
  // ========================================
  useCustomerSessionTimeout(userRole, () => handleLogout());

  // ========================================
  // LOGOUT HANDLER
  // ========================================
  const handleLogout = () => {
    setIsLoggedIn(false);
    setUserRole(null);
    setActiveSection('home');
    localStorage.removeItem('token');
    localStorage.removeItem('role');
    localStorage.removeItem('lastActivity');
  };

  // ========================================
  // RENDER: AUTH SCREEN
  // ========================================
  const [authView, setAuthView] = useState('login'); // login | signup | forgot

  if (!isLoggedIn) {
    if (authView === 'signup') return <Signup onSwitchToLogin={() => setAuthView('login')} />;
    if (authView === 'forgot') return <ForgotPassword onSwitchToLogin={() => setAuthView('login')} />;
    return (
      <Login
        onLogin={handleLogin}
        onSwitchToSignup={() => setAuthView('signup')}
        onSwitchToForgot={() => setAuthView('forgot')}
      />
    );
  }

  // ========================================
  // RENDER: MAIN APPLICATION
  // ========================================
  return (
    <div className="app">
      {/* NAVIGATION BAR */}
      <Header
        activeSection={activeSection}
        onSectionChange={setActiveSection}
        userRole={userRole}
        onLogout={handleLogout}
        visibleSections={sectionsConfig}
      />

      {/* MAIN CONTENT */}
      <main className="main-content">

        {/* ADMIN DASHBOARD - Section Control & Editor */}
        {activeSection === 'sectioncontrol' && userRole === 'admin' ? (
          <AdminDashboard />
        ) : (
          /* CUSTOMER LANDING PAGE VIEW */
          <>
            {/* Show components only if enabled in config */}
            {(activeSection === 'home' || activeSection === 'hero') && sectionsConfig['hero'] !== false && <Hero />}

            {/* Some static components might always show, or grouping them under 'hero' visibility */}
            {activeSection === 'home' && (
              <>
                <TrustIndicators />
                <TargetBusinesses />
                <Benefits />
                <WhyChoose />
                <Testimonials />
                <HowItWorks />
                <FAQ />
                <FinalCTA />
              </>
            )}

            {/* Dynamic Sections */}
            {(activeSection === 'features' || activeSection === 'home') && sectionsConfig['features'] !== false && <Features />}
            {(activeSection === 'pricing' || activeSection === 'home') && sectionsConfig['pricing'] !== false && <Pricing pricing={{ basic: 1000, standard: 2000, premium: 3000 }} />}
            {/* Note: In a real app, Fetch pricing defaults from API too if needed, or keeping passed props for now */}

            {(activeSection === 'demo' || activeSection === 'home') && sectionsConfig['demo'] !== false && <ProductDemo />}
            {(activeSection === 'contact' || activeSection === 'home') && sectionsConfig['contact'] !== false && <Footer />}
          </>
        )}

      </main>
    </div>
  );
}

export default App;
import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Highlights from './components/Highlights';
import Details from './components/Details';
import LearningOutcomes from './components/LearningOutcomes';
import WhyChoose from './components/WhyChoose';
import Testimonials from './components/Testimonials';
import FAQ from './components/FAQ';
import RegistrationForm from './components/RegistrationForm';
import CTA from './components/CTA';
import Footer from './components/Footer';
import Sparkles from './ui/Sparkles';

class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, errorInfo) {
    console.error("Caught error in boundary for " + this.props.name, error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="p-8 bg-red-950/80 border border-red-500 rounded-3xl m-8 text-left font-mono">
          <h2 className="text-red-400 text-lg font-bold mb-2">Error in {this.props.name} component:</h2>
          <p className="text-white text-sm mb-4">{this.state.error?.message || String(this.state.error)}</p>
          <pre className="text-xs text-red-300 overflow-auto bg-black/40 p-4 rounded-xl">{this.state.error?.stack}</pre>
        </div>
      );
    }
    return this.props.children;
  }
}

function App() {
  return (
    <div className="relative min-h-screen bg-[#030712] text-slate-100 overflow-x-hidden selection:bg-violet-650 selection:text-white">
      {/* Ambient background lights and particles */}
      <Sparkles />

      {/* Header Sticky Navigation */}
      <Navbar />

      {/* Page Content Layout */}
      <main className="relative z-10">
        {/* 1. Hero Section */}
        <ErrorBoundary name="Hero">
          <Hero />
        </ErrorBoundary>

        {/* 2. Highlights Section */}
        <ErrorBoundary name="Highlights">
          <Highlights />
        </ErrorBoundary>

        {/* 3. Specifications & Stats Section */}
        <ErrorBoundary name="Details">
          <Details />
        </ErrorBoundary>

        {/* 4. Curriculum Outcomes Section */}
        <ErrorBoundary name="Outcomes">
          <LearningOutcomes />
        </ErrorBoundary>

        {/* 5. Differentiating Values Section */}
        <ErrorBoundary name="WhyChoose">
          <WhyChoose />
        </ErrorBoundary>

        {/* 8. Testimonials Section */}
        <ErrorBoundary name="Testimonials">
          <Testimonials />
        </ErrorBoundary>

        {/* 6. FAQ Accordion Section */}
        <ErrorBoundary name="FAQ">
          <FAQ />
        </ErrorBoundary>

        {/* 7. Registration/Enquiry Form Section */}
        <ErrorBoundary name="RegistrationForm">
          <RegistrationForm />
        </ErrorBoundary>

        {/* 9. Large Conversion CTA Section */}
        <ErrorBoundary name="CTA">
          <CTA />
        </ErrorBoundary>
      </main>

      {/* 10. Site Footer */}
      <Footer />
    </div>
  );
}

export default App;

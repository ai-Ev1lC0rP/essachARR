import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import {
  Menu,
  X,
  Building2,
  Target,
  Award,
  Sparkles,
  ArrowRight,
} from "lucide-react";

const About: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState<boolean>(false);
  const [isScrolled, setIsScrolled] = useState<boolean>(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const highlights: string[] = [
    "Over 60 years of combined industry experience",
    "Highly scalable and flexible product implementation",
    "Solutions for organizations of all sizes",
    "Ability to address both complex, granular problems and foundational needs",
  ];

  return (
    <div className="min-h-screen bg-gradient-radial from-white via-shr-50/30 to-shr-100/20">
      {/* Navigation */}
      <nav
        className={`fixed top-0 z-50 w-full transition-all duration-300 ${
          isScrolled
            ? "bg-white/80 shadow-lg backdrop-blur-md"
            : "bg-transparent"
        }`}
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex h-16 justify-between">
            <div className="flex items-center">
              <Link
                to="/"
                className="bg-gradient-to-r from-shr-primary to-shr-accent1 bg-clip-text text-2xl font-bold text-transparent"
              >
                SHR-Technology
              </Link>
            </div>

            {/* Desktop Navigation */}
            <div className="hidden items-center space-x-8 md:flex">
              <Link
                to="/solutions"
                className="text-shr-700 transition-colors duration-300 hover:text-shr-primary"
              >
                Solutions
              </Link>
              <Link
                to="/pricing"
                className="text-shr-700 transition-colors duration-300 hover:text-shr-primary"
              >
                Pricing
              </Link>
              <Link
                to="/about"
                className="text-shr-700 transition-colors duration-300 hover:text-shr-primary"
              >
                About
              </Link>
              <Link
                to="/contact"
                className="text-shr-700 transition-colors duration-300 hover:text-shr-primary"
              >
                Contact
              </Link>
              <Link
                to="/get-started"
                className="rounded-lg bg-gradient-to-r from-shr-primary to-shr-accent1 px-6 py-2 text-white shadow-lg transition-all duration-300 hover:scale-105 hover:shadow-shr-primary/50"
              >
                Get Started
              </Link>
            </div>

            {/* Mobile menu button */}
            <div className="flex items-center md:hidden">
              <button
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="text-shr-700 transition-colors duration-300 hover:text-shr-primary"
              >
                {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="absolute w-full bg-white/95 backdrop-blur-md md:hidden">
            <div className="space-y-1 px-2 pb-3 pt-2">
              <Link
                to="/solutions"
                className="block w-full px-3 py-2 text-left text-shr-700 transition-colors duration-300 hover:text-shr-primary"
              >
                Solutions
              </Link>
              <Link
                to="/pricing"
                className="block w-full px-3 py-2 text-left text-shr-700 transition-colors duration-300 hover:text-shr-primary"
              >
                Pricing
              </Link>
              <Link
                to="/about"
                className="block w-full px-3 py-2 text-left text-shr-700 transition-colors duration-300 hover:text-shr-primary"
              >
                About
              </Link>
              <Link
                to="/contact"
                className="block w-full px-3 py-2 text-left text-shr-700 transition-colors duration-300 hover:text-shr-primary"
              >
                Contact
              </Link>
              <Link
                to="/get-started"
                className="block w-full rounded-lg bg-gradient-to-r from-shr-primary to-shr-accent1 px-3 py-2 text-left text-white transition-all duration-300 hover:scale-105"
              >
                Get Started
              </Link>
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <div className="relative pb-16 pt-24 sm:pt-32 lg:pt-40">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl font-bold sm:text-5xl lg:text-6xl">
              <span className="block text-shr-800">Who We Are and</span>
              <span className="block bg-gradient-to-r from-shr-primary to-shr-accent1 bg-clip-text text-transparent">
                What We Do
              </span>
            </h1>
          </div>
        </div>
      </div>

      {/* Identity Section */}
      <div className="bg-white py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-12 md:grid-cols-2">
            <div>
              <div className="mb-6 flex items-center space-x-2">
                <Building2 className="h-6 w-6 text-shr-primary" />
                <h2 className="text-2xl font-bold text-shr-800">
                  Our Identity
                </h2>
              </div>
              <p className="text-lg leading-relaxed text-shr-700/80">
                SHR Intelligence is a pioneering enterprise empowerment company,
                specializing in dynamic SaaS technology platforms.
              </p>
            </div>
            <div>
              <div className="mb-6 flex items-center space-x-2">
                <Target className="h-6 w-6 text-shr-primary" />
                <h2 className="text-2xl font-bold text-shr-800">Our Mission</h2>
              </div>
              <p className="text-lg leading-relaxed text-shr-700/80">
                We are dedicated to providing scalable, adaptive solutions that
                revolutionize how businesses operate and grow.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* What Sets Us Apart Section */}
      <div className="bg-gradient-to-r from-shr-primary to-shr-accent1 py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-12 text-center">
            <div className="mb-6 flex items-center justify-center space-x-2">
              <Award className="h-8 w-8 text-white" />
              <h2 className="text-3xl font-bold text-white">
                What Sets Us Apart
              </h2>
            </div>
          </div>
          <div className="grid gap-8 md:grid-cols-2">
            {highlights.map((highlight, index) => (
              <div
                key={index}
                className="flex items-start space-x-4 rounded-lg bg-white/10 p-6 backdrop-blur-lg"
              >
                <Sparkles className="h-6 w-6 flex-shrink-0 text-shr-secondary" />
                <p className="text-lg text-white">{highlight}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Our Approach Section */}
      <div className="bg-white py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-12 text-center">
            <h2 className="text-3xl font-bold text-shr-800">Our Approach</h2>
          </div>
          <div className="grid gap-8 md:grid-cols-3">
            <div className="rounded-xl p-6 shadow-lg transition-all duration-300 hover:shadow-xl">
              <h3 className="mb-4 text-xl font-semibold text-shr-800">
                Robust Foundation
              </h3>
              <p className="text-shr-700/70">
                A robust foundation tailored to your specific needs
              </p>
            </div>
            <div className="rounded-xl p-6 shadow-lg transition-all duration-300 hover:shadow-xl">
              <h3 className="mb-4 text-xl font-semibold text-shr-800">
                Feature-Rich Environment
              </h3>
              <p className="text-shr-700/70">
                A feature-rich environment that adapts seamlessly to your
                business requirements
              </p>
            </div>
            <div className="rounded-xl p-6 shadow-lg transition-all duration-300 hover:shadow-xl">
              <h3 className="mb-4 text-xl font-semibold text-shr-800">
                Scalable Starter Kits
              </h3>
              <p className="text-shr-700/70">
                Scalable starter kits designed to enhance and accelerate your
                business operations
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Commitment Section */}
      <div className="bg-gradient-to-r from-shr-primary to-shr-accent1 py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h2 className="mb-6 text-3xl font-bold text-white">
              Our Commitment
            </h2>
            <p className="mx-auto max-w-3xl text-lg text-white/90">
              At SHR Intelligence, we are committed to empowering your
              enterprise with cutting-edge technology that evolves with your
              needs, ensuring you stay ahead in today's dynamic business
              landscape.
            </p>
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="bg-white py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-2xl bg-gradient-to-r from-shr-primary to-shr-accent1 p-8 text-center md:p-12">
            <h2 className="mb-4 text-2xl font-bold text-white md:text-3xl">
              Ready to transform your business with our dynamic SaaS solutions?
            </h2>
            <p className="mb-8 text-lg text-white/90">
              Contact SHR Intelligence today and unlock your organization's full
              potential.
            </p>
            <Link
              to="/contact"
              className="inline-flex items-center justify-center rounded-lg bg-white px-8 py-3 font-medium text-shr-primary transition-all duration-300 hover:bg-shr-secondary"
            >
              Contact Us
              <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="border-t border-shr-secondary/20 bg-white">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
            <div>
              <h3 className="text-sm font-semibold uppercase tracking-wider text-shr-800">
                Solutions
              </h3>
              <ul className="mt-4 space-y-4">
                <li>
                  <Link
                    to="/solutions/marketing"
                    className="text-shr-700/70 transition-colors duration-300 hover:text-shr-primary"
                  >
                    Marketing
                  </Link>
                </li>
                <li>
                  <Link
                    to="/solutions/analytics"
                    className="text-shr-700/70 transition-colors duration-300 hover:text-shr-primary"
                  >
                    Analytics
                  </Link>
                </li>
                <li>
                  <Link
                    to="/solutions/commerce"
                    className="text-shr-700/70 transition-colors duration-300 hover:text-shr-primary"
                  >
                    Commerce
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <h3 className="text-sm font-semibold uppercase tracking-wider text-shr-800">
                Support
              </h3>
              <ul className="mt-4 space-y-4">
                <li>
                  <Link
                    to="/docs"
                    className="text-shr-700/70 transition-colors duration-300 hover:text-shr-primary"
                  >
                    Documentation
                  </Link>
                </li>
                <li>
                  <Link
                    to="/guides"
                    className="text-shr-700/70 transition-colors duration-300 hover:text-shr-primary"
                  >
                    Guides
                  </Link>
                </li>
                <li>
                  <Link
                    to="/contact"
                    className="text-shr-700/70 transition-colors duration-300 hover:text-shr-primary"
                  >
                    Contact
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <h3 className="text-sm font-semibold uppercase tracking-wider text-shr-800">
                Company
              </h3>
              <ul className="mt-4 space-y-4">
                <li>
                  <Link
                    to="/about"
                    className="text-shr-700/70 transition-colors duration-300 hover:text-shr-primary"
                  >
                    About
                  </Link>
                </li>
                <li>
                  <Link
                    to="/blog"
                    className="text-shr-700/70 transition-colors duration-300 hover:text-shr-primary"
                  >
                    Blog
                  </Link>
                </li>
                <li>
                  <Link
                    to="/careers"
                    className="text-shr-700/70 transition-colors duration-300 hover:text-shr-primary"
                  >
                    Careers
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <h3 className="text-sm font-semibold uppercase tracking-wider text-shr-800">
                Legal
              </h3>
              <ul className="mt-4 space-y-4">
                <li>
                  <Link
                    to="/privacy"
                    className="text-shr-700/70 transition-colors duration-300 hover:text-shr-primary"
                  >
                    Privacy
                  </Link>
                </li>
                <li>
                  <Link
                    to="/terms"
                    className="text-shr-700/70 transition-colors duration-300 hover:text-shr-primary"
                  >
                    Terms
                  </Link>
                </li>
              </ul>
            </div>
          </div>
          <div className="mt-8 border-t border-shr-secondary/20 pt-8">
            <p className="text-center text-shr-700/70">
              &copy; 2024 SHR-Technology. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default About;

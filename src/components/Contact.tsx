import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { Menu, X, Mail, Phone, MapPin } from "lucide-react";

const Contact: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState<boolean>(false);
  const [isScrolled, setIsScrolled] = useState<boolean>(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Form submission logic would go here
  };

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
              <span className="block text-shr-800">Get in Touch</span>
              <span className="block bg-gradient-to-r from-shr-primary to-shr-accent1 bg-clip-text text-transparent">
                We're Here to Help
              </span>
            </h1>
            <p className="mx-auto mt-6 max-w-2xl text-lg text-shr-700/80">
              Have questions about our solutions? Ready to start your journey
              with SHR-Technology? We're here to help you succeed.
            </p>
          </div>
        </div>
      </div>

      {/* Contact Section */}
      <div className="py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 md:grid-cols-2">
            {/* Contact Information */}
            <div>
              <h2 className="mb-8 text-2xl font-bold text-shr-800">
                Contact Information
              </h2>
              <div className="space-y-6">
                <div className="flex items-start space-x-4">
                  <Mail className="h-6 w-6 flex-shrink-0 text-shr-primary" />
                  <div>
                    <p className="font-semibold text-shr-800">Email</p>
                    <a
                      href="mailto:support@shr-technology.com"
                      className="text-shr-700/70 transition-colors duration-300 hover:text-shr-primary"
                    >
                      support@shr-technology.com
                    </a>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <Phone className="h-6 w-6 flex-shrink-0 text-shr-primary" />
                  <div>
                    <p className="font-semibold text-shr-800">Phone</p>
                    <a
                      href="tel:+1.515.783.3439"
                      className="text-shr-700/70 transition-colors duration-300 hover:text-shr-primary"
                    >
                      +1 (234) 567-890
                    </a>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <MapPin className="h-6 w-6 flex-shrink-0 text-shr-primary" />
                  <div>
                    <p className="font-semibold text-shr-800">Office</p>
                    <p className="text-shr-700/70">
                      123 Business Avenue
                      <br />
                      Tech District
                      <br />
                      Innovation City, IC 12345
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div className="rounded-xl bg-white p-8 shadow-xl">
              <h2 className="mb-8 text-2xl font-bold text-shr-800">
                Send us a Message
              </h2>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label
                    htmlFor="name"
                    className="mb-2 block text-sm font-medium text-shr-700"
                  >
                    Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    className="w-full rounded-lg border border-shr-200 px-4 py-2 outline-none transition-all duration-300 focus:border-transparent focus:ring-2 focus:ring-shr-primary"
                    placeholder="Your name"
                  />
                </div>
                <div>
                  <label
                    htmlFor="email"
                    className="mb-2 block text-sm font-medium text-shr-700"
                  >
                    Email
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    className="w-full rounded-lg border border-shr-200 px-4 py-2 outline-none transition-all duration-300 focus:border-transparent focus:ring-2 focus:ring-shr-primary"
                    placeholder="support@shr-technology.com"
                  />
                </div>
                <div>
                  <label
                    htmlFor="message"
                    className="mb-2 block text-sm font-medium text-shr-700"
                  >
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={4}
                    className="w-full rounded-lg border border-shr-200 px-4 py-2 outline-none transition-all duration-300 focus:border-transparent focus:ring-2 focus:ring-shr-primary"
                    placeholder="How can we help you?"
                  ></textarea>
                </div>
                <button
                  type="submit"
                  className="w-full rounded-lg bg-gradient-to-r from-shr-primary to-shr-accent1 px-6 py-3 text-white transition-all duration-300 hover:shadow-lg hover:shadow-shr-primary/50"
                >
                  Send Message
                </button>
              </form>
            </div>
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

export default Contact;

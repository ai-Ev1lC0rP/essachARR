import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import {
  Menu,
  X,
  ChevronRight,
  Globe,
  Users,
  TrendingUp,
  ArrowRight,
  Sparkles,
} from "lucide-react";
import AnimatedSection from "./common/AnimatedSection";

interface Feature {
  title: string;
  description: string;
  icon: React.ElementType;
  color: string;
}

interface Stat {
  value: string;
  label: string;
}

const Homepage: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState<boolean>(false);
  const [isScrolled, setIsScrolled] = useState<boolean>(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const features: Feature[] = [
    {
      title: "Global Reach, Local Impact",
      description:
        "Connect with agents who understand your local market dynamics",
      icon: Globe,
      color: "bg-shr-accent1",
    },
    {
      title: "Verified Agents",
      description: "Work with pre-vetted professionals who deliver results",
      icon: Users,
      color: "bg-shr-primary",
    },
    {
      title: "Growth Focused",
      description: "Scale your business with data-driven strategies",
      icon: TrendingUp,
      color: "bg-shr-accent2",
    },
  ];

  const stats: Stat[] = [
    { value: "98%", label: "Client Satisfaction" },
    { value: "2500+", label: "Active Agents" },
    { value: "150+", label: "Local Markets" },
    { value: "45M+", label: "Revenue Generated" },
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
              <Link to="/" className="gradient-text text-2xl font-bold">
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
      <section id="hero" className="section-spacing pt-32">
        <AnimatedSection className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center lg:text-left">
            <div className="mb-4 inline-block">
              <span className="inline-flex items-center rounded-full bg-shr-secondary/30 px-4 py-1 text-sm font-medium text-shr-700">
                <Sparkles className="mr-2 h-4 w-4" />
                New: AI-Powered Agent Matching
              </span>
            </div>
            <h1 className="text-5xl font-extrabold tracking-tight lg:text-6xl">
              <span className="mb-2 block text-shr-800">Transform Your</span>
              <span className="gradient-text">Local Business</span>
            </h1>
            <p className="mx-auto mt-6 max-w-xl text-lg text-shr-700/80 lg:mx-0">
              Connect with verified marketing agents who understand your local
              market and help your business grow. Start scaling your presence
              today.
            </p>
            <div className="mt-8 flex flex-col justify-center gap-4 sm:flex-row lg:justify-start">
              <Link
                to="/get-started"
                className="flex items-center justify-center rounded-lg bg-gradient-to-r from-shr-primary to-shr-accent1 px-8 py-4 font-medium text-white shadow-lg transition-all duration-300 hover:scale-105 hover:shadow-shr-primary/50"
              >
                Get Started
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
              <Link
                to="/demo"
                className="rounded-lg border-2 border-shr-700 px-8 py-4 font-medium text-shr-700 transition-all duration-300 hover:bg-shr-700 hover:text-white"
              >
                Watch Demo
              </Link>
            </div>
          </div>
        </AnimatedSection>
      </section>

      {/* Stats Section */}
      <section id="stats" className="section-spacing">
        <AnimatedSection
          direction="up"
          className="bg-gradient-to-r from-shr-primary to-shr-accent1 py-12"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-2 gap-8 lg:grid-cols-4">
              {stats.map((stat, index) => (
                <AnimatedSection key={index} delay={index * 200} direction="up">
                  <div className="text-center">
                    <div className="mb-2 text-3xl font-bold text-white">
                      {stat.value}
                    </div>
                    <div className="text-shr-secondary">{stat.label}</div>
                  </div>
                </AnimatedSection>
              ))}
            </div>
          </div>
        </AnimatedSection>
      </section>

      {/* Features Section */}
      <section id="features" className="section-spacing bg-white">
        <AnimatedSection className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-16 text-center">
            <h2 className="text-3xl font-bold text-shr-800">
              Why Choose SHR-Technology?
            </h2>
            <p className="mt-4 text-lg text-shr-700/70">
              We connect local businesses with the right marketing agents to
              drive growth and success.
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-3">
            {features.map((feature, index) => (
              <AnimatedSection
                key={feature.title}
                delay={index * 200}
                direction={index % 2 === 0 ? "left" : "right"}
              >
                <div className="group relative rounded-xl bg-white p-6 shadow-xl transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl">
                  <div
                    className={`absolute left-0 top-0 h-1 w-full ${feature.color} rounded-t-xl transition-all duration-300 group-hover:h-2`}
                  />
                  <div
                    className={`flex h-12 w-12 items-center justify-center rounded-lg ${feature.color} mb-4 text-white`}
                  >
                    <feature.icon className="h-6 w-6" />
                  </div>
                  <h3 className="mb-2 text-xl font-semibold text-shr-800">
                    {feature.title}
                  </h3>
                  <p className="text-shr-700/70">{feature.description}</p>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </AnimatedSection>
      </section>

      {/* CTA Section */}
      <section id="cta" className="section-spacing">
        <AnimatedSection
          direction="up"
          className="bg-gradient-to-r from-shr-primary to-shr-accent1"
        >
          <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:flex lg:items-center lg:justify-between lg:px-8 lg:py-16">
            <div>
              <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
                <span className="block">Ready to grow your business?</span>
                <span className="block text-shr-secondary">
                  Start your journey today.
                </span>
              </h2>
              <p className="mt-4 text-lg text-white/80">
                Join thousands of successful local businesses already using
                SHR-Technology.
              </p>
            </div>
            <div className="mt-8 flex flex-shrink-0 gap-4 lg:mt-0">
              <Link
                to="/get-started"
                className="inline-flex items-center justify-center rounded-lg bg-white px-6 py-3 font-medium text-shr-primary transition-all duration-300 hover:bg-shr-secondary"
              >
                Get Started
                <ChevronRight className="ml-2 h-5 w-5" />
              </Link>
            </div>
          </div>
        </AnimatedSection>
      </section>

      {/* Footer */}
      <footer className="border-t border-shr-secondary/20 bg-white">
        <AnimatedSection className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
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
        </AnimatedSection>
      </footer>
    </div>
  );
};

export default Homepage;

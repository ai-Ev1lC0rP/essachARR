import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { Menu, X, Check } from "lucide-react";

const Pricing: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState<boolean>(false);
  const [isScrolled, setIsScrolled] = useState<boolean>(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const plans = [
    {
      name: "Starter",
      price: "$99",
      description: "Perfect for small businesses just getting started",
      features: [
        "Basic marketing tools",
        "Analytics dashboard",
        "Up to 5 team members",
        "24/7 email support",
        "1 project",
      ],
    },
    {
      name: "Professional",
      price: "$199",
      description: "Ideal for growing businesses with expanding needs",
      features: [
        "Advanced marketing tools",
        "Custom analytics",
        "Up to 15 team members",
        "Priority support",
        "5 projects",
        "API access",
      ],
      popular: true,
    },
    {
      name: "Enterprise",
      price: "Custom",
      description: "Tailored solutions for large organizations",
      features: [
        "Full marketing suite",
        "Advanced analytics & reporting",
        "Unlimited team members",
        "24/7 phone support",
        "Unlimited projects",
        "Custom integrations",
        "Dedicated account manager",
      ],
    },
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
              <span className="block text-shr-800">Simple, Transparent</span>
              <span className="block bg-gradient-to-r from-shr-primary to-shr-accent1 bg-clip-text text-transparent">
                Pricing Plans
              </span>
            </h1>
            <p className="mx-auto mt-6 max-w-2xl text-lg text-shr-700/80">
              Choose the perfect plan for your business needs. All plans include
              our core features with varying levels of support and capabilities.
            </p>
          </div>
        </div>
      </div>

      {/* Pricing Grid */}
      <div className="py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 md:grid-cols-3">
            {plans.map((plan) => (
              <div
                key={plan.name}
                className={`relative rounded-xl bg-white p-8 shadow-xl ${
                  plan.popular ? "ring-2 ring-shr-primary" : ""
                }`}
              >
                {plan.popular && (
                  <div className="absolute right-6 top-0 -translate-y-1/2 transform">
                    <div className="inline-flex rounded-full bg-shr-primary px-4 py-1 text-sm font-semibold text-white">
                      Most Popular
                    </div>
                  </div>
                )}
                <div className="text-center">
                  <h3 className="text-2xl font-bold text-shr-800">
                    {plan.name}
                  </h3>
                  <div className="mt-4 flex items-baseline justify-center">
                    <span className="text-5xl font-extrabold text-shr-800">
                      {plan.price}
                    </span>
                    {plan.price !== "Custom" && (
                      <span className="ml-1 text-xl text-shr-700">/month</span>
                    )}
                  </div>
                  <p className="mt-4 text-sm text-shr-700">
                    {plan.description}
                  </p>
                </div>
                <ul className="mt-8 space-y-4">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex items-start">
                      <div className="flex-shrink-0">
                        <Check className="h-6 w-6 text-shr-primary" />
                      </div>
                      <p className="ml-3 text-sm text-shr-700">{feature}</p>
                    </li>
                  ))}
                </ul>
                <div className="mt-8">
                  <Link
                    to="/get-started"
                    className={`block w-full rounded-lg px-6 py-3 text-center font-medium transition-all duration-300 ${
                      plan.popular
                        ? "bg-gradient-to-r from-shr-primary to-shr-accent1 text-white hover:shadow-lg hover:shadow-shr-primary/50"
                        : "bg-shr-700/10 text-shr-700 hover:bg-shr-700/20"
                    }`}
                  >
                    Get Started
                  </Link>
                </div>
              </div>
            ))}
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

export default Pricing;

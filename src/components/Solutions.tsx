import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import {
  Menu,
  X,
  Layers,
  BarChart,
  ShoppingBag,
  Users,
  Pen,
  BarChart2,
  Store,
  Palette,
  MessageSquare,
  Brain,
  Mail,
} from "lucide-react";

const Solutions: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState<boolean>(false);
  const [isScrolled, setIsScrolled] = useState<boolean>(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const solutions = [
    {
      title: "Lumi AI Assistant",
      description:
        "Your personal development partner powered by AI for growth and self-improvement.",
      icon: Brain,
      link: "/solutions/lumi",
    },
    {
      title: "Lora Email Assistant",
      description:
        "Premier AI email marketing assistant for compelling campaigns and higher conversions.",
      icon: Mail,
      link: "/solutions/lora",
    },
    {
      title: "Marketing Solutions",
      description:
        "Powerful tools to enhance your marketing strategies and reach.",
      icon: Layers,
      link: "/solutions/marketing",
    },
    {
      title: "Analytics Platform",
      description: "Data-driven insights to make informed business decisions.",
      icon: BarChart,
      link: "/solutions/analytics",
    },
    {
      title: "Commerce Suite",
      description: "Complete e-commerce solutions for modern businesses.",
      icon: ShoppingBag,
      link: "/solutions/commerce",
    },
    {
      title: "AI-Powered Recruiting",
      description:
        "Revolutionize your hiring process with intelligent job posting assistance.",
      icon: Users,
      link: "/solutions/recruiting",
    },
    {
      title: "Daria AI Copywriter",
      description:
        "Transform ideas into compelling narratives with AI-powered content creation.",
      icon: Pen,
      link: "/solutions/daria",
    },
    {
      title: "Arlo Data Analytics",
      description:
        "Your dedicated AI data analyst for accurate insights and strategic decisions.",
      icon: BarChart2,
      link: "/solutions/arlo",
    },
    {
      title: "Nova eCommerce AI",
      description:
        "Amplify your online store with AI-powered optimization and insights.",
      icon: Store,
      link: "/solutions/nova",
    },
    {
      title: "Dizzy Creative AI",
      description:
        "Your creative AI assistant for visual storytelling and multimedia magic.",
      icon: Palette,
      link: "/solutions/dizzy",
    },
    {
      title: "Chime Social Media AI",
      description:
        "Your ultimate AI-powered social media assistant for seamless content management.",
      icon: MessageSquare,
      link: "/solutions/chime",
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
              <span className="block text-shr-800">Powerful Solutions for</span>
              <span className="block bg-gradient-to-r from-shr-primary to-shr-accent1 bg-clip-text text-transparent">
                Modern Businesses
              </span>
            </h1>
            <p className="mx-auto mt-6 max-w-2xl text-lg text-shr-700/80">
              Discover our comprehensive suite of solutions designed to help
              your business thrive in the digital age.
            </p>
          </div>
        </div>
      </div>

      {/* Solutions Grid */}
      <div className="bg-white py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {solutions.map((solution) => (
              <Link
                key={solution.title}
                to={solution.link}
                className="group relative rounded-xl bg-white p-6 shadow-xl transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl"
              >
                <div className="absolute left-0 top-0 h-1 w-full rounded-t-xl bg-shr-primary transition-all duration-300 group-hover:h-2" />
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-shr-primary text-white">
                  <solution.icon className="h-6 w-6" />
                </div>
                <h3 className="mb-2 text-xl font-semibold text-shr-800">
                  {solution.title}
                </h3>
                <p className="text-shr-700/70">{solution.description}</p>
              </Link>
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
                    to="/solutions/lumi"
                    className="text-shr-700/70 transition-colors duration-300 hover:text-shr-primary"
                  >
                    Lumi AI
                  </Link>
                </li>
                <li>
                  <Link
                    to="/solutions/lora"
                    className="text-shr-700/70 transition-colors duration-300 hover:text-shr-primary"
                  >
                    Lora Email
                  </Link>
                </li>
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
                <li>
                  <Link
                    to="/solutions/recruiting"
                    className="text-shr-700/70 transition-colors duration-300 hover:text-shr-primary"
                  >
                    AI Recruiting
                  </Link>
                </li>
                <li>
                  <Link
                    to="/solutions/daria"
                    className="text-shr-700/70 transition-colors duration-300 hover:text-shr-primary"
                  >
                    Daria AI
                  </Link>
                </li>
                <li>
                  <Link
                    to="/solutions/arlo"
                    className="text-shr-700/70 transition-colors duration-300 hover:text-shr-primary"
                  >
                    Arlo Analytics
                  </Link>
                </li>
                <li>
                  <Link
                    to="/solutions/nova"
                    className="text-shr-700/70 transition-colors duration-300 hover:text-shr-primary"
                  >
                    Nova eCommerce
                  </Link>
                </li>
                <li>
                  <Link
                    to="/solutions/dizzy"
                    className="text-shr-700/70 transition-colors duration-300 hover:text-shr-primary"
                  >
                    Dizzy Creative
                  </Link>
                </li>
                <li>
                  <Link
                    to="/solutions/chime"
                    className="text-shr-700/70 transition-colors duration-300 hover:text-shr-primary"
                  >
                    Chime Social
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

export default Solutions;

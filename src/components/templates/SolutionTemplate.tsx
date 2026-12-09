import React from "react";
import { LucideIcon } from "lucide-react";
import { Link } from "react-router-dom";

// Types for solution page data
interface Feature {
  icon: LucideIcon;
  title: string;
  description: string;
}

interface Stat {
  value: string;
  label: string;
}

interface Step {
  number: string;
  title: string;
  description: string;
}

interface SolutionPageProps {
  // Main content
  title: string;
  subtitle: string;
  description: string;

  // Features section
  features: Feature[];

  // Stats section
  stats: Stat[];

  // How it works steps
  steps?: Step[];

  // Additional sections data
  benefits?: Array<{
    title: string;
    description: string;
  }>;

  // Route for CTA
  ctaLink: string;
}

/**
 * Solution Page Template
 *
 * This template provides a consistent structure for solution pages.
 * To use this template:
 * 1. Import and rename this component
 * 2. Define your solution-specific data
 * 3. Customize sections as needed while maintaining the overall structure
 * 4. Add any additional sections specific to your solution
 */
const SolutionTemplate: React.FC<SolutionPageProps> = ({
  title,
  subtitle,
  description,
  features,
  stats,
  steps,
  benefits,
  ctaLink,
}) => {
  return (
    <div className="min-h-screen bg-gradient-radial from-white via-shr-50/30 to-shr-100/20">
      {/* Hero Section */}
      <div className="relative pb-16 pt-24 sm:pt-32 lg:pt-40">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl font-bold sm:text-5xl lg:text-6xl">
              <span className="block text-shr-800">{title}</span>
              <span className="block bg-gradient-to-r from-shr-primary to-shr-accent1 bg-clip-text text-transparent">
                {subtitle}
              </span>
            </h1>
            <p className="mx-auto mt-6 max-w-2xl text-lg text-shr-700/80">
              {description}
            </p>
          </div>
        </div>
      </div>

      {/* Stats Section */}
      <div className="bg-white py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            {stats.map((stat) => (
              <div
                key={stat.value}
                className="rounded-xl bg-white p-6 shadow-lg transition-shadow duration-300 hover:shadow-xl"
              >
                <div className="mb-2 text-2xl font-bold text-shr-primary">
                  {stat.value}
                </div>
                <p className="text-shr-700/70">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Features Section */}
      <div className="bg-gradient-to-b from-white to-shr-50/10 py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="mb-12 text-center text-3xl font-bold text-shr-800">
            Key Features
          </h2>
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            {features.map((feature) => (
              <div
                key={feature.title}
                className="rounded-xl bg-white p-6 shadow-lg transition-shadow duration-300 hover:shadow-xl"
              >
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-shr-primary text-white">
                  <feature.icon className="h-6 w-6" />
                </div>
                <h3 className="mb-2 text-xl font-semibold text-shr-800">
                  {feature.title}
                </h3>
                <p className="text-shr-700/70">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* How It Works Section (Optional) */}
      {steps && (
        <div className="bg-white py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <h2 className="mb-12 text-center text-3xl font-bold text-shr-800">
              How It Works
            </h2>
            <div className="grid gap-8 md:grid-cols-3 lg:grid-cols-5">
              {steps.map((step) => (
                <div
                  key={step.title}
                  className="relative rounded-xl bg-white p-6 shadow-lg transition-shadow duration-300 hover:shadow-xl"
                >
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 transform">
                    <div className="flex h-8 w-8 items-center justify-center rounded-full bg-shr-primary font-bold text-white">
                      {step.number}
                    </div>
                  </div>
                  <h3 className="mb-2 mt-4 text-xl font-semibold text-shr-800">
                    {step.title}
                  </h3>
                  <p className="text-shr-700/70">{step.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Benefits Section (Optional) */}
      {benefits && (
        <div className="bg-gradient-to-b from-white to-shr-50/10 py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <h2 className="mb-12 text-center text-3xl font-bold text-shr-800">
              Benefits
            </h2>
            <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
              {benefits.map((benefit) => (
                <div
                  key={benefit.title}
                  className="rounded-xl bg-white p-6 shadow-lg transition-shadow duration-300 hover:shadow-xl"
                >
                  <h3 className="mb-2 text-xl font-semibold text-shr-800">
                    {benefit.title}
                  </h3>
                  <p className="text-shr-700/70">{benefit.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* CTA Section */}
      <div className="bg-gradient-to-b from-shr-50/10 to-white py-16">
        <div className="mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
          <h2 className="mb-6 text-3xl font-bold text-shr-800">
            Ready to Get Started?
          </h2>
          <p className="mx-auto mb-8 max-w-2xl text-lg text-shr-700/80">
            Transform your business with our powerful solution.
          </p>
          <Link
            to={ctaLink}
            className="inline-block rounded-lg bg-gradient-to-r from-shr-primary to-shr-accent1 px-8 py-3 text-white shadow-lg transition-all duration-300 hover:scale-105 hover:shadow-shr-primary/50"
          >
            Get Started
          </Link>
          <p className="mt-4 text-sm text-shr-700/60">
            *14-day money-back guarantee included
          </p>
        </div>
      </div>
    </div>
  );
};

export default SolutionTemplate;

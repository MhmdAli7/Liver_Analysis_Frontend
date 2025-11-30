import { Link } from "react-router-dom";
import {
  Activity,
  Calculator,
  Scan,
  History,
  ArrowRight,
  Heart,
  Shield,
  Brain,
} from "lucide-react";

const Home = () => {
  const features = [
    {
      icon: Calculator,
      title: "Risk Assessment",
      description:
        "Evaluate liver cancer risk based on clinical and lifestyle data",
      color: "from-blue-500 to-blue-600",
      path: "/risk-calculator",
    },
    {
      icon: Scan,
      title: "CT Analysis",
      description: "AI-powered tumor detection and segmentation from CT scans",
      color: "from-purple-500 to-purple-600",
      path: "/ct-analysis",
    },
    {
      icon: History,
      title: "Analysis History",
      description: "Track and review your past assessments and scan results",
      color: "from-teal-500 to-teal-600",
      path: "/history",
    },
  ];

  const benefits = [
    {
      icon: Heart,
      title: "Patient-Centered",
      description: "Designed with patient care and user experience in mind",
    },
    {
      icon: Shield,
      title: "Secure & Private",
      description:
        "Your health data is stored securely with full privacy protection",
    },
    {
      icon: Brain,
      title: "AI-Powered",
      description:
        "Leveraging advanced machine learning for accurate predictions",
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-primary-50 to-blue-50">
      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
          <div className="text-center">
            {/* Logo Animation */}
            <div className="inline-flex items-center justify-center w-24 h-24 bg-gradient-to-br from-primary-500 to-primary-700 rounded-full mb-8 shadow-2xl animate-pulse">
              <Activity className="w-12 h-12 text-white" />
            </div>

            {/* Main Heading */}
            <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
              Liver Health
              <span className="bg-gradient-to-r from-primary-600 to-blue-600 bg-clip-text text-transparent">
                {" "}
                Analysis Suite
              </span>
            </h1>

            <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-8">
              Advanced AI-powered tools for liver cancer risk assessment and
              tumor detection. Combining clinical data analysis with
              cutting-edge computer vision technology.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/risk-calculator"
                className="inline-flex items-center justify-center px-8 py-4 bg-primary-600 hover:bg-primary-700 text-white font-semibold rounded-lg shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 transition-all duration-200 space-x-2"
              >
                <Calculator className="w-5 h-5" />
                <span>Start Risk Assessment</span>
                <ArrowRight className="w-5 h-5" />
              </Link>
              <Link
                to="/ct-analysis"
                className="inline-flex items-center justify-center px-8 py-4 bg-white hover:bg-gray-50 text-primary-700 font-semibold rounded-lg shadow-lg hover:shadow-xl border-2 border-primary-200 transform hover:-translate-y-0.5 transition-all duration-200 space-x-2"
              >
                <Scan className="w-5 h-5" />
                <span>Analyze CT Scan</span>
              </Link>
            </div>
          </div>
        </div>

        {/* Decorative Elements */}
        <div className="absolute top-0 left-0 w-64 h-64 bg-primary-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob"></div>
        <div className="absolute top-0 right-0 w-64 h-64 bg-blue-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob animation-delay-2000"></div>
        <div className="absolute bottom-0 left-1/2 w-64 h-64 bg-purple-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob animation-delay-4000"></div>
      </section>

      {/* Features Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Comprehensive Analysis Tools
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Everything you need for liver health monitoring and analysis in one
            place
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <Link
                key={index}
                to={feature.path}
                className="group card hover:shadow-2xl transform hover:-translate-y-1 transition-all duration-300 cursor-pointer border-2 border-transparent hover:border-primary-300"
              >
                <div
                  className={`w-16 h-16 bg-gradient-to-br ${feature.color} rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300 shadow-lg`}
                >
                  <Icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-primary-700 transition-colors">
                  {feature.title}
                </h3>
                <p className="text-gray-600 mb-4">{feature.description}</p>
                <div className="flex items-center text-primary-600 font-medium group-hover:text-primary-700">
                  <span>Get Started</span>
                  <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* Benefits Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="card bg-gradient-to-br from-primary-600 to-blue-700 text-white">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Why Choose Our Platform?
            </h2>
            <p className="text-primary-100 text-lg max-w-2xl mx-auto">
              Built with the latest technology and medical best practices
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {benefits.map((benefit, index) => {
              const Icon = benefit.icon;
              return (
                <div key={index} className="text-center">
                  <div className="w-16 h-16 bg-white bg-opacity-20 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Icon className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-xl font-bold mb-2">{benefit.title}</h3>
                  <p className="text-primary-100">{benefit.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="card bg-gradient-to-r from-gray-50 to-primary-50 border-2 border-primary-200 text-center">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            Ready to Get Started?
          </h2>
          <p className="text-lg text-gray-600 mb-8 max-w-2xl mx-auto">
            Begin your liver health assessment today with our advanced
            AI-powered tools
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/risk-calculator"
              className="inline-flex items-center justify-center px-8 py-3 bg-primary-600 hover:bg-primary-700 text-white font-semibold rounded-lg shadow-md hover:shadow-lg transition-all space-x-2"
            >
              <Calculator className="w-5 h-5" />
              <span>Calculate Risk</span>
            </Link>
            <Link
              to="/ct-analysis"
              className="inline-flex items-center justify-center px-8 py-3 bg-white hover:bg-gray-50 text-primary-700 font-semibold rounded-lg shadow-md hover:shadow-lg border border-primary-300 transition-all space-x-2"
            >
              <Scan className="w-5 h-5" />
              <span>Analyze CT Scan</span>
            </Link>
          </div>
        </div>
      </section>

      {/* Footer Disclaimer */}
      <footer className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 border-t border-gray-200">
        {/* Academic Project Section */}
        <div className="mb-8 bg-white rounded-lg shadow-md p-6 border border-primary-100">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            {/* University Logo */}
            <div className="flex-shrink-0">
              <img
                src="/logo.png"
                alt="University Logo"
                className="h-20 w-auto object-contain"
              />
            </div>

            {/* Project Info */}
            <div className="flex-1 text-center md:text-left">
              <h3 className="text-lg font-bold text-gray-900 mb-3">
                Academic Research Project
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-sm text-gray-700">
                <div>
                  <span className="font-semibold text-primary-700">
                    University:
                  </span>{" "}
                  <a
                    href="https://liu.edu.lb/LIU/"
                    className="text-gray-600 hover:underline"
                  >
                    Lebanese International University
                  </a>
                </div>
                <div>
                  <span className="font-semibold text-primary-700">
                    Course:
                  </span>{" "}
                  <span className="text-gray-600">
                    Masters Project - CSCI598
                  </span>
                </div>
                <div>
                  <span className="font-semibold text-primary-700">
                    Student:
                  </span>{" "}
                  <span className="text-gray-600">Mohammad Ali Allaban</span>
                </div>
                <div>
                  <span className="font-semibold text-primary-700">
                    Supervisor:
                  </span>{" "}
                  <span className="text-gray-600">Dr. Samira Abboud</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Medical Disclaimer */}
        <p className="text-center text-sm text-gray-500">
          <strong>Medical Disclaimer:</strong> This platform is for educational
          and research purposes only. Results should not replace professional
          medical advice, diagnosis, or treatment. Always consult qualified
          healthcare providers for medical concerns.
        </p>
      </footer>
    </div>
  );
};

export default Home;

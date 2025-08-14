import React from 'react';
import { 
  Heart, 
  Shield, 
  Zap, 
  BarChart3, 
  Clock, 
  Users,
  ArrowRight,
  CheckCircle,
  FileText,
  Eye,
  Lock
} from 'lucide-react';

interface LandingProps {
  onEnter: () => void;
}

const Landing: React.FC<LandingProps> = ({ onEnter }) => {
  const features = [
    {
      icon: Shield,
      title: 'HIPAA Compliant',
      description: 'Automated compliance validation with comprehensive audit trails'
    },
    {
      icon: Zap,
      title: 'Real-time Processing',
      description: 'Process documents in minutes, not days or weeks'
    },
    {
      icon: Eye,
      title: 'Context-Aware Privacy',
      description: 'Intelligent redaction that understands medical context'
    },
    {
      icon: FileText,
      title: 'Multi-Modal Support',
      description: 'PDF, DICOM, HL7 FHIR, images, and more'
    },
    {
      icon: Users,
      title: 'EMR Integration',
      description: 'Seamless integration with Epic, Cerner, and other systems'
    },
    {
      icon: BarChart3,
      title: 'Advanced Analytics',
      description: 'Comprehensive reporting and compliance monitoring'
    }
  ];

  const stats = [
    { label: 'Processing Time Reduction', value: '95%', icon: Clock },
    { label: 'Compliance Accuracy', value: '99.8%', icon: Shield },
    { label: 'Healthcare Organizations', value: '500+', icon: Heart },
    { label: 'Documents Processed', value: '10M+', icon: FileText }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-green-50">
      {/* Navigation */}
      <nav className="bg-white/80 backdrop-blur-sm border-b border-gray-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="p-2 bg-blue-600 rounded-lg">
                <Heart className="h-6 w-6 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-gray-900">MedVault</h1>
                <p className="text-xs text-gray-500">Healthcare Document Privacy Pipeline</p>
              </div>
            </div>
            <button
              onClick={onEnter}
              className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors flex items-center space-x-2"
            >
              <span>Enter Platform</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-6 py-20">
        <div className="text-center mb-16">
          <h1 className="text-5xl font-bold text-gray-900 mb-6">
            Healthcare Document Privacy
            <span className="text-blue-600"> Revolutionized</span>
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-8">
            Transform your healthcare organization's document privacy processes with AI-powered automation. 
            Eliminate manual redaction, accelerate research, and ensure HIPAA compliance with MedVault.
          </p>
          <div className="flex justify-center space-x-4">
            <button
              onClick={onEnter}
              className="bg-blue-600 text-white px-8 py-4 rounded-lg text-lg font-semibold hover:bg-blue-700 transition-colors flex items-center space-x-2"
            >
              <span>Start Free Trial</span>
              <ArrowRight className="h-5 w-5" />
            </button>
            <button className="border border-gray-300 text-gray-700 px-8 py-4 rounded-lg text-lg font-semibold hover:bg-gray-50 transition-colors">
              Watch Demo
            </button>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-20">
          {stats.map((stat, index) => (
            <div key={index} className="bg-white p-6 rounded-xl shadow-lg border border-gray-100 text-center">
              <div className="flex justify-center mb-4">
                <div className="p-3 bg-blue-50 rounded-lg">
                  <stat.icon className="h-6 w-6 text-blue-600" />
                </div>
              </div>
              <h3 className="text-3xl font-bold text-gray-900 mb-2">{stat.value}</h3>
              <p className="text-gray-600">{stat.label}</p>
            </div>
          ))}
        </div>

        {/* Problem Statement */}
        <div className="bg-white rounded-2xl shadow-xl p-12 mb-20 border border-gray-100">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">The Healthcare Privacy Challenge</h2>
            <p className="text-xl text-gray-600">Current manual processes are slow, expensive, and error-prone</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <div className="space-y-6">
              <h3 className="text-xl font-semibold text-red-600 mb-4">Current Problems</h3>
              <div className="space-y-4">
                <div className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-red-500 rounded-full mt-2"></div>
                  <div>
                    <p className="font-medium text-gray-900">Massive Time Waste</p>
                    <p className="text-gray-600">4,000-7,500 hours monthly on manual redaction</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-red-500 rounded-full mt-2"></div>
                  <div>
                    <p className="font-medium text-gray-900">Research Delays</p>
                    <p className="text-gray-600">6-12 months for data deidentification</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-red-500 rounded-full mt-2"></div>
                  <div>
                    <p className="font-medium text-gray-900">Patient Access Barriers</p>
                    <p className="text-gray-600">30-45 day waiting periods for records</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-red-500 rounded-full mt-2"></div>
                  <div>
                    <p className="font-medium text-gray-900">Compliance Risks</p>
                    <p className="text-gray-600">15-25% error rates, $7.8M average breach cost</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="space-y-6">
              <h3 className="text-xl font-semibold text-green-600 mb-4">MedVault Solution</h3>
              <div className="space-y-4">
                <div className="flex items-start space-x-3">
                  <CheckCircle className="w-5 h-5 text-green-500 mt-0.5" />
                  <div>
                    <p className="font-medium text-gray-900">95% Time Reduction</p>
                    <p className="text-gray-600">2-3 minutes vs 8-15 hours per document</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <CheckCircle className="w-5 h-5 text-green-500 mt-0.5" />
                  <div>
                    <p className="font-medium text-gray-900">40% Research Acceleration</p>
                    <p className="text-gray-600">15 months vs 24+ months timeline</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <CheckCircle className="w-5 h-5 text-green-500 mt-0.5" />
                  <div>
                    <p className="font-medium text-gray-900">Real-time Patient Access</p>
                    <p className="text-gray-600">Same-day record availability</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <CheckCircle className="w-5 h-5 text-green-500 mt-0.5" />
                  <div>
                    <p className="font-medium text-gray-900">99.8% Accuracy</p>
                    <p className="text-gray-600">Automated compliance validation</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Features */}
        <div className="mb-20">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Comprehensive Healthcare Privacy Solutions</h2>
            <p className="text-xl text-gray-600">Advanced AI meets healthcare expertise</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <div key={index} className="bg-white p-8 rounded-xl shadow-lg border border-gray-100 hover:shadow-xl transition-shadow">
                <div className="flex justify-center mb-6">
                  <div className="p-4 bg-blue-50 rounded-xl">
                    <feature.icon className="h-8 w-8 text-blue-600" />
                  </div>
                </div>
                <h3 className="text-xl font-semibold text-gray-900 text-center mb-4">{feature.title}</h3>
                <p className="text-gray-600 text-center">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="bg-gradient-to-r from-blue-600 to-green-600 rounded-2xl p-12 text-center text-white">
          <h2 className="text-3xl font-bold mb-4">Ready to Transform Your Healthcare Privacy Processes?</h2>
          <p className="text-xl mb-8 opacity-90">Join 500+ healthcare organizations already using MedVault</p>
          <button
            onClick={onEnter}
            className="bg-white text-blue-600 px-8 py-4 rounded-lg text-lg font-semibold hover:bg-gray-50 transition-colors inline-flex items-center space-x-2"
          >
            <span>Enter MedVault Platform</span>
            <ArrowRight className="h-5 w-5" />
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="p-2 bg-blue-600 rounded-lg">
                <Heart className="h-6 w-6 text-white" />
              </div>
              <div>
                <h3 className="font-bold">MedVault</h3>
                <p className="text-sm text-gray-400">Healthcare Document Privacy Pipeline</p>
              </div>
            </div>
            <div className="flex items-center space-x-6 text-sm text-gray-400">
              <span>© 2025 MedVault. All rights reserved.</span>
              <div className="flex items-center space-x-1">
                <Lock className="h-4 w-4" />
                <span>HIPAA Compliant</span>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Landing;
import React from 'react';
import { 
  MapPin, 
  Users, 
  BookOpen, 
  BarChart3, 
  Smartphone, 
  Globe,
  Heart,
  Shield,
  Zap
} from 'lucide-react';

const Features: React.FC = () => {
  const features = [
    {
      icon: MapPin,
      title: 'Integrated Aid Mapping',
      description: 'Geo-tagged platform mapping underserved communities based on poverty, hunger, and education indicators.',
      color: 'text-red-500',
      bgColor: 'bg-red-50',
      module: 'FeedConnect'
    },
    {
      icon: Smartphone,
      title: 'Crowdsourced Need Identification',
      description: 'Citizens and field workers report food insecurity, dropout cases, or infrastructure gaps via mobile app.',
      color: 'text-orange-500',
      bgColor: 'bg-orange-50',
      module: 'Community'
    },
    {
      icon: Users,
      title: 'Partnership Matchmaking',
      description: 'Connect volunteers, educators, donors, and service providers with organizations needing help.',
      color: 'text-green-500',
      bgColor: 'bg-green-50',
      module: 'EmpowerBridge'
    },
    {
      icon: BookOpen,
      title: 'Education & Meal Tracker',
      description: 'Schools log attendance, meal distribution, and educational outcomes for vulnerable communities.',
      color: 'text-blue-500',
      bgColor: 'bg-blue-50',
      module: 'EduBridge'
    },
    {
      icon: BarChart3,
      title: 'Transparency Dashboard',
      description: 'Visual dashboards showing children fed, educated, and lifted from poverty through partnerships.',
      color: 'text-purple-500',
      bgColor: 'bg-purple-50',
      module: 'Impact'
    },
    {
      icon: Globe,
      title: 'Learning & Awareness Hub',
      description: 'Educational content in regional languages on nutrition, hygiene, digital skills, and rights.',
      color: 'text-indigo-500',
      bgColor: 'bg-indigo-50',
      module: 'Education'
    }
  ];

  return (
    <div className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h2 className="text-3xl font-extrabold text-gray-900 sm:text-4xl">
            Comprehensive Platform Features
          </h2>
          <p className="mt-4 max-w-2xl mx-auto text-xl text-gray-500">
            Six integrated modules working together to create sustainable impact in underserved communities
          </p>
        </div>

        <div className="mt-16">
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <div
                  key={index}
                  className="relative group bg-white p-6 rounded-xl border border-gray-200 hover:border-gray-300 hover:shadow-lg transition-all duration-200 transform hover:-translate-y-1"
                >
                  <div className={`inline-flex p-3 rounded-lg ${feature.bgColor} mb-4`}>
                    <Icon className={`h-6 w-6 ${feature.color}`} />
                  </div>
                  
                  <div className="mb-2">
                    <span className={`inline-block px-2 py-1 text-xs font-medium rounded-full ${feature.bgColor} ${feature.color}`}>
                      {feature.module}
                    </span>
                  </div>
                  
                  <h3 className="text-lg font-medium text-gray-900 mb-2">
                    {feature.title}
                  </h3>
                  
                  <p className="text-gray-500 text-sm leading-relaxed">
                    {feature.description}
                  </p>

                  <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity">
                    <div className={`w-2 h-2 rounded-full ${feature.color.replace('text-', 'bg-')}`}></div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Additional Benefits */}
        <div className="mt-16 bg-gradient-to-r from-blue-50 to-green-50 rounded-2xl p-8">
          <div className="text-center mb-8">
            <h3 className="text-2xl font-bold text-gray-900">Why Choose Our Platform?</h3>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="text-center">
              <div className="inline-flex p-3 rounded-full bg-blue-100 mb-4">
                <Shield className="h-6 w-6 text-blue-600" />
              </div>
              <h4 className="font-semibold text-gray-900 mb-2">Secure & Verified</h4>
              <p className="text-gray-600 text-sm">KYC verification ensures authentic partnerships and secure transactions</p>
            </div>
            
            <div className="text-center">
              <div className="inline-flex p-3 rounded-full bg-green-100 mb-4">
                <Zap className="h-6 w-6 text-green-600" />
              </div>
              <h4 className="font-semibold text-gray-900 mb-2">Real-time Impact</h4>
              <p className="text-gray-600 text-sm">Live tracking and instant updates on community needs and responses</p>
            </div>
            
            <div className="text-center">
              <div className="inline-flex p-3 rounded-full bg-purple-100 mb-4">
                <Heart className="h-6 w-6 text-purple-600" />
              </div>
              <h4 className="font-semibold text-gray-900 mb-2">Community Driven</h4>
              <p className="text-gray-600 text-sm">Built by the community, for the community with multilingual support</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Features;
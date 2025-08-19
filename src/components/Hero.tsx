import React from 'react';
import { ArrowRight, Users, MapPin, BookOpen, Heart } from 'lucide-react';

interface HeroProps {
  onGetStarted: () => void;
}

const Hero: React.FC<HeroProps> = ({ onGetStarted }) => {
  return (
    <div className="relative bg-gradient-to-br from-blue-50 via-white to-green-50 overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="relative z-10 pb-8 sm:pb-16 md:pb-20 lg:max-w-2xl lg:w-full lg:pb-28 xl:pb-32">
          <main className="mt-10 mx-auto max-w-7xl px-4 sm:mt-12 sm:px-6 md:mt-16 lg:mt-20 lg:px-8 xl:mt-28">
            <div className="sm:text-center lg:text-left">
              <h1 className="text-4xl tracking-tight font-extrabold text-gray-900 sm:text-5xl md:text-6xl">
                <span className="block xl:inline">Unite to Combat</span>{' '}
                <span className="block text-transparent bg-clip-text bg-gradient-to-r from-red-600 via-green-600 to-blue-600 xl:inline">
                  Poverty, Hunger & Education Gaps
                </span>
              </h1>
              <p className="mt-3 text-base text-gray-500 sm:mt-5 sm:text-lg sm:max-w-xl sm:mx-auto md:mt-5 md:text-xl lg:mx-0">
                A unified digital platform fostering collaboration between citizens, NGOs, donors, and service providers 
                to create lasting impact in underserved communities through real-time coordination and transparent resource allocation.
              </p>
              
              {/* Key Stats */}
              <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-4">
                <div className="text-center">
                  <div className="text-2xl font-bold text-red-600">15K+</div>
                  <div className="text-sm text-gray-500">Meals Provided</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-green-600">8K+</div>
                  <div className="text-sm text-gray-500">Lives Empowered</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-blue-600">12K+</div>
                  <div className="text-sm text-gray-500">Students Educated</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-purple-600">200+</div>
                  <div className="text-sm text-gray-500">Active Partners</div>
                </div>
              </div>

              <div className="mt-8 sm:mt-8 sm:flex sm:justify-center lg:justify-start">
                <div className="rounded-md shadow">
                  <button
                    onClick={onGetStarted}
                    className="w-full flex items-center justify-center px-8 py-3 border border-transparent text-base font-medium rounded-md text-white bg-gradient-to-r from-blue-600 to-green-600 hover:from-blue-700 hover:to-green-700 md:py-4 md:text-lg md:px-10 transition-all duration-200 transform hover:scale-105"
                  >
                    Get Started
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </button>
                </div>
                <div className="mt-3 sm:mt-0 sm:ml-3">
                  <button className="w-full flex items-center justify-center px-8 py-3 border border-gray-300 text-base font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 md:py-4 md:text-lg md:px-10 transition-colors">
                    Watch Demo
                  </button>
                </div>
              </div>
            </div>
          </main>
        </div>
      </div>
      
      {/* Right side illustration */}
      <div className="lg:absolute lg:inset-y-0 lg:right-0 lg:w-1/2">
        <div className="h-56 w-full sm:h-72 md:h-96 lg:w-full lg:h-full bg-gradient-to-br from-blue-100 to-green-100 flex items-center justify-center">
          <div className="grid grid-cols-2 gap-8 p-8">
            <div className="bg-white rounded-lg p-6 shadow-lg transform rotate-3 hover:rotate-0 transition-transform">
              <Heart className="h-8 w-8 text-red-500 mb-2" />
              <h3 className="font-semibold text-gray-900">FeedConnect</h3>
              <p className="text-sm text-gray-600">Combat hunger through community coordination</p>
            </div>
            <div className="bg-white rounded-lg p-6 shadow-lg transform -rotate-3 hover:rotate-0 transition-transform">
              <Users className="h-8 w-8 text-green-500 mb-2" />
              <h3 className="font-semibold text-gray-900">EmpowerBridge</h3>
              <p className="text-sm text-gray-600">Connect services with those in need</p>
            </div>
            <div className="bg-white rounded-lg p-6 shadow-lg transform rotate-2 hover:rotate-0 transition-transform">
              <BookOpen className="h-8 w-8 text-blue-500 mb-2" />
              <h3 className="font-semibold text-gray-900">EduBridge</h3>
              <p className="text-sm text-gray-600">Bridge education gaps with technology</p>
            </div>
            <div className="bg-white rounded-lg p-6 shadow-lg transform -rotate-2 hover:rotate-0 transition-transform">
              <MapPin className="h-8 w-8 text-purple-500 mb-2" />
              <h3 className="font-semibold text-gray-900">Impact Tracking</h3>
              <p className="text-sm text-gray-600">Transparent, real-time progress monitoring</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;
import React, { useState } from 'react';
import { 
  Users, 
  Heart, 
  Briefcase, 
  GraduationCap, 
  Search, 
  Filter,
  MapPin,
  Clock,
  Star,
  CheckCircle
} from 'lucide-react';

const PartnershipHub: React.FC = () => {
  const [activeTab, setActiveTab] = useState('volunteers');
  const [selectedSkill, setSelectedSkill] = useState('all');

  const tabs = [
    { id: 'volunteers', label: 'Volunteers', icon: Heart, count: 1240 },
    { id: 'donors', label: 'Donors', icon: Users, count: 856 },
    { id: 'services', label: 'Service Providers', icon: Briefcase, count: 324 },
    { id: 'educators', label: 'Educators', icon: GraduationCap, count: 567 }
  ];

  const volunteers = [
    {
      id: 1,
      name: 'Priya Sharma',
      skills: ['Teaching', 'Community Outreach'],
      location: 'Delhi',
      availability: 'Weekends',
      rating: 4.8,
      completedProjects: 12,
      image: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop',
      verified: true
    },
    {
      id: 2,
      name: 'Rajesh Kumar',
      skills: ['Healthcare', 'Medical Camps'],
      location: 'Mumbai',
      availability: 'Flexible',
      rating: 4.9,
      completedProjects: 18,
      image: 'https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop',
      verified: true
    },
    {
      id: 3,
      name: 'Anita Desai',
      skills: ['Nutrition', 'Child Care'],
      location: 'Bangalore',
      availability: 'Mornings',
      rating: 4.7,
      completedProjects: 8,
      image: 'https://images.pexels.com/photos/1181686/pexels-photo-1181686.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop',
      verified: true
    }
  ];

  const donors = [
    {
      id: 1,
      name: 'Tech Solutions Pvt Ltd',
      type: 'Corporate',
      focus: ['Education', 'Technology'],
      totalDonated: '₹2,50,000',
      lastDonation: '2 days ago',
      verified: true
    },
    {
      id: 2,
      name: 'Meera Foundation',
      type: 'Foundation',
      focus: ['Healthcare', 'Nutrition'],
      totalDonated: '₹5,80,000',
      lastDonation: '1 week ago',
      verified: true
    }
  ];

  const serviceProviders = [
    {
      id: 1,
      name: 'HealthCare Plus',
      services: ['Medical Camps', 'Health Checkups'],
      location: 'Pan India',
      rating: 4.6,
      completedServices: 45,
      verified: true
    },
    {
      id: 2,
      name: 'EduTech Solutions',
      services: ['Digital Training', 'Computer Literacy'],
      location: 'Metro Cities',
      rating: 4.8,
      completedServices: 32,
      verified: true
    }
  ];

  const educators = [
    {
      id: 1,
      name: 'Dr. Sunita Rao',
      subjects: ['Mathematics', 'Science'],
      experience: '15 years',
      location: 'Chennai',
      studentsImpacted: 450,
      verified: true
    },
    {
      id: 2,
      name: 'Amit Patel',
      subjects: ['English', 'Computer Science'],
      experience: '8 years',
      location: 'Ahmedabad',
      studentsImpacted: 280,
      verified: true
    }
  ];

  const skillFilters = [
    'all', 'Teaching', 'Healthcare', 'Technology', 'Community Outreach', 
    'Nutrition', 'Legal Aid', 'Counseling', 'Skill Training'
  ];

  const renderVolunteers = () => (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {volunteers.map((volunteer) => (
        <div key={volunteer.id} className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 hover:shadow-md transition-shadow">
          <div className="flex items-center mb-4">
            <img
              src={volunteer.image}
              alt={volunteer.name}
              className="w-12 h-12 rounded-full object-cover mr-3"
            />
            <div className="flex-1">
              <div className="flex items-center">
                <h3 className="font-medium text-gray-900">{volunteer.name}</h3>
                {volunteer.verified && (
                  <CheckCircle className="h-4 w-4 text-green-500 ml-1" />
                )}
              </div>
              <div className="flex items-center text-sm text-gray-500">
                <MapPin className="h-3 w-3 mr-1" />
                {volunteer.location}
              </div>
            </div>
          </div>

          <div className="mb-4">
            <div className="flex flex-wrap gap-1 mb-2">
              {volunteer.skills.map((skill, index) => (
                <span key={index} className="px-2 py-1 bg-green-100 text-green-800 text-xs rounded-full">
                  {skill}
                </span>
              ))}
            </div>
            <div className="flex items-center justify-between text-sm text-gray-500">
              <span className="flex items-center">
                <Clock className="h-3 w-3 mr-1" />
                {volunteer.availability}
              </span>
              <span className="flex items-center">
                <Star className="h-3 w-3 mr-1 text-yellow-500" />
                {volunteer.rating}
              </span>
            </div>
          </div>

          <div className="flex items-center justify-between mb-4">
            <span className="text-sm text-gray-600">
              {volunteer.completedProjects} projects completed
            </span>
          </div>

          <button className="w-full bg-green-600 text-white py-2 rounded-md font-medium hover:bg-green-700 transition-colors">
            Connect
          </button>
        </div>
      ))}
    </div>
  );

  const renderDonors = () => (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      {donors.map((donor) => (
        <div key={donor.id} className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-4">
            <div>
              <div className="flex items-center">
                <h3 className="font-medium text-gray-900">{donor.name}</h3>
                {donor.verified && (
                  <CheckCircle className="h-4 w-4 text-green-500 ml-1" />
                )}
              </div>
              <span className="text-sm text-gray-500">{donor.type}</span>
            </div>
            <div className="text-right">
              <div className="text-lg font-semibold text-green-600">{donor.totalDonated}</div>
              <div className="text-xs text-gray-500">Total Donated</div>
            </div>
          </div>

          <div className="mb-4">
            <div className="flex flex-wrap gap-1 mb-2">
              {donor.focus.map((area, index) => (
                <span key={index} className="px-2 py-1 bg-blue-100 text-blue-800 text-xs rounded-full">
                  {area}
                </span>
              ))}
            </div>
            <div className="text-sm text-gray-500">
              Last donation: {donor.lastDonation}
            </div>
          </div>

          <button className="w-full bg-blue-600 text-white py-2 rounded-md font-medium hover:bg-blue-700 transition-colors">
            Partner with Us
          </button>
        </div>
      ))}
    </div>
  );

  const renderServiceProviders = () => (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      {serviceProviders.map((provider) => (
        <div key={provider.id} className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-4">
            <div>
              <div className="flex items-center">
                <h3 className="font-medium text-gray-900">{provider.name}</h3>
                {provider.verified && (
                  <CheckCircle className="h-4 w-4 text-green-500 ml-1" />
                )}
              </div>
              <div className="flex items-center text-sm text-gray-500">
                <MapPin className="h-3 w-3 mr-1" />
                {provider.location}
              </div>
            </div>
            <div className="text-right">
              <div className="flex items-center">
                <Star className="h-4 w-4 text-yellow-500 mr-1" />
                <span className="font-medium">{provider.rating}</span>
              </div>
              <div className="text-xs text-gray-500">{provider.completedServices} services</div>
            </div>
          </div>

          <div className="mb-4">
            <div className="flex flex-wrap gap-1">
              {provider.services.map((service, index) => (
                <span key={index} className="px-2 py-1 bg-purple-100 text-purple-800 text-xs rounded-full">
                  {service}
                </span>
              ))}
            </div>
          </div>

          <button className="w-full bg-purple-600 text-white py-2 rounded-md font-medium hover:bg-purple-700 transition-colors">
            Request Service
          </button>
        </div>
      ))}
    </div>
  );

  const renderEducators = () => (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      {educators.map((educator) => (
        <div key={educator.id} className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-4">
            <div>
              <div className="flex items-center">
                <h3 className="font-medium text-gray-900">{educator.name}</h3>
                {educator.verified && (
                  <CheckCircle className="h-4 w-4 text-green-500 ml-1" />
                )}
              </div>
              <div className="flex items-center text-sm text-gray-500">
                <MapPin className="h-3 w-3 mr-1" />
                {educator.location}
              </div>
            </div>
            <div className="text-right">
              <div className="font-medium text-blue-600">{educator.studentsImpacted}</div>
              <div className="text-xs text-gray-500">Students Impacted</div>
            </div>
          </div>

          <div className="mb-4">
            <div className="flex flex-wrap gap-1 mb-2">
              {educator.subjects.map((subject, index) => (
                <span key={index} className="px-2 py-1 bg-blue-100 text-blue-800 text-xs rounded-full">
                  {subject}
                </span>
              ))}
            </div>
            <div className="text-sm text-gray-500">
              Experience: {educator.experience}
            </div>
          </div>

          <button className="w-full bg-blue-600 text-white py-2 rounded-md font-medium hover:bg-blue-700 transition-colors">
            Collaborate
          </button>
        </div>
      ))}
    </div>
  );

  const renderContent = () => {
    switch (activeTab) {
      case 'volunteers': return renderVolunteers();
      case 'donors': return renderDonors();
      case 'services': return renderServiceProviders();
      case 'educators': return renderEducators();
      default: return renderVolunteers();
    }
  };

  return (
    <div className="min-h-screen pt-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">EmpowerBridge - Partnership Hub</h1>
          <p className="text-gray-600">Connect with volunteers, donors, service providers, and educators</p>
        </div>

        {/* Tabs */}
        <div className="mb-8">
          <div className="border-b border-gray-200">
            <nav className="-mb-px flex space-x-8">
              {tabs.map((tab) => {
                const Icon = tab.icon;
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`py-2 px-1 border-b-2 font-medium text-sm flex items-center ${
                      activeTab === tab.id
                        ? 'border-green-500 text-green-600'
                        : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                    }`}
                  >
                    <Icon className="h-4 w-4 mr-2" />
                    {tab.label}
                    <span className="ml-2 bg-gray-100 text-gray-600 py-0.5 px-2 rounded-full text-xs">
                      {tab.count}
                    </span>
                  </button>
                );
              })}
            </nav>
          </div>
        </div>

        {/* Search and Filters */}
        <div className="flex flex-col sm:flex-row gap-4 mb-8">
          <div className="flex-1">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
              <input
                type="text"
                placeholder={`Search ${tabs.find(t => t.id === activeTab)?.label.toLowerCase()}...`}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
              />
            </div>
          </div>
          
          {activeTab === 'volunteers' && (
            <div className="flex items-center space-x-2">
              <Filter className="h-5 w-5 text-gray-400" />
              <select
                value={selectedSkill}
                onChange={(e) => setSelectedSkill(e.target.value)}
                className="border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-green-500 focus:border-transparent"
              >
                {skillFilters.map((skill) => (
                  <option key={skill} value={skill}>
                    {skill === 'all' ? 'All Skills' : skill}
                  </option>
                ))}
              </select>
            </div>
          )}
        </div>

        {/* Content */}
        {renderContent()}

        {/* Call to Action */}
        <div className="mt-12 bg-gradient-to-r from-green-600 to-blue-600 rounded-2xl p-8 text-center">
          <h3 className="text-2xl font-bold text-white mb-4">
            Ready to Make a Difference?
          </h3>
          <p className="text-green-100 mb-6 max-w-2xl mx-auto">
            Join our community of changemakers and help create lasting impact in underserved communities.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-white text-green-600 px-6 py-3 rounded-lg font-medium hover:bg-gray-50 transition-colors">
              Join as Volunteer
            </button>
            <button className="border border-white text-white px-6 py-3 rounded-lg font-medium hover:bg-white hover:text-green-600 transition-colors">
              Become a Partner
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PartnershipHub;
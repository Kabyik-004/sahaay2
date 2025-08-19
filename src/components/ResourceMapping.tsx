import React, { useState } from 'react';
import { 
  MapPin, 
  Filter, 
  AlertTriangle, 
  Users, 
  Clock, 
  CheckCircle,
  Plus,
  Search
} from 'lucide-react';

interface ResourceMappingProps {
  module: 'feed' | 'empower' | 'edu';
}

const ResourceMapping: React.FC<ResourceMappingProps> = ({ module }) => {
  const [selectedFilter, setSelectedFilter] = useState('all');
  const [showReportModal, setShowReportModal] = useState(false);

  const moduleConfig = {
    feed: {
      title: 'FeedConnect - Hunger Relief Mapping',
      color: 'red',
      bgColor: 'bg-red-50',
      textColor: 'text-red-600',
      borderColor: 'border-red-200'
    },
    empower: {
      title: 'EmpowerBridge - Service Mapping',
      color: 'green',
      bgColor: 'bg-green-50',
      textColor: 'text-green-600',
      borderColor: 'border-green-200'
    },
    edu: {
      title: 'EduBridge - Education Mapping',
      color: 'blue',
      bgColor: 'bg-blue-50',
      textColor: 'text-blue-600',
      borderColor: 'border-blue-200'
    }
  };

  const config = moduleConfig[module];

  const needs = [
    {
      id: 1,
      type: module === 'feed' ? 'Emergency Food' : module === 'empower' ? 'Healthcare' : 'Digital Literacy',
      location: 'Sector 15, Noida',
      urgency: 'high',
      peopleAffected: 150,
      reportedBy: 'Local NGO',
      timeAgo: '2 hours ago',
      status: 'pending',
      description: module === 'feed' ? 'Families without meals for 2 days' : module === 'empower' ? 'Medical camp needed urgently' : 'Students need computer training'
    },
    {
      id: 2,
      type: module === 'feed' ? 'Daily Meals' : module === 'empower' ? 'Skill Training' : 'School Supplies',
      location: 'Dharavi, Mumbai',
      urgency: 'medium',
      peopleAffected: 80,
      reportedBy: 'Community Volunteer',
      timeAgo: '5 hours ago',
      status: 'in-progress',
      description: module === 'feed' ? 'Regular meal program needed' : module === 'empower' ? 'Vocational training for youth' : 'Books and stationery required'
    },
    {
      id: 3,
      type: module === 'feed' ? 'Nutrition Program' : module === 'empower' ? 'Legal Aid' : 'Teacher Training',
      location: 'Whitefield, Bangalore',
      urgency: 'low',
      peopleAffected: 45,
      reportedBy: 'Field Worker',
      timeAgo: '1 day ago',
      status: 'resolved',
      description: module === 'feed' ? 'Malnutrition awareness needed' : module === 'empower' ? 'Legal documentation help' : 'Teacher skill enhancement'
    }
  ];

  const filters = [
    { id: 'all', label: 'All Needs', count: needs.length },
    { id: 'high', label: 'High Priority', count: needs.filter(n => n.urgency === 'high').length },
    { id: 'pending', label: 'Pending', count: needs.filter(n => n.status === 'pending').length },
    { id: 'in-progress', label: 'In Progress', count: needs.filter(n => n.status === 'in-progress').length }
  ];

  const getUrgencyColor = (urgency: string) => {
    switch (urgency) {
      case 'high': return 'bg-red-100 text-red-800 border-red-200';
      case 'medium': return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'low': return 'bg-green-100 text-green-800 border-green-200';
      default: return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'pending': return <Clock className="h-4 w-4 text-yellow-500" />;
      case 'in-progress': return <Users className="h-4 w-4 text-blue-500" />;
      case 'resolved': return <CheckCircle className="h-4 w-4 text-green-500" />;
      default: return <AlertTriangle className="h-4 w-4 text-gray-500" />;
    }
  };

  return (
    <div className="min-h-screen pt-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">{config.title}</h1>
          <p className="text-gray-600">Real-time mapping and coordination of community needs</p>
        </div>

        {/* Controls */}
        <div className="flex flex-col sm:flex-row gap-4 mb-8">
          <div className="flex-1">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
              <input
                type="text"
                placeholder="Search by location or need type..."
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
          </div>
          
          <button
            onClick={() => setShowReportModal(true)}
            className={`px-4 py-2 ${config.bgColor} ${config.textColor} rounded-lg font-medium hover:opacity-80 transition-opacity flex items-center`}
          >
            <Plus className="h-5 w-5 mr-2" />
            Report Need
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Filters Sidebar */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
              <div className="flex items-center mb-4">
                <Filter className="h-5 w-5 text-gray-400 mr-2" />
                <h3 className="font-medium text-gray-900">Filters</h3>
              </div>
              
              <div className="space-y-2">
                {filters.map((filter) => (
                  <button
                    key={filter.id}
                    onClick={() => setSelectedFilter(filter.id)}
                    className={`w-full text-left px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                      selectedFilter === filter.id
                        ? `${config.bgColor} ${config.textColor}`
                        : 'text-gray-600 hover:bg-gray-50'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span>{filter.label}</span>
                      <span className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded-full">
                        {filter.count}
                      </span>
                    </div>
                  </button>
                ))}
              </div>

              {/* Quick Stats */}
              <div className="mt-6 pt-6 border-t border-gray-200">
                <h4 className="font-medium text-gray-900 mb-3">Quick Stats</h4>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Total Needs</span>
                    <span className="font-medium">275</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Resolved Today</span>
                    <span className="font-medium text-green-600">18</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Active Partners</span>
                    <span className="font-medium">42</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-3">
            {/* Map Placeholder */}
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 mb-6 h-64 flex items-center justify-center">
              <div className="text-center">
                <MapPin className="h-12 w-12 text-gray-400 mx-auto mb-2" />
                <p className="text-gray-500">Interactive Map View</p>
                <p className="text-sm text-gray-400">Geo-tagged needs and resources</p>
              </div>
            </div>

            {/* Needs List */}
            <div className="space-y-4">
              {needs.map((need) => (
                <div key={need.id} className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 hover:shadow-md transition-shadow">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center space-x-3">
                      {getStatusIcon(need.status)}
                      <div>
                        <h3 className="font-medium text-gray-900">{need.type}</h3>
                        <p className="text-sm text-gray-500 flex items-center">
                          <MapPin className="h-4 w-4 mr-1" />
                          {need.location}
                        </p>
                      </div>
                    </div>
                    
                    <div className="flex items-center space-x-2">
                      <span className={`px-2 py-1 text-xs font-medium rounded-full border ${getUrgencyColor(need.urgency)}`}>
                        {need.urgency} priority
                      </span>
                    </div>
                  </div>

                  <p className="text-gray-600 mb-4">{need.description}</p>

                  <div className="flex items-center justify-between text-sm text-gray-500">
                    <div className="flex items-center space-x-4">
                      <span className="flex items-center">
                        <Users className="h-4 w-4 mr-1" />
                        {need.peopleAffected} people affected
                      </span>
                      <span>Reported by {need.reportedBy}</span>
                    </div>
                    <span>{need.timeAgo}</span>
                  </div>

                  <div className="mt-4 flex space-x-3">
                    <button className={`px-4 py-2 ${config.bgColor} ${config.textColor} rounded-md text-sm font-medium hover:opacity-80 transition-opacity`}>
                      Respond to Need
                    </button>
                    <button className="px-4 py-2 border border-gray-300 text-gray-700 rounded-md text-sm font-medium hover:bg-gray-50 transition-colors">
                      View Details
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Report Need Modal */}
      {showReportModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg max-w-md w-full p-6">
            <h3 className="text-lg font-medium text-gray-900 mb-4">Report New Need</h3>
            <form className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Need Type</label>
                <select className="w-full border border-gray-300 rounded-md px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent">
                  <option>Select need type...</option>
                  <option>Emergency Food</option>
                  <option>Healthcare</option>
                  <option>Education</option>
                </select>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Location</label>
                <input
                  type="text"
                  placeholder="Enter location..."
                  className="w-full border border-gray-300 rounded-md px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
                <textarea
                  rows={3}
                  placeholder="Describe the need..."
                  className="w-full border border-gray-300 rounded-md px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                ></textarea>
              </div>
              
              <div className="flex space-x-3 pt-4">
                <button
                  type="submit"
                  className={`flex-1 ${config.bgColor} ${config.textColor} py-2 rounded-md font-medium hover:opacity-80 transition-opacity`}
                >
                  Submit Report
                </button>
                <button
                  type="button"
                  onClick={() => setShowReportModal(false)}
                  className="flex-1 border border-gray-300 text-gray-700 py-2 rounded-md font-medium hover:bg-gray-50 transition-colors"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default ResourceMapping;
import React, { useState } from 'react';
import { 
  BookOpen, 
  Users, 
  Calendar, 
  TrendingUp, 
  Award, 
  Clock,
  MapPin,
  CheckCircle,
  AlertCircle,
  Play,
  Download
} from 'lucide-react';

const EducationHub: React.FC = () => {
  const [activeTab, setActiveTab] = useState('schools');

  const tabs = [
    { id: 'schools', label: 'School Tracker', icon: Users },
    { id: 'learning', label: 'Learning Hub', icon: BookOpen },
    { id: 'progress', label: 'Progress Analytics', icon: TrendingUp }
  ];

  const schools = [
    {
      id: 1,
      name: 'Sarvodaya Vidyalaya',
      location: 'Sector 12, Noida',
      students: 450,
      attendance: 92,
      mealsServed: 420,
      lastUpdate: '2 hours ago',
      status: 'active'
    },
    {
      id: 2,
      name: 'Government Primary School',
      location: 'Dharavi, Mumbai',
      students: 280,
      attendance: 88,
      mealsServed: 265,
      lastUpdate: '4 hours ago',
      status: 'active'
    },
    {
      id: 3,
      name: 'Community Learning Center',
      location: 'Whitefield, Bangalore',
      students: 150,
      attendance: 95,
      mealsServed: 145,
      lastUpdate: '1 day ago',
      status: 'needs_attention'
    }
  ];

  const learningContent = [
    {
      id: 1,
      title: 'Digital Literacy Basics',
      category: 'Technology',
      language: 'Hindi',
      duration: '45 min',
      completions: 1240,
      rating: 4.8,
      thumbnail: 'https://images.pexels.com/photos/159711/books-bookstore-book-reading-159711.jpeg?auto=compress&cs=tinysrgb&w=300&h=200&fit=crop'
    },
    {
      id: 2,
      title: 'Nutrition and Health Awareness',
      category: 'Health',
      language: 'Tamil',
      duration: '30 min',
      completions: 890,
      rating: 4.6,
      thumbnail: 'https://images.pexels.com/photos/1640777/pexels-photo-1640777.jpeg?auto=compress&cs=tinysrgb&w=300&h=200&fit=crop'
    },
    {
      id: 3,
      title: 'Basic Financial Literacy',
      category: 'Life Skills',
      language: 'English',
      duration: '60 min',
      completions: 650,
      rating: 4.7,
      thumbnail: 'https://images.pexels.com/photos/259027/pexels-photo-259027.jpeg?auto=compress&cs=tinysrgb&w=300&h=200&fit=crop'
    },
    {
      id: 4,
      title: 'Vocational Training - Tailoring',
      category: 'Vocational',
      language: 'Bengali',
      duration: '120 min',
      completions: 420,
      rating: 4.9,
      thumbnail: 'https://images.pexels.com/photos/1148998/pexels-photo-1148998.jpeg?auto=compress&cs=tinysrgb&w=300&h=200&fit=crop'
    }
  ];

  const progressData = [
    { subject: 'Mathematics', progress: 78, students: 1200 },
    { subject: 'Science', progress: 82, students: 1150 },
    { subject: 'Language', progress: 85, students: 1300 },
    { subject: 'Digital Skills', progress: 65, students: 800 },
    { subject: 'Life Skills', progress: 90, students: 950 }
  ];

  const renderSchoolTracker = () => (
    <div className="space-y-6">
      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <div className="flex items-center">
            <div className="p-2 bg-blue-100 rounded-lg">
              <Users className="h-6 w-6 text-blue-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-500">Total Students</p>
              <p className="text-2xl font-semibold text-gray-900">8,920</p>
            </div>
          </div>
        </div>
        
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <div className="flex items-center">
            <div className="p-2 bg-green-100 rounded-lg">
              <CheckCircle className="h-6 w-6 text-green-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-500">Avg Attendance</p>
              <p className="text-2xl font-semibold text-gray-900">91.5%</p>
            </div>
          </div>
        </div>
        
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <div className="flex items-center">
            <div className="p-2 bg-orange-100 rounded-lg">
              <Calendar className="h-6 w-6 text-orange-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-500">Meals Today</p>
              <p className="text-2xl font-semibold text-gray-900">8,150</p>
            </div>
          </div>
        </div>
        
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <div className="flex items-center">
            <div className="p-2 bg-purple-100 rounded-lg">
              <Award className="h-6 w-6 text-purple-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-500">Active Schools</p>
              <p className="text-2xl font-semibold text-gray-900">156</p>
            </div>
          </div>
        </div>
      </div>

      {/* Schools List */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {schools.map((school) => (
          <div key={school.id} className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <div className="flex items-start justify-between mb-4">
              <div>
                <h3 className="font-medium text-gray-900">{school.name}</h3>
                <p className="text-sm text-gray-500 flex items-center mt-1">
                  <MapPin className="h-3 w-3 mr-1" />
                  {school.location}
                </p>
              </div>
              <div className="flex items-center">
                {school.status === 'active' ? (
                  <CheckCircle className="h-5 w-5 text-green-500" />
                ) : (
                  <AlertCircle className="h-5 w-5 text-yellow-500" />
                )}
              </div>
            </div>

            <div className="grid grid-cols-3 gap-4 mb-4">
              <div className="text-center">
                <div className="text-lg font-semibold text-blue-600">{school.students}</div>
                <div className="text-xs text-gray-500">Students</div>
              </div>
              <div className="text-center">
                <div className="text-lg font-semibold text-green-600">{school.attendance}%</div>
                <div className="text-xs text-gray-500">Attendance</div>
              </div>
              <div className="text-center">
                <div className="text-lg font-semibold text-orange-600">{school.mealsServed}</div>
                <div className="text-xs text-gray-500">Meals Served</div>
              </div>
            </div>

            <div className="flex items-center justify-between text-sm text-gray-500">
              <span className="flex items-center">
                <Clock className="h-3 w-3 mr-1" />
                Updated {school.lastUpdate}
              </span>
              <button className="text-blue-600 hover:text-blue-700 font-medium">
                View Details
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  const renderLearningHub = () => (
    <div className="space-y-6">
      {/* Categories */}
      <div className="flex flex-wrap gap-2 mb-6">
        {['All', 'Technology', 'Health', 'Life Skills', 'Vocational'].map((category) => (
          <button
            key={category}
            className="px-4 py-2 bg-white border border-gray-300 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors"
          >
            {category}
          </button>
        ))}
      </div>

      {/* Learning Content Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {learningContent.map((content) => (
          <div key={content.id} className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden hover:shadow-md transition-shadow">
            <div className="relative">
              <img
                src={content.thumbnail}
                alt={content.title}
                className="w-full h-48 object-cover"
              />
              <div className="absolute inset-0 bg-black bg-opacity-40 flex items-center justify-center opacity-0 hover:opacity-100 transition-opacity">
                <button className="bg-white bg-opacity-90 rounded-full p-3 hover:bg-opacity-100 transition-all">
                  <Play className="h-6 w-6 text-blue-600" />
                </button>
              </div>
              <div className="absolute top-2 right-2">
                <span className="bg-blue-600 text-white px-2 py-1 rounded text-xs font-medium">
                  {content.language}
                </span>
              </div>
            </div>
            
            <div className="p-4">
              <div className="mb-2">
                <span className="inline-block px-2 py-1 bg-gray-100 text-gray-600 text-xs rounded-full">
                  {content.category}
                </span>
              </div>
              
              <h3 className="font-medium text-gray-900 mb-2">{content.title}</h3>
              
              <div className="flex items-center justify-between text-sm text-gray-500 mb-3">
                <span className="flex items-center">
                  <Clock className="h-3 w-3 mr-1" />
                  {content.duration}
                </span>
                <span>{content.completions} completions</span>
              </div>
              
              <div className="flex items-center justify-between">
                <div className="flex items-center">
                  <div className="flex text-yellow-400">
                    {'★'.repeat(Math.floor(content.rating))}
                  </div>
                  <span className="ml-1 text-sm text-gray-600">{content.rating}</span>
                </div>
                <button className="text-blue-600 hover:text-blue-700 font-medium text-sm">
                  Start Learning
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Download Resources */}
      <div className="bg-gradient-to-r from-blue-50 to-green-50 rounded-2xl p-6">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-lg font-medium text-gray-900 mb-2">Offline Learning Resources</h3>
            <p className="text-gray-600">Download content for offline access in low-connectivity areas</p>
          </div>
          <button className="bg-blue-600 text-white px-4 py-2 rounded-lg font-medium hover:bg-blue-700 transition-colors flex items-center">
            <Download className="h-4 w-4 mr-2" />
            Download Pack
          </button>
        </div>
      </div>
    </div>
  );

  const renderProgressAnalytics = () => (
    <div className="space-y-6">
      {/* Overall Progress */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
        <h3 className="text-lg font-medium text-gray-900 mb-6">Subject-wise Progress</h3>
        
        <div className="space-y-4">
          {progressData.map((subject, index) => (
            <div key={index} className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium text-gray-900">{subject.subject}</span>
                <span className="text-sm text-gray-500">{subject.students} students</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div
                  className="bg-gradient-to-r from-blue-400 to-green-500 h-2 rounded-full transition-all duration-300"
                  style={{ width: `${subject.progress}%` }}
                ></div>
              </div>
              <div className="flex justify-between text-xs text-gray-500">
                <span>{subject.progress}% average progress</span>
                <TrendingUp className="h-3 w-3" />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Performance Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <h4 className="font-medium text-gray-900 mb-4">Monthly Achievements</h4>
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-600">Courses Completed</span>
              <span className="font-medium">1,240</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-600">Certificates Issued</span>
              <span className="font-medium">890</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-600">Skills Acquired</span>
              <span className="font-medium">2,150</span>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <h4 className="font-medium text-gray-900 mb-4">Impact Metrics</h4>
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-600">Dropout Rate Reduction</span>
              <span className="font-medium text-green-600">-15%</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-600">Literacy Improvement</span>
              <span className="font-medium text-green-600">+22%</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-600">Employment Rate</span>
              <span className="font-medium text-green-600">+18%</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  const renderContent = () => {
    switch (activeTab) {
      case 'schools': return renderSchoolTracker();
      case 'learning': return renderLearningHub();
      case 'progress': return renderProgressAnalytics();
      default: return renderSchoolTracker();
    }
  };

  return (
    <div className="min-h-screen pt-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">EduBridge - Education Hub</h1>
          <p className="text-gray-600">Comprehensive education tracking and learning resources</p>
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
                        ? 'border-blue-500 text-blue-600'
                        : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                    }`}
                  >
                    <Icon className="h-4 w-4 mr-2" />
                    {tab.label}
                  </button>
                );
              })}
            </nav>
          </div>
        </div>

        {/* Content */}
        {renderContent()}
      </div>
    </div>
  );
};

export default EducationHub;
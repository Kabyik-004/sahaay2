import React from 'react';
import { 
  TrendingUp, 
  Users, 
  Heart, 
  BookOpen, 
  MapPin, 
  Calendar,
  Award,
  Target
} from 'lucide-react';

interface ImpactDashboardProps {
  standalone?: boolean;
}

const ImpactDashboard: React.FC<ImpactDashboardProps> = ({ standalone = false }) => {
  const impactMetrics = [
    {
      title: 'Total Beneficiaries',
      value: '35,420',
      change: '+12%',
      icon: Users,
      color: 'text-blue-600',
      bgColor: 'bg-blue-50'
    },
    {
      title: 'Meals Provided',
      value: '125,340',
      change: '+18%',
      icon: Heart,
      color: 'text-red-600',
      bgColor: 'bg-red-50'
    },
    {
      title: 'Students Enrolled',
      value: '18,920',
      change: '+25%',
      icon: BookOpen,
      color: 'text-blue-600',
      bgColor: 'bg-blue-50'
    },
    {
      title: 'Active Partners',
      value: '456',
      change: '+8%',
      icon: Award,
      color: 'text-green-600',
      bgColor: 'bg-green-50'
    }
  ];

  const recentActivities = [
    {
      type: 'meal',
      message: 'Emergency food distribution completed in Sector 15',
      time: '2 hours ago',
      impact: '150 families fed',
      color: 'text-red-600'
    },
    {
      type: 'education',
      message: 'New digital literacy program launched in 5 schools',
      time: '4 hours ago',
      impact: '300 students enrolled',
      color: 'text-blue-600'
    },
    {
      type: 'service',
      message: 'Healthcare camp organized by volunteer network',
      time: '6 hours ago',
      impact: '200 people served',
      color: 'text-green-600'
    },
    {
      type: 'partnership',
      message: 'New NGO partnership established for skill development',
      time: '1 day ago',
      impact: '500 beneficiaries expected',
      color: 'text-purple-600'
    }
  ];

  const regionalData = [
    { region: 'North Delhi', needs: 45, fulfilled: 38, percentage: 84 },
    { region: 'South Mumbai', needs: 32, fulfilled: 29, percentage: 91 },
    { region: 'East Kolkata', needs: 28, fulfilled: 22, percentage: 79 },
    { region: 'West Chennai', needs: 41, fulfilled: 35, percentage: 85 },
    { region: 'Central Pune', needs: 19, fulfilled: 17, percentage: 89 }
  ];

  return (
    <div className={`${standalone ? 'min-h-screen pt-20' : ''} py-16 bg-gray-50`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-extrabold text-gray-900 sm:text-4xl">
            Real-Time Impact Dashboard
          </h2>
          <p className="mt-4 max-w-2xl mx-auto text-xl text-gray-500">
            Transparent tracking of our collective impact across all communities
          </p>
        </div>

        {/* Key Metrics */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4 mb-12">
          {impactMetrics.map((metric, index) => {
            const Icon = metric.icon;
            return (
              <div key={index} className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                <div className="flex items-center">
                  <div className={`p-2 rounded-lg ${metric.bgColor}`}>
                    <Icon className={`h-6 w-6 ${metric.color}`} />
                  </div>
                  <div className="ml-4 flex-1">
                    <p className="text-sm font-medium text-gray-500">{metric.title}</p>
                    <div className="flex items-center">
                      <p className="text-2xl font-semibold text-gray-900">{metric.value}</p>
                      <span className="ml-2 text-sm font-medium text-green-600 flex items-center">
                        <TrendingUp className="h-4 w-4 mr-1" />
                        {metric.change}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Recent Activities */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-medium text-gray-900">Recent Activities</h3>
              <Calendar className="h-5 w-5 text-gray-400" />
            </div>
            
            <div className="space-y-4">
              {recentActivities.map((activity, index) => (
                <div key={index} className="flex items-start space-x-3 p-3 rounded-lg hover:bg-gray-50 transition-colors">
                  <div className={`w-2 h-2 rounded-full mt-2 ${activity.color.replace('text-', 'bg-')}`}></div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-gray-900">{activity.message}</p>
                    <div className="flex items-center justify-between mt-1">
                      <p className="text-xs text-gray-500">{activity.time}</p>
                      <span className={`text-xs font-medium ${activity.color}`}>
                        {activity.impact}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Regional Performance */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-medium text-gray-900">Regional Performance</h3>
              <MapPin className="h-5 w-5 text-gray-400" />
            </div>
            
            <div className="space-y-4">
              {regionalData.map((region, index) => (
                <div key={index} className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium text-gray-900">{region.region}</span>
                    <span className="text-sm text-gray-500">
                      {region.fulfilled}/{region.needs} needs fulfilled
                    </span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div
                      className="bg-gradient-to-r from-green-400 to-green-600 h-2 rounded-full transition-all duration-300"
                      style={{ width: `${region.percentage}%` }}
                    ></div>
                  </div>
                  <div className="flex justify-between text-xs text-gray-500">
                    <span>{region.percentage}% completion rate</span>
                    <Target className="h-3 w-3" />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Call to Action */}
        <div className="mt-12 bg-gradient-to-r from-blue-600 to-green-600 rounded-2xl p-8 text-center">
          <h3 className="text-2xl font-bold text-white mb-4">
            Join Our Mission to Create Lasting Impact
          </h3>
          <p className="text-blue-100 mb-6 max-w-2xl mx-auto">
            Every contribution, whether time, resources, or expertise, creates ripple effects that transform entire communities.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-white text-blue-600 px-6 py-3 rounded-lg font-medium hover:bg-gray-50 transition-colors">
              Become a Partner
            </button>
            <button className="border border-white text-white px-6 py-3 rounded-lg font-medium hover:bg-white hover:text-blue-600 transition-colors">
              Volunteer Today
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ImpactDashboard;
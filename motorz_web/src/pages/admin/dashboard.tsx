import React, { useState, useEffect } from 'react';
import AdminLayout from '../../layouts/AdminLayout';
import {
  UsersIcon,
  DocumentTextIcon,
  EyeIcon,
  HeartIcon,
  ExclamationTriangleIcon,
  CheckCircleIcon,
  ClockIcon,
  ArrowUpIcon,
  ArrowDownIcon,
  ArrowTrendingUpIcon
} from '@heroicons/react/24/outline';
import {
  LineChart,
  Line,
  AreaChart,
  Area,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell
} from 'recharts';

const Dashboard = () => {
  const [timeRange, setTimeRange] = useState('7d');
  const [loading, setLoading] = useState(true);

  // Mock data - replace with real API calls
  const stats = {
    totalUsers: { value: 12543, change: 12.5, trend: 'up' },
    totalListings: { value: 8921, change: 8.2, trend: 'up' },
    activeAds: { value: 7234, change: -2.1, trend: 'down' },
    reportedListings: { value: 23, change: 15.3, trend: 'up' },
    pendingApprovals: { value: 156, change: -5.2, trend: 'down' },
    revenue: { value: 45230, change: 18.7, trend: 'up' }
  };

  const userGrowthData = [
    { name: 'Jan', users: 1200, listings: 800 },
    { name: 'Feb', users: 1900, listings: 1200 },
    { name: 'Mar', users: 2800, listings: 1800 },
    { name: 'Apr', users: 3900, listings: 2400 },
    { name: 'May', users: 4800, listings: 3100 },
    { name: 'Jun', users: 5700, listings: 3800 },
    { name: 'Jul', users: 6800, listings: 4500 },
    { name: 'Aug', users: 7900, listings: 5200 },
    { name: 'Sep', users: 9100, listings: 6000 },
    { name: 'Oct', users: 10400, listings: 6800 },
    { name: 'Nov', users: 11700, listings: 7600 },
    { name: 'Dec', users: 12543, listings: 8921 }
  ];

  const categoryData = [
    { name: 'Cars', value: 4521, color: '#3B82F6' },
    { name: 'Parts', value: 2134, color: '#10B981' },
    { name: 'Motorcycles', value: 1876, color: '#F59E0B' },
    { name: 'Boats', value: 234, color: '#EF4444' },
    { name: 'Services', value: 156, color: '#8B5CF6' }
  ];

  const recentActivity = [
    {
      id: 1,
      type: 'user_registration',
      message: 'New user registered: Ahmed Mohammed',
      time: '2 minutes ago',
      icon: UsersIcon,
      color: 'text-green-600'
    },
    {
      id: 2,
      type: 'listing_posted',
      message: 'New listing posted: 2023 Toyota Camry',
      time: '5 minutes ago',
      icon: DocumentTextIcon,
      color: 'text-blue-600'
    },
    {
      id: 3,
      type: 'listing_reported',
      message: 'Listing reported: Suspicious BMW X5',
      time: '12 minutes ago',
      icon: ExclamationTriangleIcon,
      color: 'text-red-600'
    },
    {
      id: 4,
      type: 'listing_approved',
      message: 'Listing approved: Honda Civic 2022',
      time: '18 minutes ago',
      icon: CheckCircleIcon,
      color: 'text-green-600'
    },
    {
      id: 5,
      type: 'user_verification',
      message: 'User verified: Sarah Al-Rashid',
      time: '25 minutes ago',
      icon: CheckCircleIcon,
      color: 'text-green-600'
    }
  ];

  const topListings = [
    {
      id: 1,
      title: '2023 Toyota Camry Hybrid',
      price: 'KD 8,500',
      views: 1234,
      favorites: 89,
      image: '/api/placeholder/80/60',
      status: 'active'
    },
    {
      id: 2,
      title: '2022 BMW X5 M Sport',
      price: 'KD 25,000',
      views: 987,
      favorites: 156,
      image: '/api/placeholder/80/60',
      status: 'active'
    },
    {
      id: 3,
      title: '2021 Mercedes C-Class',
      price: 'KD 18,500',
      views: 876,
      favorites: 134,
      image: '/api/placeholder/80/60',
      status: 'active'
    },
    {
      id: 4,
      title: '2020 Audi A4 Quattro',
      price: 'KD 15,200',
      views: 765,
      favorites: 98,
      image: '/api/placeholder/80/60',
      status: 'pending'
    }
  ];

  useEffect(() => {
    // Simulate loading
    const timer = setTimeout(() => setLoading(false), 1000);
    return () => clearTimeout(timer);
  }, []);

  const StatCard = ({ title, value, change, trend, icon: Icon, prefix = '', suffix = '' }) => (
    <div className="bg-white overflow-hidden shadow rounded-lg">
      <div className="p-5">
        <div className="flex items-center">
          <div className="flex-shrink-0">
            <Icon className="h-6 w-6 text-gray-400" />
          </div>
          <div className="ml-5 w-0 flex-1">
            <dl>
              <dt className="text-sm font-medium text-gray-500 truncate">{title}</dt>
              <dd className="flex items-baseline">
                <div className="text-2xl font-semibold text-gray-900">
                  {prefix}{loading ? '...' : value.toLocaleString()}{suffix}
                </div>
                <div className={`ml-2 flex items-baseline text-sm font-semibold ${
                  trend === 'up' ? 'text-green-600' : 'text-red-600'
                }`}>
                  {trend === 'up' ? (
                    <ArrowUpIcon className="self-center flex-shrink-0 h-4 w-4" />
                  ) : (
                    <ArrowDownIcon className="self-center flex-shrink-0 h-4 w-4" />
                  )}
                  <span className="sr-only">{trend === 'up' ? 'Increased' : 'Decreased'} by</span>
                  {Math.abs(change)}%
                </div>
              </dd>
            </dl>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <AdminLayout title="Dashboard - Motorz Admin" description="Admin dashboard overview">
      <div className="px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="md:flex md:items-center md:justify-between">
          <div className="flex-1 min-w-0">
            <h2 className="text-2xl font-bold leading-7 text-gray-900 sm:text-3xl sm:truncate">
              Dashboard
            </h2>
            <p className="mt-1 text-sm text-gray-500">
              Overview of platform activity and key metrics
            </p>
          </div>
          <div className="mt-4 flex md:mt-0 md:ml-4">
            <select
              value={timeRange}
              onChange={(e) => setTimeRange(e.target.value)}
              className="block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm rounded-md"
            >
              <option value="24h">Last 24 hours</option>
              <option value="7d">Last 7 days</option>
              <option value="30d">Last 30 days</option>
              <option value="90d">Last 90 days</option>
            </select>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          <StatCard
            title="Total Users"
            value={stats.totalUsers.value}
            change={stats.totalUsers.change}
            trend={stats.totalUsers.trend}
            icon={UsersIcon}
          />
          <StatCard
            title="Total Listings"
            value={stats.totalListings.value}
            change={stats.totalListings.change}
            trend={stats.totalListings.trend}
            icon={DocumentTextIcon}
          />
          <StatCard
            title="Active Ads"
            value={stats.activeAds.value}
            change={stats.activeAds.change}
            trend={stats.activeAds.trend}
            icon={CheckCircleIcon}
          />
          <StatCard
            title="Reported Listings"
            value={stats.reportedListings.value}
            change={stats.reportedListings.change}
            trend={stats.reportedListings.trend}
            icon={ExclamationTriangleIcon}
          />
          <StatCard
            title="Pending Approvals"
            value={stats.pendingApprovals.value}
            change={stats.pendingApprovals.change}
            trend={stats.pendingApprovals.trend}
            icon={ClockIcon}
          />
          <StatCard
            title="Revenue"
            value={stats.revenue.value}
            change={stats.revenue.change}
            trend={stats.revenue.trend}
            icon={ArrowTrendingUpIcon}
            prefix="KD "
          />
        </div>

        {/* Charts Section */}
        <div className="mt-8 grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* User Growth Chart */}
          <div className="bg-white shadow rounded-lg p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-medium text-gray-900">User & Listing Growth</h3>
              <div className="flex space-x-2">
                <div className="flex items-center">
                  <div className="w-3 h-3 bg-blue-500 rounded-full mr-2"></div>
                  <span className="text-sm text-gray-600">Users</span>
                </div>
                <div className="flex items-center">
                  <div className="w-3 h-3 bg-green-500 rounded-full mr-2"></div>
                  <span className="text-sm text-gray-600">Listings</span>
                </div>
              </div>
            </div>
            <div className="h-80">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={userGrowthData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="name" />
                  <YAxis />
                  <Tooltip />
                  <Area
                    type="monotone"
                    dataKey="users"
                    stackId="1"
                    stroke="#3B82F6"
                    fill="#3B82F6"
                    fillOpacity={0.6}
                  />
                  <Area
                    type="monotone"
                    dataKey="listings"
                    stackId="2"
                    stroke="#10B981"
                    fill="#10B981"
                    fillOpacity={0.6}
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Category Distribution */}
          <div className="bg-white shadow rounded-lg p-6">
            <h3 className="text-lg font-medium text-gray-900 mb-4">Listings by Category</h3>
            <div className="h-80">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={categoryData}
                    cx="50%"
                    cy="50%"
                    outerRadius={80}
                    fill="#8884d8"
                    dataKey="value"
                    label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                  >
                    {categoryData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        {/* Recent Activity & Top Listings */}
        <div className="mt-8 grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Recent Activity */}
          <div className="bg-white shadow rounded-lg">
            <div className="px-6 py-4 border-b border-gray-200">
              <h3 className="text-lg font-medium text-gray-900">Recent Activity</h3>
            </div>
            <div className="divide-y divide-gray-200">
              {recentActivity.map((activity) => (
                <div key={activity.id} className="px-6 py-4">
                  <div className="flex items-start">
                    <div className="flex-shrink-0">
                      <activity.icon className={`h-5 w-5 ${activity.color}`} />
                    </div>
                    <div className="ml-3 flex-1">
                      <p className="text-sm text-gray-900">{activity.message}</p>
                      <p className="text-xs text-gray-500 mt-1">{activity.time}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <div className="px-6 py-3 bg-gray-50 text-center">
              <button className="text-sm text-blue-600 hover:text-blue-500">
                View all activity
              </button>
            </div>
          </div>

          {/* Top Listings */}
          <div className="bg-white shadow rounded-lg">
            <div className="px-6 py-4 border-b border-gray-200">
              <h3 className="text-lg font-medium text-gray-900">Top Performing Listings</h3>
            </div>
            <div className="divide-y divide-gray-200">
              {topListings.map((listing) => (
                <div key={listing.id} className="px-6 py-4">
                  <div className="flex items-center">
                    <div className="flex-shrink-0">
                      <img
                        className="h-12 w-16 object-cover rounded-md"
                        src={listing.image}
                        alt={listing.title}
                      />
                    </div>
                    <div className="ml-4 flex-1">
                      <div className="flex items-center justify-between">
                        <p className="text-sm font-medium text-gray-900 truncate">
                          {listing.title}
                        </p>
                        <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                          listing.status === 'active'
                            ? 'bg-green-100 text-green-800'
                            : 'bg-yellow-100 text-yellow-800'
                        }`}>
                          {listing.status}
                        </span>
                      </div>
                      <div className="flex items-center justify-between mt-1">
                        <p className="text-sm font-semibold text-blue-600">{listing.price}</p>
                        <div className="flex items-center space-x-4 text-xs text-gray-500">
                          <div className="flex items-center">
                            <EyeIcon className="h-4 w-4 mr-1" />
                            {listing.views}
                          </div>
                          <div className="flex items-center">
                            <HeartIcon className="h-4 w-4 mr-1" />
                            {listing.favorites}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <div className="px-6 py-3 bg-gray-50 text-center">
              <button className="text-sm text-blue-600 hover:text-blue-500">
                View all listings
              </button>
            </div>
          </div>
        </div>
      </div>
    </AdminLayout>
  );
};

export default Dashboard;
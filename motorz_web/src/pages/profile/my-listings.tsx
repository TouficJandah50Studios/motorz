import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  PlusIcon,
  EyeIcon,
  HeartIcon,
  PencilIcon,
  TrashIcon,
  ClockIcon,
  CheckCircleIcon,
  XCircleIcon,
  ExclamationTriangleIcon
} from '@heroicons/react/24/outline';
import GuestLayout from '../../layouts/GuestLayout';

interface Listing {
  id: string;
  title: string;
  price: number;
  currency: string;
  images: string[];
  location: string;
  category: string;
  brand: string;
  model: string;
  year: number;
  status: 'published' | 'pending' | 'rejected' | 'draft';
  views: number;
  favorites: number;
  postedDate: string;
  lastUpdated: string;
  rejectionReason?: string;
}

const MyListings: React.FC = () => {
  const [listings, setListings] = useState<Listing[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [filter, setFilter] = useState<'all' | 'published' | 'pending' | 'rejected' | 'draft'>('all');
  const [sortBy, setSortBy] = useState<'newest' | 'oldest' | 'views' | 'favorites'>('newest');
  const [showDeleteModal, setShowDeleteModal] = useState<string | null>(null);

  // Mock data
  const mockListings: Listing[] = [
    {
      id: '1',
      title: '2022 BMW X5 M Sport',
      price: 28500,
      currency: 'KWD',
      images: ['/api/placeholder/400/300', '/api/placeholder/400/300'],
      location: 'Kuwait City',
      category: 'Cars',
      brand: 'BMW',
      model: 'X5',
      year: 2022,
      status: 'published',
      views: 245,
      favorites: 18,
      postedDate: '2024-01-15',
      lastUpdated: '2024-01-15'
    },
    {
      id: '2',
      title: '2021 Mercedes-Benz C-Class',
      price: 22000,
      currency: 'KWD',
      images: ['/api/placeholder/400/300'],
      location: 'Hawalli',
      category: 'Cars',
      brand: 'Mercedes-Benz',
      model: 'C-Class',
      year: 2021,
      status: 'pending',
      views: 0,
      favorites: 0,
      postedDate: '2024-01-20',
      lastUpdated: '2024-01-20'
    },
    {
      id: '3',
      title: '2020 Toyota Camry Hybrid',
      price: 15500,
      currency: 'KWD',
      images: ['/api/placeholder/400/300'],
      location: 'Farwaniya',
      category: 'Cars',
      brand: 'Toyota',
      model: 'Camry',
      year: 2020,
      status: 'rejected',
      views: 0,
      favorites: 0,
      postedDate: '2024-01-18',
      lastUpdated: '2024-01-19',
      rejectionReason: 'Images are not clear enough. Please upload high-quality photos.'
    },
    {
      id: '4',
      title: '2023 Audi A4 Quattro',
      price: 26000,
      currency: 'KWD',
      images: [],
      location: 'Ahmadi',
      category: 'Cars',
      brand: 'Audi',
      model: 'A4',
      year: 2023,
      status: 'draft',
      views: 0,
      favorites: 0,
      postedDate: '2024-01-21',
      lastUpdated: '2024-01-21'
    }
  ];

  useEffect(() => {
    // Simulate API call
    const fetchListings = async () => {
      setIsLoading(true);
      try {
        await new Promise(resolve => setTimeout(resolve, 1000));
        setListings(mockListings);
      } catch (error) {
        console.error('Error fetching listings:', error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchListings();
  }, []);

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'published':
        return <CheckCircleIcon className="h-5 w-5 text-green-500" />;
      case 'pending':
        return <ClockIcon className="h-5 w-5 text-yellow-500" />;
      case 'rejected':
        return <XCircleIcon className="h-5 w-5 text-red-500" />;
      case 'draft':
        return <ExclamationTriangleIcon className="h-5 w-5 text-gray-500" />;
      default:
        return null;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'published':
        return 'bg-green-100 text-green-800';
      case 'pending':
        return 'bg-yellow-100 text-yellow-800';
      case 'rejected':
        return 'bg-red-100 text-red-800';
      case 'draft':
        return 'bg-gray-100 text-gray-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const filteredListings = listings.filter(listing => {
    if (filter === 'all') return true;
    return listing.status === filter;
  });

  const sortedListings = [...filteredListings].sort((a, b) => {
    switch (sortBy) {
      case 'newest':
        return new Date(b.postedDate).getTime() - new Date(a.postedDate).getTime();
      case 'oldest':
        return new Date(a.postedDate).getTime() - new Date(b.postedDate).getTime();
      case 'views':
        return b.views - a.views;
      case 'favorites':
        return b.favorites - a.favorites;
      default:
        return 0;
    }
  });

  const handleDelete = async (id: string) => {
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 500));
      setListings(prev => prev.filter(listing => listing.id !== id));
      setShowDeleteModal(null);
    } catch (error) {
      console.error('Error deleting listing:', error);
    }
  };

  const getFilterCount = (status: string) => {
    if (status === 'all') return listings.length;
    return listings.filter(listing => listing.status === status).length;
  };

  if (isLoading) {
    return (
      <GuestLayout title="My Listings - Motorz" description="Manage your listings">
        <div className="min-h-screen bg-gray-50 flex items-center justify-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
        </div>
      </GuestLayout>
    );
  }

  return (
    <GuestLayout title="My Listings - Motorz" description="Manage your listings">
      <div className="min-h-screen bg-gray-50 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-8">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">My Listings</h1>
              <p className="mt-2 text-gray-600">Manage and track your posted listings</p>
            </div>
            <Link
              to="/post-ad"
              className="mt-4 sm:mt-0 inline-flex items-center space-x-2 bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors"
            >
              <PlusIcon className="h-5 w-5" />
              <span>Post New Ad</span>
            </Link>
          </div>

          {/* Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
            <div className="bg-white rounded-lg shadow p-6">
              <div className="flex items-center">
                <div className="flex-shrink-0">
                  <CheckCircleIcon className="h-8 w-8 text-green-500" />
                </div>
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-500">Published</p>
                  <p className="text-2xl font-semibold text-gray-900">
                    {getFilterCount('published')}
                  </p>
                </div>
              </div>
            </div>
            <div className="bg-white rounded-lg shadow p-6">
              <div className="flex items-center">
                <div className="flex-shrink-0">
                  <ClockIcon className="h-8 w-8 text-yellow-500" />
                </div>
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-500">Pending</p>
                  <p className="text-2xl font-semibold text-gray-900">
                    {getFilterCount('pending')}
                  </p>
                </div>
              </div>
            </div>
            <div className="bg-white rounded-lg shadow p-6">
              <div className="flex items-center">
                <div className="flex-shrink-0">
                  <XCircleIcon className="h-8 w-8 text-red-500" />
                </div>
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-500">Rejected</p>
                  <p className="text-2xl font-semibold text-gray-900">
                    {getFilterCount('rejected')}
                  </p>
                </div>
              </div>
            </div>
            <div className="bg-white rounded-lg shadow p-6">
              <div className="flex items-center">
                <div className="flex-shrink-0">
                  <ExclamationTriangleIcon className="h-8 w-8 text-gray-500" />
                </div>
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-500">Drafts</p>
                  <p className="text-2xl font-semibold text-gray-900">
                    {getFilterCount('draft')}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Filters and Sort */}
          <div className="bg-white rounded-lg shadow mb-6">
            <div className="px-6 py-4 border-b border-gray-200">
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between space-y-4 sm:space-y-0">
                {/* Filter Tabs */}
                <div className="flex space-x-1">
                  {[
                    { key: 'all', label: 'All' },
                    { key: 'published', label: 'Published' },
                    { key: 'pending', label: 'Pending' },
                    { key: 'rejected', label: 'Rejected' },
                    { key: 'draft', label: 'Drafts' }
                  ].map((tab) => (
                    <button
                      key={tab.key}
                      onClick={() => setFilter(tab.key as any)}
                      className={`px-4 py-2 text-sm font-medium rounded-lg transition-colors ${
                        filter === tab.key
                          ? 'bg-blue-100 text-blue-700'
                          : 'text-gray-500 hover:text-gray-700 hover:bg-gray-100'
                      }`}
                    >
                      {tab.label} ({getFilterCount(tab.key)})
                    </button>
                  ))}
                </div>

                {/* Sort Dropdown */}
                <div className="flex items-center space-x-2">
                  <label htmlFor="sort" className="text-sm font-medium text-gray-700">
                    Sort by:
                  </label>
                  <select
                    id="sort"
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value as any)}
                    className="border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  >
                    <option value="newest">Newest First</option>
                    <option value="oldest">Oldest First</option>
                    <option value="views">Most Views</option>
                    <option value="favorites">Most Favorites</option>
                  </select>
                </div>
              </div>
            </div>

            {/* Listings Table */}
            <div className="overflow-x-auto">
              {sortedListings.length > 0 ? (
                <table className="min-w-full divide-y divide-gray-200">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Listing
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Status
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Views
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Favorites
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Last Updated
                      </th>
                      <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Actions
                      </th>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-gray-200">
                    {sortedListings.map((listing) => (
                      <tr key={listing.id} className="hover:bg-gray-50">
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="flex items-center">
                            <div className="flex-shrink-0 h-16 w-16">
                              <img
                                className="h-16 w-16 rounded-lg object-cover"
                                src={listing.images[0] || '/api/placeholder/64/64'}
                                alt={listing.title}
                              />
                            </div>
                            <div className="ml-4">
                              <div className="text-sm font-medium text-gray-900">
                                {listing.title}
                              </div>
                              <div className="text-sm text-gray-500">
                                {listing.price} {listing.currency} • {listing.location}
                              </div>
                              <div className="text-xs text-gray-400">
                                {listing.brand} {listing.model} {listing.year}
                              </div>
                            </div>
                          </div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="flex items-center space-x-2">
                            {getStatusIcon(listing.status)}
                            <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getStatusColor(listing.status)}`}>
                              {listing.status.charAt(0).toUpperCase() + listing.status.slice(1)}
                            </span>
                          </div>
                          {listing.rejectionReason && (
                            <div className="mt-1 text-xs text-red-600">
                              {listing.rejectionReason}
                            </div>
                          )}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="flex items-center space-x-1 text-sm text-gray-900">
                            <EyeIcon className="h-4 w-4 text-gray-400" />
                            <span>{listing.views}</span>
                          </div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="flex items-center space-x-1 text-sm text-gray-900">
                            <HeartIcon className="h-4 w-4 text-gray-400" />
                            <span>{listing.favorites}</span>
                          </div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                          {new Date(listing.lastUpdated).toLocaleDateString()}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                          <div className="flex items-center justify-end space-x-2">
                            {listing.status === 'published' && (
                              <Link
                                to={`/listings/${listing.id}`}
                                className="text-blue-600 hover:text-blue-900 p-1"
                                title="View Listing"
                              >
                                <EyeIcon className="h-4 w-4" />
                              </Link>
                            )}
                            <Link
                              to={`/edit-listing/${listing.id}`}
                              className="text-green-600 hover:text-green-900 p-1"
                              title="Edit Listing"
                            >
                              <PencilIcon className="h-4 w-4" />
                            </Link>
                            <button
                              onClick={() => setShowDeleteModal(listing.id)}
                              className="text-red-600 hover:text-red-900 p-1"
                              title="Delete Listing"
                            >
                              <TrashIcon className="h-4 w-4" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              ) : (
                <div className="text-center py-12">
                  <div className="text-gray-400 mb-4">
                    <svg className="w-16 h-16 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
                    </svg>
                  </div>
                  <h3 className="text-lg font-medium text-gray-900 mb-2">
                    {filter === 'all' ? 'No listings yet' : `No ${filter} listings`}
                  </h3>
                  <p className="text-gray-500 mb-6">
                    {filter === 'all'
                      ? "You haven't posted any listings yet."
                      : `You don't have any ${filter} listings.`}
                  </p>
                  <Link
                    to="/post-ad"
                    className="inline-flex items-center space-x-2 bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors"
                  >
                    <PlusIcon className="h-5 w-5" />
                    <span>Post Your First Ad</span>
                  </Link>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Delete Confirmation Modal */}
      {showDeleteModal && (
        <div className="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full z-50">
          <div className="relative top-20 mx-auto p-5 border w-96 shadow-lg rounded-md bg-white">
            <div className="mt-3 text-center">
              <div className="mx-auto flex items-center justify-center h-12 w-12 rounded-full bg-red-100">
                <TrashIcon className="h-6 w-6 text-red-600" />
              </div>
              <h3 className="text-lg font-medium text-gray-900 mt-4">Delete Listing</h3>
              <div className="mt-2 px-7 py-3">
                <p className="text-sm text-gray-500">
                  Are you sure you want to delete this listing? This action cannot be undone.
                </p>
              </div>
              <div className="flex justify-center space-x-4 mt-4">
                <button
                  onClick={() => setShowDeleteModal(null)}
                  className="px-4 py-2 bg-gray-300 text-gray-800 text-base font-medium rounded-md shadow-sm hover:bg-gray-400 focus:outline-none focus:ring-2 focus:ring-gray-300"
                >
                  Cancel
                </button>
                <button
                  onClick={() => handleDelete(showDeleteModal)}
                  className="px-4 py-2 bg-red-600 text-white text-base font-medium rounded-md shadow-sm hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-red-500"
                >
                  Delete
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </GuestLayout>
  );
};

export default MyListings;
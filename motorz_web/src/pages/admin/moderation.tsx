import React, { useState, useEffect } from 'react';
import AdminLayout from '../../layouts/AdminLayout';
import {
  MagnifyingGlassIcon,
  FunnelIcon,
  EllipsisVerticalIcon,
  CheckCircleIcon,
  XCircleIcon,
  ExclamationTriangleIcon,
  EyeIcon,
  ClockIcon,
  FlagIcon,
  UserCircleIcon,
  CalendarIcon,
  MapPinIcon,
  CurrencyDollarIcon,
  ShieldExclamationIcon
} from '@heroicons/react/24/outline';

interface Listing {
  id: number;
  title: string;
  description: string;
  price: number;
  currency: string;
  category: string;
  brand: string;
  model: string;
  year: number;
  location: string;
  images: string[];
  seller: {
    id: number;
    name: string;
    email: string;
    phone: string;
    avatar?: string;
    verified: boolean;
  };
  status: 'pending' | 'reported' | 'approved' | 'rejected';
  reportReason?: string;
  reportedBy?: {
    id: number;
    name: string;
    reason: string;
  }[];
  submittedAt: string;
  reportedAt?: string;
  views: number;
  favorites: number;
}

const Moderation = () => {
  const [listings, setListings] = useState<Listing[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<'pending' | 'reported'>('pending');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [showFilters, setShowFilters] = useState(false);
  const [selectedListing, setSelectedListing] = useState<Listing | null>(null);
  const [showListingModal, setShowListingModal] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [listingsPerPage] = useState(10);

  // Mock data - replace with real API calls
  const mockListings: Listing[] = [
    {
      id: 1,
      title: '2023 Toyota Camry Hybrid - Excellent Condition',
      description: 'Well maintained Toyota Camry with low mileage. Perfect for daily commuting.',
      price: 8500,
      currency: 'KD',
      category: 'Cars',
      brand: 'Toyota',
      model: 'Camry',
      year: 2023,
      location: 'Kuwait City',
      images: ['/api/placeholder/400/300', '/api/placeholder/400/300'],
      seller: {
        id: 1,
        name: 'Ahmed Mohammed',
        email: 'ahmed.mohammed@email.com',
        phone: '+965 9876 5432',
        verified: true
      },
      status: 'pending',
      submittedAt: '2024-01-20T10:30:00Z',
      views: 0,
      favorites: 0
    },
    {
      id: 2,
      title: '2022 BMW X5 M Sport Package',
      description: 'Luxury SUV with premium features and excellent performance.',
      price: 25000,
      currency: 'KD',
      category: 'Cars',
      brand: 'BMW',
      model: 'X5',
      year: 2022,
      location: 'Hawalli',
      images: ['/api/placeholder/400/300', '/api/placeholder/400/300'],
      seller: {
        id: 2,
        name: 'Sarah Al-Rashid',
        email: 'sarah.alrashid@email.com',
        phone: '+965 1234 5678',
        verified: false
      },
      status: 'reported',
      reportReason: 'Suspicious pricing',
      reportedBy: [
        {
          id: 3,
          name: 'Mohammed Al-Sabah',
          reason: 'Price seems too low for this model'
        },
        {
          id: 4,
          name: 'Fatima Al-Zahra',
          reason: 'Seller seems unresponsive'
        }
      ],
      submittedAt: '2024-01-18T14:20:00Z',
      reportedAt: '2024-01-19T09:15:00Z',
      views: 234,
      favorites: 12
    },
    {
      id: 3,
      title: '2021 Mercedes C-Class AMG Line',
      description: 'Premium sedan with AMG styling package and advanced features.',
      price: 18500,
      currency: 'KD',
      category: 'Cars',
      brand: 'Mercedes',
      model: 'C-Class',
      year: 2021,
      location: 'Salmiya',
      images: ['/api/placeholder/400/300'],
      seller: {
        id: 5,
        name: 'Omar Al-Mutairi',
        email: 'omar.almutairi@email.com',
        phone: '+965 3333 4444',
        verified: true
      },
      status: 'pending',
      submittedAt: '2024-01-19T16:45:00Z',
      views: 0,
      favorites: 0
    },
    {
      id: 4,
      title: 'Motorcycle Parts - Engine Components',
      description: 'Various motorcycle engine parts in good condition.',
      price: 150,
      currency: 'KD',
      category: 'Parts',
      brand: 'Honda',
      model: 'CBR',
      year: 2020,
      location: 'Jahra',
      images: ['/api/placeholder/400/300'],
      seller: {
        id: 6,
        name: 'Layla Al-Ahmad',
        email: 'layla.alahmad@email.com',
        phone: '+965 6666 7777',
        verified: false
      },
      status: 'reported',
      reportReason: 'Counterfeit parts suspected',
      reportedBy: [
        {
          id: 7,
          name: 'Ali Al-Kandari',
          reason: 'Parts look fake'
        }
      ],
      submittedAt: '2024-01-17T11:30:00Z',
      reportedAt: '2024-01-18T13:20:00Z',
      views: 89,
      favorites: 3
    }
  ];

  useEffect(() => {
    // Simulate API call
    const timer = setTimeout(() => {
      setListings(mockListings);
      setLoading(false);
    }, 1000);
    return () => clearTimeout(timer);
  }, []);

  // Filter listings based on active tab, search, and filters
  const filteredListings = listings.filter(listing => {
    const matchesTab = listing.status === activeTab;
    const matchesSearch = listing.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         listing.seller.name.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || listing.category === selectedCategory;
    return matchesTab && matchesSearch && matchesCategory;
  });

  // Pagination
  const indexOfLastListing = currentPage * listingsPerPage;
  const indexOfFirstListing = indexOfLastListing - listingsPerPage;
  const currentListings = filteredListings.slice(indexOfFirstListing, indexOfLastListing);
  const totalPages = Math.ceil(filteredListings.length / listingsPerPage);

  const handleListingAction = (action: string, listing: Listing) => {
    switch (action) {
      case 'view':
        setSelectedListing(listing);
        setShowListingModal(true);
        break;
      case 'approve':
        setListings(prev => prev.map(l => 
          l.id === listing.id ? { ...l, status: 'approved' as const } : l
        ));
        console.log('Approved listing:', listing.id);
        break;
      case 'reject':
        setListings(prev => prev.map(l => 
          l.id === listing.id ? { ...l, status: 'rejected' as const } : l
        ));
        console.log('Rejected listing:', listing.id);
        break;
      case 'ban_user':
        console.log('Ban user:', listing.seller.id);
        break;
      default:
        break;
    }
  };

  const getStatusBadge = (status: string) => {
    const statusConfig = {
      pending: { color: 'bg-yellow-100 text-yellow-800', icon: ClockIcon },
      reported: { color: 'bg-red-100 text-red-800', icon: FlagIcon },
      approved: { color: 'bg-green-100 text-green-800', icon: CheckCircleIcon },
      rejected: { color: 'bg-gray-100 text-gray-800', icon: XCircleIcon }
    };
    
    const config = statusConfig[status as keyof typeof statusConfig];
    const Icon = config.icon;
    
    return (
      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${config.color}`}>
        <Icon className="w-3 h-3 mr-1" />
        {status.charAt(0).toUpperCase() + status.slice(1)}
      </span>
    );
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const tabs = [
    {
      id: 'pending',
      name: 'Pending Approval',
      count: listings.filter(l => l.status === 'pending').length,
      icon: ClockIcon
    },
    {
      id: 'reported',
      name: 'Reported Listings',
      count: listings.filter(l => l.status === 'reported').length,
      icon: FlagIcon
    }
  ];

  return (
    <AdminLayout title="Moderation - Motorz Admin" description="Moderate listings and handle reports">
      <div className="px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="sm:flex sm:items-center">
          <div className="sm:flex-auto">
            <h1 className="text-2xl font-semibold text-gray-900">Moderation</h1>
            <p className="mt-2 text-sm text-gray-700">
              Review pending listings and handle reported content to maintain platform quality.
            </p>
          </div>
        </div>

        {/* Tabs */}
        <div className="mt-6">
          <div className="border-b border-gray-200">
            <nav className="-mb-px flex space-x-8">
              {tabs.map((tab) => {
                const Icon = tab.icon;
                return (
                  <button
                    key={tab.id}
                    onClick={() => {
                      setActiveTab(tab.id as 'pending' | 'reported');
                      setCurrentPage(1);
                    }}
                    className={`group inline-flex items-center py-2 px-1 border-b-2 font-medium text-sm ${
                      activeTab === tab.id
                        ? 'border-blue-500 text-blue-600'
                        : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                    }`}
                  >
                    <Icon className={`mr-2 h-5 w-5 ${
                      activeTab === tab.id ? 'text-blue-500' : 'text-gray-400 group-hover:text-gray-500'
                    }`} />
                    {tab.name}
                    {tab.count > 0 && (
                      <span className={`ml-2 py-0.5 px-2.5 rounded-full text-xs font-medium ${
                        activeTab === tab.id
                          ? 'bg-blue-100 text-blue-600'
                          : 'bg-gray-100 text-gray-900'
                      }`}>
                        {tab.count}
                      </span>
                    )}
                  </button>
                );
              })}
            </nav>
          </div>
        </div>

        {/* Search and Filters */}
        <div className="mt-6">
          <div className="flex flex-col sm:flex-row gap-4">
            {/* Search */}
            <div className="flex-1">
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <MagnifyingGlassIcon className="h-5 w-5 text-gray-400" />
                </div>
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md leading-5 bg-white placeholder-gray-500 focus:outline-none focus:placeholder-gray-400 focus:ring-1 focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                  placeholder="Search listings or sellers..."
                />
              </div>
            </div>

            {/* Filter Toggle */}
            <button
              onClick={() => setShowFilters(!showFilters)}
              className="inline-flex items-center px-4 py-2 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
            >
              <FunnelIcon className="h-4 w-4 mr-2" />
              Filters
            </button>
          </div>

          {/* Filters */}
          {showFilters && (
            <div className="mt-4 p-4 bg-gray-50 rounded-lg">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Category
                  </label>
                  <select
                    value={selectedCategory}
                    onChange={(e) => setSelectedCategory(e.target.value)}
                    className="block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm rounded-md"
                  >
                    <option value="all">All Categories</option>
                    <option value="Cars">Cars</option>
                    <option value="Parts">Parts</option>
                    <option value="Motorcycles">Motorcycles</option>
                    <option value="Boats">Boats</option>
                    <option value="Services">Services</option>
                  </select>
                </div>
                <div className="sm:col-span-3 flex items-end">
                  <button
                    onClick={() => {
                      setSearchQuery('');
                      setSelectedCategory('all');
                    }}
                    className="w-full sm:w-auto px-4 py-2 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
                  >
                    Clear Filters
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Listings Grid */}
        <div className="mt-8">
          {loading ? (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {Array.from({ length: 4 }).map((_, index) => (
                <div key={index} className="bg-white shadow rounded-lg p-6">
                  <div className="animate-pulse">
                    <div className="flex items-start space-x-4">
                      <div className="w-24 h-24 bg-gray-200 rounded-lg"></div>
                      <div className="flex-1 space-y-2">
                        <div className="h-4 bg-gray-200 rounded w-3/4"></div>
                        <div className="h-3 bg-gray-200 rounded w-1/2"></div>
                        <div className="h-3 bg-gray-200 rounded w-1/4"></div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : currentListings.length === 0 ? (
            <div className="text-center py-12">
              <ShieldExclamationIcon className="mx-auto h-12 w-12 text-gray-400" />
              <h3 className="mt-2 text-sm font-medium text-gray-900">
                No {activeTab} listings
              </h3>
              <p className="mt-1 text-sm text-gray-500">
                {activeTab === 'pending' 
                  ? 'All listings have been reviewed.'
                  : 'No reported listings at the moment.'
                }
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {currentListings.map((listing) => (
                <div key={listing.id} className="bg-white shadow rounded-lg overflow-hidden">
                  <div className="p-6">
                    <div className="flex items-start justify-between">
                      <div className="flex items-start space-x-4 flex-1">
                        <div className="flex-shrink-0">
                          <img
                            className="w-24 h-24 object-cover rounded-lg"
                            src={listing.images[0]}
                            alt={listing.title}
                          />
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-start justify-between">
                            <div className="flex-1">
                              <h3 className="text-lg font-medium text-gray-900 truncate">
                                {listing.title}
                              </h3>
                              <div className="mt-1 flex items-center space-x-2">
                                {getStatusBadge(listing.status)}
                                {listing.seller.verified && (
                                  <CheckCircleIcon className="h-4 w-4 text-green-500" />
                                )}
                              </div>
                            </div>
                            <div className="ml-2 flex-shrink-0">
                              <div className="relative inline-block text-left">
                                <button
                                  className="inline-flex items-center p-2 border border-transparent rounded-full shadow-sm text-gray-400 hover:text-gray-500 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
                                  onClick={() => {
                                    const dropdown = document.getElementById(`dropdown-${listing.id}`);
                                    if (dropdown) {
                                      dropdown.classList.toggle('hidden');
                                    }
                                  }}
                                >
                                  <EllipsisVerticalIcon className="h-5 w-5" />
                                </button>
                                <div
                                  id={`dropdown-${listing.id}`}
                                  className="hidden origin-top-right absolute right-0 mt-2 w-48 rounded-md shadow-lg bg-white ring-1 ring-black ring-opacity-5 focus:outline-none z-10"
                                >
                                  <div className="py-1">
                                    <button
                                      onClick={() => handleListingAction('view', listing)}
                                      className="flex items-center w-full px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                                    >
                                      <EyeIcon className="mr-3 h-4 w-4" />
                                      View Details
                                    </button>
                                    <button
                                      onClick={() => handleListingAction('approve', listing)}
                                      className="flex items-center w-full px-4 py-2 text-sm text-green-700 hover:bg-green-50"
                                    >
                                      <CheckCircleIcon className="mr-3 h-4 w-4" />
                                      Approve
                                    </button>
                                    <button
                                      onClick={() => handleListingAction('reject', listing)}
                                      className="flex items-center w-full px-4 py-2 text-sm text-red-700 hover:bg-red-50"
                                    >
                                      <XCircleIcon className="mr-3 h-4 w-4" />
                                      Reject
                                    </button>
                                    <button
                                      onClick={() => handleListingAction('ban_user', listing)}
                                      className="flex items-center w-full px-4 py-2 text-sm text-red-700 hover:bg-red-50"
                                    >
                                      <ExclamationTriangleIcon className="mr-3 h-4 w-4" />
                                      Ban User
                                    </button>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                          
                          <div className="mt-2 space-y-1">
                            <div className="flex items-center text-sm text-gray-500">
                              <CurrencyDollarIcon className="h-4 w-4 mr-1" />
                              <span className="font-semibold text-blue-600">
                                {listing.currency} {listing.price.toLocaleString()}
                              </span>
                            </div>
                            <div className="flex items-center text-sm text-gray-500">
                              <MapPinIcon className="h-4 w-4 mr-1" />
                              {listing.location}
                            </div>
                            <div className="flex items-center text-sm text-gray-500">
                              <CalendarIcon className="h-4 w-4 mr-1" />
                              {listing.year} {listing.brand} {listing.model}
                            </div>
                          </div>

                          {/* Seller Info */}
                          <div className="mt-3 flex items-center">
                            <div className="flex-shrink-0">
                              {listing.seller.avatar ? (
                                <img className="h-6 w-6 rounded-full" src={listing.seller.avatar} alt="" />
                              ) : (
                                <UserCircleIcon className="h-6 w-6 text-gray-400" />
                              )}
                            </div>
                            <div className="ml-2">
                              <p className="text-sm font-medium text-gray-900">{listing.seller.name}</p>
                            </div>
                          </div>

                          {/* Report Info */}
                          {listing.status === 'reported' && listing.reportedBy && (
                            <div className="mt-3 p-3 bg-red-50 rounded-md">
                              <div className="flex items-center">
                                <FlagIcon className="h-4 w-4 text-red-500 mr-2" />
                                <span className="text-sm font-medium text-red-800">
                                  Reported by {listing.reportedBy.length} user(s)
                                </span>
                              </div>
                              <div className="mt-1">
                                <p className="text-sm text-red-700">
                                  Main reason: {listing.reportedBy[0].reason}
                                </p>
                              </div>
                            </div>
                          )}

                          {/* Timestamps */}
                          <div className="mt-3 text-xs text-gray-500">
                            <p>Submitted: {formatDate(listing.submittedAt)}</p>
                            {listing.reportedAt && (
                              <p>Reported: {formatDate(listing.reportedAt)}</p>
                            )}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Pagination */}
        {!loading && totalPages > 1 && (
          <div className="mt-6 flex items-center justify-between">
            <div className="flex-1 flex justify-between sm:hidden">
              <button
                onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
                disabled={currentPage === 1}
                className="relative inline-flex items-center px-4 py-2 border border-gray-300 text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Previous
              </button>
              <button
                onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
                disabled={currentPage === totalPages}
                className="ml-3 relative inline-flex items-center px-4 py-2 border border-gray-300 text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Next
              </button>
            </div>
            <div className="hidden sm:flex-1 sm:flex sm:items-center sm:justify-between">
              <div>
                <p className="text-sm text-gray-700">
                  Showing <span className="font-medium">{indexOfFirstListing + 1}</span> to{' '}
                  <span className="font-medium">{Math.min(indexOfLastListing, filteredListings.length)}</span> of{' '}
                  <span className="font-medium">{filteredListings.length}</span> results
                </p>
              </div>
              <div>
                <nav className="relative z-0 inline-flex rounded-md shadow-sm -space-x-px" aria-label="Pagination">
                  <button
                    onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
                    disabled={currentPage === 1}
                    className="relative inline-flex items-center px-2 py-2 rounded-l-md border border-gray-300 bg-white text-sm font-medium text-gray-500 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    Previous
                  </button>
                  {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                    <button
                      key={page}
                      onClick={() => setCurrentPage(page)}
                      className={`relative inline-flex items-center px-4 py-2 border text-sm font-medium ${
                        page === currentPage
                          ? 'z-10 bg-blue-50 border-blue-500 text-blue-600'
                          : 'bg-white border-gray-300 text-gray-500 hover:bg-gray-50'
                      }`}
                    >
                      {page}
                    </button>
                  ))}
                  <button
                    onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
                    disabled={currentPage === totalPages}
                    className="relative inline-flex items-center px-2 py-2 rounded-r-md border border-gray-300 bg-white text-sm font-medium text-gray-500 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    Next
                  </button>
                </nav>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Listing Detail Modal */}
      {showListingModal && selectedListing && (
        <div className="fixed inset-0 z-50 overflow-y-auto">
          <div className="flex items-end justify-center min-h-screen pt-4 px-4 pb-20 text-center sm:block sm:p-0">
            <div className="fixed inset-0 bg-gray-500 bg-opacity-75 transition-opacity" onClick={() => setShowListingModal(false)} />
            <div className="inline-block align-bottom bg-white rounded-lg text-left overflow-hidden shadow-xl transform transition-all sm:my-8 sm:align-middle sm:max-w-4xl sm:w-full">
              <div className="bg-white px-4 pt-5 pb-4 sm:p-6 sm:pb-4">
                <div className="sm:flex sm:items-start">
                  <div className="mt-3 text-center sm:mt-0 sm:text-left w-full">
                    <h3 className="text-lg leading-6 font-medium text-gray-900 mb-4">
                      Listing Details
                    </h3>
                    
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                      {/* Images */}
                      <div>
                        <div className="space-y-4">
                          {selectedListing.images.map((image, index) => (
                            <img
                              key={index}
                              className="w-full h-48 object-cover rounded-lg"
                              src={image}
                              alt={`${selectedListing.title} ${index + 1}`}
                            />
                          ))}
                        </div>
                      </div>
                      
                      {/* Details */}
                      <div className="space-y-4">
                        <div>
                          <h4 className="text-xl font-semibold text-gray-900">{selectedListing.title}</h4>
                          <p className="text-2xl font-bold text-blue-600 mt-1">
                            {selectedListing.currency} {selectedListing.price.toLocaleString()}
                          </p>
                        </div>
                        
                        <div className="grid grid-cols-2 gap-4">
                          <div>
                            <label className="block text-sm font-medium text-gray-700">Category</label>
                            <p className="mt-1 text-sm text-gray-900">{selectedListing.category}</p>
                          </div>
                          <div>
                            <label className="block text-sm font-medium text-gray-700">Brand</label>
                            <p className="mt-1 text-sm text-gray-900">{selectedListing.brand}</p>
                          </div>
                          <div>
                            <label className="block text-sm font-medium text-gray-700">Model</label>
                            <p className="mt-1 text-sm text-gray-900">{selectedListing.model}</p>
                          </div>
                          <div>
                            <label className="block text-sm font-medium text-gray-700">Year</label>
                            <p className="mt-1 text-sm text-gray-900">{selectedListing.year}</p>
                          </div>
                          <div>
                            <label className="block text-sm font-medium text-gray-700">Location</label>
                            <p className="mt-1 text-sm text-gray-900">{selectedListing.location}</p>
                          </div>
                          <div>
                            <label className="block text-sm font-medium text-gray-700">Status</label>
                            <div className="mt-1">{getStatusBadge(selectedListing.status)}</div>
                          </div>
                        </div>
                        
                        <div>
                          <label className="block text-sm font-medium text-gray-700">Description</label>
                          <p className="mt-1 text-sm text-gray-900">{selectedListing.description}</p>
                        </div>
                        
                        {/* Seller Info */}
                        <div className="border-t pt-4">
                          <h5 className="text-sm font-medium text-gray-900 mb-2">Seller Information</h5>
                          <div className="flex items-center space-x-3">
                            {selectedListing.seller.avatar ? (
                              <img className="h-10 w-10 rounded-full" src={selectedListing.seller.avatar} alt="" />
                            ) : (
                              <UserCircleIcon className="h-10 w-10 text-gray-400" />
                            )}
                            <div>
                              <div className="flex items-center">
                                <p className="text-sm font-medium text-gray-900">{selectedListing.seller.name}</p>
                                {selectedListing.seller.verified && (
                                  <CheckCircleIcon className="ml-1 h-4 w-4 text-green-500" />
                                )}
                              </div>
                              <p className="text-sm text-gray-500">{selectedListing.seller.email}</p>
                              <p className="text-sm text-gray-500">{selectedListing.seller.phone}</p>
                            </div>
                          </div>
                        </div>
                        
                        {/* Report Details */}
                        {selectedListing.status === 'reported' && selectedListing.reportedBy && (
                          <div className="border-t pt-4">
                            <h5 className="text-sm font-medium text-gray-900 mb-2">Report Details</h5>
                            <div className="space-y-2">
                              {selectedListing.reportedBy.map((report, index) => (
                                <div key={index} className="p-3 bg-red-50 rounded-md">
                                  <p className="text-sm font-medium text-red-800">{report.name}</p>
                                  <p className="text-sm text-red-700">{report.reason}</p>
                                </div>
                              ))}
                            </div>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="bg-gray-50 px-4 py-3 sm:px-6 sm:flex sm:flex-row-reverse">
                <button
                  type="button"
                  onClick={() => {
                    handleListingAction('approve', selectedListing);
                    setShowListingModal(false);
                  }}
                  className="w-full inline-flex justify-center rounded-md border border-transparent shadow-sm px-4 py-2 bg-green-600 text-base font-medium text-white hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500 sm:ml-3 sm:w-auto sm:text-sm"
                >
                  Approve
                </button>
                <button
                  type="button"
                  onClick={() => {
                    handleListingAction('reject', selectedListing);
                    setShowListingModal(false);
                  }}
                  className="mt-3 w-full inline-flex justify-center rounded-md border border-transparent shadow-sm px-4 py-2 bg-red-600 text-base font-medium text-white hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500 sm:mt-0 sm:ml-3 sm:w-auto sm:text-sm"
                >
                  Reject
                </button>
                <button
                  type="button"
                  onClick={() => setShowListingModal(false)}
                  className="mt-3 w-full inline-flex justify-center rounded-md border border-gray-300 shadow-sm px-4 py-2 bg-white text-base font-medium text-gray-700 hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 sm:mt-0 sm:ml-3 sm:w-auto sm:text-sm"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </AdminLayout>
  );
};

export default Moderation;
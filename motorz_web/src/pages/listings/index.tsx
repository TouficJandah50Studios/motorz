import React, { useState } from 'react';
import GuestLayout from '../../layouts/GuestLayout';
import ListingCard from '../../components/listings/ListingCard';
import FilterSidebar from '../../components/listings/FilterSidebar';
import { 
  FunnelIcon,
  Squares2X2Icon,
  ListBulletIcon,
  ChevronDownIcon,
  XMarkIcon,
  MagnifyingGlassIcon
} from '@heroicons/react/24/outline';

interface Listing {
  id: string;
  title: string;
  price: string;
  location: string;
  postedTime: string;
  image: string;
  category: string;
  brand: string;
  model: string;
  year: number;
  mileage: string;
  fuelType: string;
  transmission: string;
  isFeatured: boolean;
}

const AllListingsPage: React.FC = () => {
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [showFilters, setShowFilters] = useState(false);
  const [sortBy, setSortBy] = useState('newest');
  const [currentPage, setCurrentPage] = useState(1);
  const [searchQuery, setSearchQuery] = useState('');
  const [filters, setFilters] = useState({
    category: '',
    brand: '',
    model: '',
    priceRange: [0, 100000] as [number, number],
    yearRange: [2000, 2024] as [number, number],
    location: '',
    fuelType: '',
    transmission: '',
    mileageRange: [0, 300000] as [number, number]
  });
  const itemsPerPage = 12;

  // Mock data - replace with actual API data
  const listings: Listing[] = [
    {
      id: '1',
      title: 'Mercedes-Benz EQC 400 4MATIC',
      price: '25,000 KWD',
      location: 'Kuwait City',
      postedTime: '2 hours ago',
      image: '/api/placeholder/300/200',
      category: 'Cars',
      brand: 'Mercedes-Benz',
      model: 'EQC',
      year: 2023,
      mileage: '15,000 km',
      fuelType: 'Electric',
      transmission: 'Automatic',
      isFeatured: true
    },
    {
      id: '2',
      title: 'BMW X5 xDrive40i',
      price: '18,500 KWD',
      location: 'Hawalli',
      postedTime: '5 hours ago',
      image: '/api/placeholder/300/200',
      category: 'Cars',
      brand: 'BMW',
      model: 'X5',
      year: 2022,
      mileage: '25,000 km',
      fuelType: 'Petrol',
      transmission: 'Automatic',
      isFeatured: false
    },
    {
      id: '3',
      title: 'Toyota Camry Hybrid LE',
      price: '12,000 KWD',
      location: 'Salmiya',
      postedTime: '1 day ago',
      image: '/api/placeholder/300/200',
      category: 'Cars',
      brand: 'Toyota',
      model: 'Camry',
      year: 2021,
      mileage: '35,000 km',
      fuelType: 'Hybrid',
      transmission: 'CVT',
      isFeatured: false
    },
    {
      id: '4',
      title: 'Audi A8 L 55 TFSI',
      price: '22,000 KWD',
      location: 'Jabriya',
      postedTime: '3 hours ago',
      image: '/api/placeholder/300/200',
      category: 'Cars',
      brand: 'Audi',
      model: 'A8',
      year: 2023,
      mileage: '8,000 km',
      fuelType: 'Petrol',
      transmission: 'Automatic',
      isFeatured: true
    },
    {
      id: '5',
      title: 'Range Rover Sport HSE',
      price: '28,000 KWD',
      location: 'Fintas',
      postedTime: '6 hours ago',
      image: '/api/placeholder/300/200',
      category: 'Cars',
      brand: 'Land Rover',
      model: 'Range Rover Sport',
      year: 2023,
      mileage: '12,000 km',
      fuelType: 'Petrol',
      transmission: 'Automatic',
      isFeatured: false
    },
    {
      id: '6',
      title: 'Porsche 911 Carrera S',
      price: '45,000 KWD',
      location: 'Kuwait City',
      postedTime: '4 hours ago',
      image: '/api/placeholder/300/200',
      category: 'Cars',
      brand: 'Porsche',
      model: '911',
      year: 2023,
      mileage: '5,000 km',
      fuelType: 'Petrol',
      transmission: 'Manual',
      isFeatured: true
    }
  ];

  const sortOptions = [
    { value: 'newest', label: 'Newest First' },
    { value: 'oldest', label: 'Oldest First' },
    { value: 'price-low', label: 'Price: Low to High' },
    { value: 'price-high', label: 'Price: High to Low' },
    { value: 'mileage-low', label: 'Mileage: Low to High' },
    { value: 'year-new', label: 'Year: Newest First' }
  ];

  const totalPages = Math.ceil(listings.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const currentListings = listings.slice(startIndex, startIndex + itemsPerPage);

  return (
    <GuestLayout
      title="Browse All Listings - Cars, Boats, Motorcycles | Motorz"
      description="Browse thousands of vehicles for sale and rent in Kuwait. Find cars, boats, motorcycles, parts and services on Motorz marketplace."
    >
      <div className="bg-gray-50 min-h-screen">
        {/* Header */}
        <div className="bg-white shadow-sm border-b">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between">
              <div>
                <h1 className="text-2xl md:text-3xl font-bold text-gray-900">
                  All Listings
                </h1>
                <p className="text-gray-600 mt-1">
                  {listings.length} vehicles available
                </p>
              </div>
              
              {/* Search Bar */}
              <div className="mt-4 md:mt-0 md:w-96">
                <div className="relative">
                  <MagnifyingGlassIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                  <input
                    type="text"
                    placeholder="Search listings..."
                    className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
              </div>
            </div>
            
            {/* Controls */}
            <div className="mt-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              {/* Filter Toggle (Mobile) */}
              <button
                onClick={() => setShowFilters(!showFilters)}
                className="lg:hidden flex items-center space-x-2 px-4 py-2 bg-gray-100 rounded-lg hover:bg-gray-200 transition-colors"
              >
                <FunnelIcon className="h-5 w-5" />
                <span>Filters</span>
              </button>
              
              {/* Sort and View Controls */}
              <div className="flex items-center space-x-4">
                {/* Sort Dropdown */}
                <div className="relative">
                  <select
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value)}
                    className="appearance-none bg-white border border-gray-300 rounded-lg px-4 py-2 pr-8 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  >
                    {sortOptions.map((option) => (
                      <option key={option.value} value={option.value}>
                        {option.label}
                      </option>
                    ))}
                  </select>
                  <ChevronDownIcon className="absolute right-2 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400 pointer-events-none" />
                </div>
                
                {/* View Mode Toggle */}
                <div className="flex bg-gray-100 rounded-lg p-1">
                  <button
                    onClick={() => setViewMode('grid')}
                    className={`p-2 rounded-md transition-colors ${
                      viewMode === 'grid'
                        ? 'bg-white shadow-sm text-blue-600'
                        : 'text-gray-600 hover:text-gray-900'
                    }`}
                  >
                    <Squares2X2Icon className="h-5 w-5" />
                  </button>
                  <button
                    onClick={() => setViewMode('list')}
                    className={`p-2 rounded-md transition-colors ${
                      viewMode === 'list'
                        ? 'bg-white shadow-sm text-blue-600'
                        : 'text-gray-600 hover:text-gray-900'
                    }`}
                  >
                    <ListBulletIcon className="h-5 w-5" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="flex flex-col lg:flex-row gap-8">
            {/* Sidebar Filters */}
            <div className={`lg:w-1/4 ${showFilters ? 'block' : 'hidden lg:block'}`}>
              <div className="lg:hidden mb-4">
                <button
                  onClick={() => setShowFilters(false)}
                  className="flex items-center text-gray-600 hover:text-gray-900"
                >
                  <XMarkIcon className="h-5 w-5 mr-2" />
                  Close Filters
                </button>
              </div>
              <FilterSidebar 
                isOpen={showFilters}
                onClose={() => setShowFilters(false)}
                filters={filters}
                onFiltersChange={setFilters}
              />
            </div>

            {/* Main Content */}
            <div className="lg:w-3/4">
              {/* Results Grid/List */}
              <div className={`${
                viewMode === 'grid' 
                  ? 'grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6' 
                  : 'space-y-4'
              }`}>
                {currentListings.map((listing) => (
                  <ListingCard 
                    key={listing.id} 
                    listing={listing} 
                    viewMode={viewMode}
                  />
                ))}
              </div>

              {/* Pagination */}
              <div className="mt-12 flex justify-center">
                <nav className="flex items-center space-x-2">
                  <button
                    onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
                    disabled={currentPage === 1}
                    className="px-3 py-2 rounded-lg border border-gray-300 text-gray-600 hover:bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    Previous
                  </button>
                  
                  {Array.from({ length: totalPages }).map((_, index) => {
                    const page = index + 1;
                    return (
                      <button
                        key={page}
                        onClick={() => setCurrentPage(page)}
                        className={`px-3 py-2 rounded-lg ${
                          currentPage === page
                            ? 'bg-blue-600 text-white'
                            : 'border border-gray-300 text-gray-600 hover:bg-gray-100'
                        }`}
                      >
                        {page}
                      </button>
                    );
                  })}
                  
                  <button
                    onClick={() => setCurrentPage(Math.min(totalPages, currentPage + 1))}
                    disabled={currentPage === totalPages}
                    className="px-3 py-2 rounded-lg border border-gray-300 text-gray-600 hover:bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    Next
                  </button>
                </nav>
              </div>
            </div>
          </div>
        </div>
      </div>
    </GuestLayout>
  );
};

export default AllListingsPage;
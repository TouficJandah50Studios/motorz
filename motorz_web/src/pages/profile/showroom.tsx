import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import {
  MapPinIcon,
  CalendarIcon,
  StarIcon,
  ShareIcon,
  PhoneIcon,
  ChatBubbleLeftRightIcon,
  EyeIcon,
  HeartIcon
} from '@heroicons/react/24/outline';
import { StarIcon as StarIconSolid } from '@heroicons/react/24/solid';
import GuestLayout from '../../layouts/GuestLayout';
import ListingCard from '../../components/listings/ListingCard';

interface User {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  city: string;
  profileImage?: string;
  coverImage?: string;
  joinedDate: string;
  isVerified: boolean;
  rating: number;
  totalReviews: number;
  totalListings: number;
  description?: string;
}

interface Review {
  id: string;
  reviewerName: string;
  reviewerImage?: string;
  rating: number;
  comment: string;
  date: string;
}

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
  mileage: number;
  fuelType: string;
  transmission: string;
  isFeatured: boolean;
  isLiked: boolean;
  views: number;
  postedDate: string;
}

const Showroom: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const [activeTab, setActiveTab] = useState('listings');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [isLoading, setIsLoading] = useState(true);
  const [user, setUser] = useState<User | null>(null);
  const [listings, setListings] = useState<Listing[]>([]);
  const [reviews, setReviews] = useState<Review[]>([]);

  // Mock data
  const mockUser: User = {
    id: '1',
    firstName: 'Ahmed',
    lastName: 'Al-Rashid',
    email: 'ahmed@example.com',
    phone: '+965 9999 8888',
    city: 'Kuwait City',
    profileImage: '/api/placeholder/150/150',
    coverImage: '/api/placeholder/1200/300',
    joinedDate: '2022-03-15',
    isVerified: true,
    rating: 4.8,
    totalReviews: 24,
    totalListings: 12,
    description: 'Trusted car dealer with over 5 years of experience in the automotive industry. Specializing in luxury and sports cars. All vehicles are thoroughly inspected and come with warranty.'
  };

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
      mileage: 15000,
      fuelType: 'Petrol',
      transmission: 'Automatic',
      isFeatured: true,
      isLiked: false,
      views: 245,
      postedDate: '2024-01-15'
    },
    {
      id: '2',
      title: '2021 Mercedes-Benz C-Class',
      price: 22000,
      currency: 'KWD',
      images: ['/api/placeholder/400/300', '/api/placeholder/400/300'],
      location: 'Hawalli',
      category: 'Cars',
      brand: 'Mercedes-Benz',
      model: 'C-Class',
      year: 2021,
      mileage: 25000,
      fuelType: 'Petrol',
      transmission: 'Automatic',
      isFeatured: false,
      isLiked: true,
      views: 189,
      postedDate: '2024-01-10'
    },
    {
      id: '3',
      title: '2023 Audi A4 Quattro',
      price: 26000,
      currency: 'KWD',
      images: ['/api/placeholder/400/300', '/api/placeholder/400/300'],
      location: 'Farwaniya',
      category: 'Cars',
      brand: 'Audi',
      model: 'A4',
      year: 2023,
      mileage: 8000,
      fuelType: 'Petrol',
      transmission: 'Automatic',
      isFeatured: true,
      isLiked: false,
      views: 312,
      postedDate: '2024-01-08'
    }
  ];

  const mockReviews: Review[] = [
    {
      id: '1',
      reviewerName: 'Sarah Al-Mutairi',
      reviewerImage: '/api/placeholder/50/50',
      rating: 5,
      comment: 'Excellent service! Ahmed was very professional and the car was exactly as described. Highly recommended!',
      date: '2024-01-20'
    },
    {
      id: '2',
      reviewerName: 'Mohammed Al-Sabah',
      reviewerImage: '/api/placeholder/50/50',
      rating: 4,
      comment: 'Good experience overall. The car was in great condition and the price was fair.',
      date: '2024-01-15'
    },
    {
      id: '3',
      reviewerName: 'Fatima Al-Zahra',
      reviewerImage: '/api/placeholder/50/50',
      rating: 5,
      comment: 'Very trustworthy seller. Quick response and smooth transaction. Will definitely buy from again.',
      date: '2024-01-10'
    }
  ];

  useEffect(() => {
    // Simulate API call
    const fetchUserData = async () => {
      setIsLoading(true);
      try {
        // Mock API delay
        await new Promise(resolve => setTimeout(resolve, 1000));
        setUser(mockUser);
        setListings(mockListings);
        setReviews(mockReviews);
      } catch (error) {
        console.error('Error fetching user data:', error);
      } finally {
        setIsLoading(false);
      }
    };

    if (id) {
      fetchUserData();
    }
  }, [id]);

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: `${user?.firstName} ${user?.lastName}'s Showroom - Motorz`,
        text: `Check out ${user?.firstName}'s listings on Motorz`,
        url: window.location.href
      });
    } else {
      // Fallback: copy to clipboard
      navigator.clipboard.writeText(window.location.href);
      alert('Profile URL copied to clipboard!');
    }
  };

  const handleContact = () => {
    if (user?.phone) {
      window.open(`https://wa.me/${user.phone.replace(/\s+/g, '')}?text=Hi, I'm interested in your listings on Motorz`, '_blank');
    }
  };

  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, index) => (
      <StarIconSolid
        key={index}
        className={`h-4 w-4 ${
          index < Math.floor(rating) ? 'text-yellow-400' : 'text-gray-300'
        }`}
      />
    ));
  };

  if (isLoading) {
    return (
      <GuestLayout title="Loading... - Motorz" description="Loading user showroom">
        <div className="min-h-screen bg-gray-50 flex items-center justify-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
        </div>
      </GuestLayout>
    );
  }

  if (!user) {
    return (
      <GuestLayout title="User Not Found - Motorz" description="User showroom not found">
        <div className="min-h-screen bg-gray-50 flex items-center justify-center">
          <div className="text-center">
            <h1 className="text-2xl font-bold text-gray-900 mb-4">User Not Found</h1>
            <p className="text-gray-600 mb-6">The user you're looking for doesn't exist.</p>
            <button
              onClick={() => router.push('/')}
              className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors"
            >
              Go Home
            </button>
          </div>
        </div>
      </GuestLayout>
    );
  }

  return (
    <GuestLayout
      title={`${user.firstName} ${user.lastName}'s Showroom - Motorz`}
      description={`Browse ${user.firstName}'s listings and contact them directly`}
    >
      <div className="min-h-screen bg-gray-50">
        {/* Cover Image */}
        <div className="relative h-64 md:h-80 bg-gradient-to-r from-blue-600 to-blue-800">
          {user.coverImage && (
            <img
              src={user.coverImage}
              alt="Cover"
              className="w-full h-full object-cover"
            />
          )}
          <div className="absolute inset-0 bg-black bg-opacity-30"></div>
        </div>

        {/* Profile Section */}
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-xl shadow-lg -mt-16 relative z-10 p-6">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between">
              <div className="flex flex-col md:flex-row md:items-center space-y-4 md:space-y-0 md:space-x-6">
                {/* Profile Image */}
                <div className="relative">
                  <img
                    src={user.profileImage || '/api/placeholder/150/150'}
                    alt={`${user.firstName} ${user.lastName}`}
                    className="w-24 h-24 md:w-32 md:h-32 rounded-full border-4 border-white shadow-lg object-cover"
                  />
                  {user.isVerified && (
                    <div className="absolute -bottom-2 -right-2 bg-green-500 text-white rounded-full p-1">
                      <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      </svg>
                    </div>
                  )}
                </div>

                {/* User Info */}
                <div className="flex-1">
                  <div className="flex items-center space-x-2 mb-2">
                    <h1 className="text-2xl md:text-3xl font-bold text-gray-900">
                      {user.firstName} {user.lastName}
                    </h1>
                    {user.isVerified && (
                      <span className="bg-green-100 text-green-800 text-xs px-2 py-1 rounded-full font-medium">
                        Verified
                      </span>
                    )}
                  </div>
                  
                  <div className="flex flex-wrap items-center gap-4 text-sm text-gray-600 mb-3">
                    <div className="flex items-center space-x-1">
                      <MapPinIcon className="h-4 w-4" />
                      <span>{user.city}</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <CalendarIcon className="h-4 w-4" />
                      <span>Joined {new Date(user.joinedDate).toLocaleDateString()}</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <div className="flex">{renderStars(user.rating)}</div>
                      <span>{user.rating} ({user.totalReviews} reviews)</span>
                    </div>
                  </div>

                  {user.description && (
                    <p className="text-gray-700 max-w-2xl">{user.description}</p>
                  )}
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row gap-3 mt-4 md:mt-0">
                <button
                  onClick={handleContact}
                  className="flex items-center justify-center space-x-2 bg-green-600 text-white px-6 py-3 rounded-lg hover:bg-green-700 transition-colors"
                >
                  <ChatBubbleLeftRightIcon className="h-5 w-5" />
                  <span>WhatsApp</span>
                </button>
                <button
                  onClick={() => window.open(`tel:${user.phone}`, '_self')}
                  className="flex items-center justify-center space-x-2 bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors"
                >
                  <PhoneIcon className="h-5 w-5" />
                  <span>Call</span>
                </button>
                <button
                  onClick={handleShare}
                  className="flex items-center justify-center space-x-2 border border-gray-300 text-gray-700 px-6 py-3 rounded-lg hover:bg-gray-50 transition-colors"
                >
                  <ShareIcon className="h-5 w-5" />
                  <span>Share</span>
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Stats */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white rounded-lg shadow p-6 text-center">
              <div className="text-3xl font-bold text-blue-600 mb-2">{user.totalListings}</div>
              <div className="text-gray-600">Total Listings</div>
            </div>
            <div className="bg-white rounded-lg shadow p-6 text-center">
              <div className="text-3xl font-bold text-green-600 mb-2">{user.rating}</div>
              <div className="text-gray-600">Average Rating</div>
            </div>
            <div className="bg-white rounded-lg shadow p-6 text-center">
              <div className="text-3xl font-bold text-purple-600 mb-2">{user.totalReviews}</div>
              <div className="text-gray-600">Total Reviews</div>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-8">
          <div className="bg-white rounded-lg shadow">
            {/* Tab Navigation */}
            <div className="border-b border-gray-200">
              <nav className="flex space-x-8 px-6">
                <button
                  onClick={() => setActiveTab('listings')}
                  className={`py-4 px-1 border-b-2 font-medium text-sm transition-colors ${
                    activeTab === 'listings'
                      ? 'border-blue-500 text-blue-600'
                      : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                  }`}
                >
                  All Listings ({listings.length})
                </button>
                <button
                  onClick={() => setActiveTab('reviews')}
                  className={`py-4 px-1 border-b-2 font-medium text-sm transition-colors ${
                    activeTab === 'reviews'
                      ? 'border-blue-500 text-blue-600'
                      : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                  }`}
                >
                  Reviews ({reviews.length})
                </button>
              </nav>
            </div>

            {/* Tab Content */}
            <div className="p-6">
              {activeTab === 'listings' && (
                <div>
                  {/* View Mode Toggle */}
                  <div className="flex justify-between items-center mb-6">
                    <h3 className="text-lg font-semibold text-gray-900">
                      Listings ({listings.length})
                    </h3>
                    <div className="flex items-center space-x-2">
                      <button
                        onClick={() => setViewMode('grid')}
                        className={`p-2 rounded-lg transition-colors ${
                          viewMode === 'grid'
                            ? 'bg-blue-100 text-blue-600'
                            : 'text-gray-400 hover:text-gray-600'
                        }`}
                      >
                        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                          <path d="M5 3a2 2 0 00-2 2v2a2 2 0 002 2h2a2 2 0 002-2V5a2 2 0 00-2-2H5zM5 11a2 2 0 00-2 2v2a2 2 0 002 2h2a2 2 0 002-2v-2a2 2 0 00-2-2H5zM11 5a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V5zM11 13a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
                        </svg>
                      </button>
                      <button
                        onClick={() => setViewMode('list')}
                        className={`p-2 rounded-lg transition-colors ${
                          viewMode === 'list'
                            ? 'bg-blue-100 text-blue-600'
                            : 'text-gray-400 hover:text-gray-600'
                        }`}
                      >
                        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M3 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1z" clipRule="evenodd" />
                        </svg>
                      </button>
                    </div>
                  </div>

                  {/* Listings Grid/List */}
                  {listings.length > 0 ? (
                    <div className={viewMode === 'grid' ? 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6' : 'space-y-4'}>
                      {listings.map((listing) => (
                        <ListingCard
                          key={listing.id}
                          listing={listing}
                          viewMode={viewMode}
                        />
                      ))}
                    </div>
                  ) : (
                    <div className="text-center py-12">
                      <div className="text-gray-400 mb-4">
                        <svg className="w-16 h-16 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
                        </svg>
                      </div>
                      <h3 className="text-lg font-medium text-gray-900 mb-2">No listings yet</h3>
                      <p className="text-gray-500">This user hasn't posted any listings yet.</p>
                    </div>
                  )}
                </div>
              )}

              {activeTab === 'reviews' && (
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-6">
                    Reviews ({reviews.length})
                  </h3>
                  
                  {reviews.length > 0 ? (
                    <div className="space-y-6">
                      {reviews.map((review) => (
                        <div key={review.id} className="border-b border-gray-200 pb-6 last:border-b-0">
                          <div className="flex items-start space-x-4">
                            <img
                              src={review.reviewerImage || '/api/placeholder/50/50'}
                              alt={review.reviewerName}
                              className="w-12 h-12 rounded-full object-cover"
                            />
                            <div className="flex-1">
                              <div className="flex items-center justify-between mb-2">
                                <h4 className="font-medium text-gray-900">{review.reviewerName}</h4>
                                <span className="text-sm text-gray-500">
                                  {new Date(review.date).toLocaleDateString()}
                                </span>
                              </div>
                              <div className="flex items-center space-x-1 mb-3">
                                {renderStars(review.rating)}
                                <span className="text-sm text-gray-600 ml-2">{review.rating}/5</span>
                              </div>
                              <p className="text-gray-700">{review.comment}</p>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="text-center py-12">
                      <div className="text-gray-400 mb-4">
                        <StarIcon className="w-16 h-16 mx-auto" />
                      </div>
                      <h3 className="text-lg font-medium text-gray-900 mb-2">No reviews yet</h3>
                      <p className="text-gray-500">This user hasn't received any reviews yet.</p>
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </GuestLayout>
  );
};

export default Showroom;
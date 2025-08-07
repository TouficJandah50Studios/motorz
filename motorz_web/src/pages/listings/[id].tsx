import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import {
  HeartIcon,
  ShareIcon,
  MapPinIcon,
  ClockIcon,
  EyeIcon,
  PhoneIcon,
  ChatBubbleLeftRightIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  XMarkIcon,
  MagnifyingGlassPlusIcon
} from '@heroicons/react/24/outline';
import { HeartIcon as HeartSolidIcon } from '@heroicons/react/24/solid';
import GuestLayout from '../../layouts/GuestLayout';

const ListingDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [showImageModal, setShowImageModal] = useState(false);
  const [isFavorite, setIsFavorite] = useState(false);
  const [showContactForm, setShowContactForm] = useState(false);
  
  // Mock listing data
  const listing = {
    id: '1',
    title: '2023 Toyota Camry Hybrid LE',
    price: 'KD 8,500',
    location: 'Kuwait City, Kuwait',
    postedTime: '2 hours ago',
    viewCount: 245,
    favoriteCount: 18,
    description: 'Excellent condition Toyota Camry Hybrid with low mileage. This vehicle has been well-maintained and comes with full service history. Perfect for daily commuting with excellent fuel economy. All original parts, no accidents, single owner.',
    images: [
      '/placeholder-car-1.jpg',
      '/placeholder-car-2.jpg',
      '/placeholder-car-3.jpg',
      '/placeholder-car-4.jpg',
      '/placeholder-car-5.jpg'
    ],
    specifications: {
      brand: 'Toyota',
      model: 'Camry',
      year: 2023,
      mileage: '15,000 km',
      fuelType: 'Hybrid',
      transmission: 'Automatic',
      engineSize: '2.5L',
      color: 'Pearl White',
      doors: 4,
      seats: 5,
      condition: 'Excellent',
      bodyType: 'Sedan'
    },
    features: [
      'Air Conditioning',
      'Power Steering',
      'Power Windows',
      'ABS Brakes',
      'Airbags',
      'Cruise Control',
      'Bluetooth',
      'Backup Camera',
      'Lane Departure Warning',
      'Collision Avoidance',
      'Keyless Entry',
      'Push Start'
    ],
    seller: {
      name: 'Ahmed Al-Rashid',
      profileImage: '/placeholder-profile.jpg',
      joinedDate: 'Member since 2020',
      totalListings: 12,
      rating: 4.8,
      isVerified: true,
      showroomName: 'Al-Rashid Motors',
      phone: '+965 1234 5678',
      whatsapp: '+965 1234 5678'
    },
    category: 'Cars for Sale',
    isFeatured: true
  };
  
  // Mock related listings
  const relatedListings = [
    {
      id: '2',
      title: '2022 Toyota Corolla',
      price: 'KD 6,500',
      location: 'Hawalli',
      image: '/placeholder-car.jpg'
    },
    {
      id: '3',
      title: '2023 Toyota RAV4',
      price: 'KD 12,000',
      location: 'Farwaniya',
      image: '/placeholder-car.jpg'
    },
    {
      id: '4',
      title: '2021 Toyota Prius',
      price: 'KD 7,800',
      location: 'Ahmadi',
      image: '/placeholder-car.jpg'
    }
  ];
  
  const nextImage = () => {
    setCurrentImageIndex((prev) => 
      prev === listing.images.length - 1 ? 0 : prev + 1
    );
  };
  
  const prevImage = () => {
    setCurrentImageIndex((prev) => 
      prev === 0 ? listing.images.length - 1 : prev - 1
    );
  };
  
  const handleWhatsApp = () => {
    const message = `Hi, I'm interested in your ${listing.title} listed for ${listing.price}`;
    const whatsappUrl = `https://wa.me/${listing.seller.whatsapp.replace(/[^0-9]/g, '')}?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank');
  };
  
  const handleCall = () => {
    window.location.href = `tel:${listing.seller.phone}`;
  };
  
  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: listing.title,
        text: `Check out this ${listing.title} for ${listing.price}`,
        url: window.location.href
      });
    } else {
      navigator.clipboard.writeText(window.location.href);
      alert('Link copied to clipboard!');
    }
  };
  
  return (
    <GuestLayout title={`${listing.title} - Motorz`} description={listing.description}>
      <div className="min-h-screen bg-gray-50">
        {/* Breadcrumb */}
        <div className="bg-white border-b">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
            <nav className="flex items-center space-x-2 text-sm text-gray-500">
              <button onClick={() => router.push('/')} className="hover:text-blue-600">
                Home
              </button>
              <span>/</span>
              <button onClick={() => router.push('/listings')} className="hover:text-blue-600">
                Listings
              </button>
              <span>/</span>
              <span className="text-gray-900">{listing.title}</span>
            </nav>
          </div>
        </div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Main Content */}
            <div className="lg:col-span-2 space-y-8">
              {/* Image Gallery */}
              <div className="bg-white rounded-xl shadow-lg overflow-hidden">
                <div className="relative">
                  {/* Main Image */}
                  <div className="relative h-96 bg-gradient-to-br from-blue-400 to-blue-600 flex items-center justify-center">
                    <span className="text-white text-6xl">🚗</span>
                    
                    {/* Navigation Arrows */}
                    <button
                      onClick={prevImage}
                      className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-black bg-opacity-50 text-white p-2 rounded-full hover:bg-opacity-75 transition-opacity"
                    >
                      <ChevronLeftIcon className="h-6 w-6" />
                    </button>
                    <button
                      onClick={nextImage}
                      className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-black bg-opacity-50 text-white p-2 rounded-full hover:bg-opacity-75 transition-opacity"
                    >
                      <ChevronRightIcon className="h-6 w-6" />
                    </button>
                    
                    {/* Zoom Button */}
                    <button
                      onClick={() => setShowImageModal(true)}
                      className="absolute top-4 right-4 bg-black bg-opacity-50 text-white p-2 rounded-full hover:bg-opacity-75 transition-opacity"
                    >
                      <MagnifyingGlassPlusIcon className="h-5 w-5" />
                    </button>
                    
                    {/* Image Counter */}
                    <div className="absolute bottom-4 right-4 bg-black bg-opacity-50 text-white px-3 py-1 rounded-full text-sm">
                      {currentImageIndex + 1} / {listing.images.length}
                    </div>
                  </div>
                  
                  {/* Thumbnail Strip */}
                  <div className="p-4">
                    <div className="flex space-x-2 overflow-x-auto">
                      {listing.images.map((_, index) => (
                        <button
                          key={index}
                          onClick={() => setCurrentImageIndex(index)}
                          className={`flex-shrink-0 w-20 h-16 rounded-lg overflow-hidden border-2 ${
                            index === currentImageIndex ? 'border-blue-600' : 'border-gray-200'
                          }`}
                        >
                          <div className="w-full h-full bg-gradient-to-br from-blue-300 to-blue-500 flex items-center justify-center">
                            <span className="text-white text-lg">🚗</span>
                          </div>
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
              
              {/* Listing Details */}
              <div className="bg-white rounded-xl shadow-lg p-6">
                <div className="flex items-start justify-between mb-6">
                  <div>
                    <h1 className="text-3xl font-bold text-gray-900 mb-2">{listing.title}</h1>
                    <div className="text-4xl font-bold text-blue-600 mb-4">{listing.price}</div>
                    
                    <div className="flex items-center space-x-4 text-gray-600">
                      <div className="flex items-center space-x-1">
                        <MapPinIcon className="h-4 w-4" />
                        <span>{listing.location}</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <ClockIcon className="h-4 w-4" />
                        <span>{listing.postedTime}</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <EyeIcon className="h-4 w-4" />
                        <span>{listing.viewCount} views</span>
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex items-center space-x-2">
                    <button
                      onClick={() => setIsFavorite(!isFavorite)}
                      className="p-3 rounded-full bg-gray-100 hover:bg-gray-200 transition-colors"
                    >
                      {isFavorite ? (
                        <HeartSolidIcon className="h-6 w-6 text-red-500" />
                      ) : (
                        <HeartIcon className="h-6 w-6 text-gray-600" />
                      )}
                    </button>
                    <button
                      onClick={handleShare}
                      className="p-3 rounded-full bg-gray-100 hover:bg-gray-200 transition-colors"
                    >
                      <ShareIcon className="h-6 w-6 text-gray-600" />
                    </button>
                  </div>
                </div>
                
                {/* Description */}
                <div className="mb-8">
                  <h2 className="text-xl font-semibold text-gray-900 mb-4">Description</h2>
                  <p className="text-gray-700 leading-relaxed">{listing.description}</p>
                </div>
                
                {/* Specifications */}
                <div className="mb-8">
                  <h2 className="text-xl font-semibold text-gray-900 mb-4">Specifications</h2>
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                    {Object.entries(listing.specifications).map(([key, value]) => (
                      <div key={key} className="bg-gray-50 p-3 rounded-lg">
                        <div className="text-sm text-gray-500 capitalize">
                          {key.replace(/([A-Z])/g, ' $1').trim()}
                        </div>
                        <div className="font-medium text-gray-900">{value}</div>
                      </div>
                    ))}
                  </div>
                </div>
                
                {/* Features */}
                <div>
                  <h2 className="text-xl font-semibold text-gray-900 mb-4">Features</h2>
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
                    {listing.features.map((feature, index) => (
                      <div key={index} className="flex items-center space-x-2">
                        <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                        <span className="text-gray-700">{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
            
            {/* Sidebar */}
            <div className="space-y-6">
              {/* Contact Card */}
              <div className="bg-white rounded-xl shadow-lg p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Contact Seller</h3>
                
                {/* Seller Info */}
                <div className="flex items-center space-x-3 mb-6">
                  <div className="w-12 h-12 bg-gradient-to-br from-blue-400 to-blue-600 rounded-full flex items-center justify-center">
                    <span className="text-white font-semibold">
                      {listing.seller.name.charAt(0)}
                    </span>
                  </div>
                  <div>
                    <div className="font-medium text-gray-900">{listing.seller.name}</div>
                    <div className="text-sm text-gray-500">{listing.seller.joinedDate}</div>
                    {listing.seller.isVerified && (
                      <div className="text-xs text-green-600 font-medium">✓ Verified Seller</div>
                    )}
                  </div>
                </div>
                
                {/* Contact Buttons */}
                <div className="space-y-3">
                  <button
                    onClick={handleWhatsApp}
                    className="w-full bg-green-500 text-white py-3 px-4 rounded-lg hover:bg-green-600 transition-colors flex items-center justify-center space-x-2 font-medium"
                  >
                    <ChatBubbleLeftRightIcon className="h-5 w-5" />
                    <span>WhatsApp</span>
                  </button>
                  
                  <button
                    onClick={handleCall}
                    className="w-full bg-blue-600 text-white py-3 px-4 rounded-lg hover:bg-blue-700 transition-colors flex items-center justify-center space-x-2 font-medium"
                  >
                    <PhoneIcon className="h-5 w-5" />
                    <span>Call Now</span>
                  </button>
                  
                  <button
                    onClick={() => setShowContactForm(true)}
                    className="w-full bg-gray-100 text-gray-700 py-3 px-4 rounded-lg hover:bg-gray-200 transition-colors font-medium"
                  >
                    Send Message
                  </button>
                </div>
                
                {/* Seller Stats */}
                <div className="mt-6 pt-6 border-t border-gray-200">
                  <div className="grid grid-cols-2 gap-4 text-center">
                    <div>
                      <div className="text-2xl font-bold text-gray-900">{listing.seller.totalListings}</div>
                      <div className="text-sm text-gray-500">Total Listings</div>
                    </div>
                    <div>
                      <div className="text-2xl font-bold text-gray-900">{listing.seller.rating}</div>
                      <div className="text-sm text-gray-500">Rating</div>
                    </div>
                  </div>
                </div>
              </div>
              
              {/* Safety Tips */}
              <div className="bg-yellow-50 border border-yellow-200 rounded-xl p-6">
                <h3 className="text-lg font-semibold text-yellow-800 mb-3">Safety Tips</h3>
                <ul className="space-y-2 text-sm text-yellow-700">
                  <li>• Meet in a public place</li>
                  <li>• Inspect the vehicle thoroughly</li>
                  <li>• Verify all documents</li>
                  <li>• Don't pay in advance</li>
                  <li>• Trust your instincts</li>
                </ul>
              </div>
            </div>
          </div>
          
          {/* Related Listings */}
          <div className="mt-12">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Related Listings</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {relatedListings.map((relatedListing) => (
                <div key={relatedListing.id} className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow">
                  <div className="h-48 bg-gradient-to-br from-blue-400 to-blue-600 flex items-center justify-center">
                    <span className="text-white text-4xl">🚗</span>
                  </div>
                  <div className="p-4">
                    <h3 className="font-semibold text-lg text-gray-900 mb-2">{relatedListing.title}</h3>
                    <div className="text-xl font-bold text-blue-600 mb-2">{relatedListing.price}</div>
                    <div className="text-gray-600 text-sm">{relatedListing.location}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
        
        {/* Image Modal */}
        {showImageModal && (
          <div className="fixed inset-0 bg-black bg-opacity-90 z-50 flex items-center justify-center p-4">
            <div className="relative max-w-4xl max-h-full">
              <button
                onClick={() => setShowImageModal(false)}
                className="absolute top-4 right-4 text-white p-2 rounded-full bg-black bg-opacity-50 hover:bg-opacity-75 transition-opacity z-10"
              >
                <XMarkIcon className="h-6 w-6" />
              </button>
              
              <div className="bg-gradient-to-br from-blue-400 to-blue-600 rounded-lg flex items-center justify-center" style={{ width: '800px', height: '600px' }}>
                <span className="text-white text-8xl">🚗</span>
              </div>
              
              <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 text-white text-center">
                <div className="text-lg font-medium">{listing.title}</div>
                <div className="text-sm opacity-75">{currentImageIndex + 1} of {listing.images.length}</div>
              </div>
            </div>
          </div>
        )}
      </div>
    </GuestLayout>
  );
};

export default ListingDetail;
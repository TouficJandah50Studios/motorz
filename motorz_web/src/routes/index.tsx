import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, useNavigate, useLocation } from 'react-router-dom';

// Pages
import Home from '../pages/index';
import AllListings from '../pages/listings/index';
import ListingDetail from '../pages/listings/[id]';
import Login from '../pages/auth/login';
import Register from '../pages/auth/register';
import Showroom from '../pages/profile/showroom';
import MyListings from '../pages/profile/my-listings';
import EditProfile from '../pages/profile/edit-profile';
import AdminDashboard from '../pages/admin/dashboard';
import AdminUsers from '../pages/admin/users';
import AdminModeration from '../pages/admin/moderation';

// Route Protection Component
interface ProtectedRouteProps {
  children: React.ReactNode;
  requireAuth?: boolean;
  requireAdmin?: boolean;
}

const ProtectedRoute: React.FC<ProtectedRouteProps> = ({ 
  children, 
  requireAuth = false, 
  requireAdmin = false 
}) => {
  // Mock authentication state - replace with real auth logic
  const isAuthenticated = localStorage.getItem('isAuthenticated') === 'true';
  const isAdmin = localStorage.getItem('userRole') === 'admin';

  if (requireAuth && !isAuthenticated) {
    return <Navigate to="/auth/login" replace />;
  }

  if (requireAdmin && (!isAuthenticated || !isAdmin)) {
    return <Navigate to="/" replace />;
  }

  return <>{children}</>;
};

// Main App Router
const AppRouter: React.FC = () => {
  return (
    <Router>
      <Routes>
        {/* Public Routes */}
        <Route path="/" element={<Home />} />
        <Route path="/listings" element={<AllListings />} />
        <Route path="/listings/:id" element={<ListingDetail />} />
        
        {/* Auth Routes */}
        <Route path="/auth/login" element={<Login />} />
        <Route path="/auth/register" element={<Register />} />
        
        {/* Profile Routes - Require Authentication */}
        <Route 
          path="/profile/showroom/:userId" 
          element={<Showroom />} 
        />
        <Route 
          path="/profile/my-listings" 
          element={
            <ProtectedRoute requireAuth={true}>
              <MyListings />
            </ProtectedRoute>
          } 
        />
        <Route 
          path="/profile/edit" 
          element={
            <ProtectedRoute requireAuth={true}>
              <EditProfile />
            </ProtectedRoute>
          } 
        />
        
        {/* Admin Routes - Require Admin Access */}
        <Route 
          path="/admin/dashboard" 
          element={
            <ProtectedRoute requireAuth={true} requireAdmin={true}>
              <AdminDashboard />
            </ProtectedRoute>
          } 
        />
        <Route 
          path="/admin/users" 
          element={
            <ProtectedRoute requireAuth={true} requireAdmin={true}>
              <AdminUsers />
            </ProtectedRoute>
          } 
        />
        <Route 
          path="/admin/moderation" 
          element={
            <ProtectedRoute requireAuth={true} requireAdmin={true}>
              <AdminModeration />
            </ProtectedRoute>
          } 
        />
        
        {/* Redirect admin to dashboard */}
        <Route 
          path="/admin" 
          element={<Navigate to="/admin/dashboard" replace />} 
        />
        
        {/* 404 Not Found */}
        <Route 
          path="*" 
          element={
            <div className="min-h-screen flex items-center justify-center bg-gray-50">
              <div className="max-w-md w-full text-center">
                <div className="mb-8">
                  <h1 className="text-9xl font-bold text-gray-300">404</h1>
                  <h2 className="text-2xl font-semibold text-gray-900 mb-4">Page Not Found</h2>
                  <p className="text-gray-600 mb-8">
                    The page you're looking for doesn't exist or has been moved.
                  </p>
                  <div className="space-y-4">
                    <a
                      href="/"
                      className="inline-flex items-center px-6 py-3 border border-transparent text-base font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
                    >
                      Go Home
                    </a>
                    <div>
                      <a
                        href="/listings"
                        className="inline-flex items-center px-6 py-3 border border-gray-300 text-base font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
                      >
                        Browse Listings
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          } 
        />
      </Routes>
    </Router>
  );
};

export default AppRouter;

// Navigation Helper Functions
export const navigationPaths = {
  home: '/',
  listings: '/listings',
  listingDetail: (id: string | number) => `/listings/${id}`,
  login: '/auth/login',
  register: '/auth/register',
  showroom: (userId: string | number) => `/profile/showroom/${userId}`,
  myListings: '/profile/my-listings',
  editProfile: '/profile/edit',
  adminDashboard: '/admin/dashboard',
  adminUsers: '/admin/users',
  adminModeration: '/admin/moderation',
};

// Navigation Helper Hook
export const useNavigation = () => {
  const navigate = useNavigate();
  const location = useLocation();
  
  const navigateTo = (path: string) => {
    navigate(path);
  };
  
  const goBack = () => {
    navigate(-1);
  };
  
  const getCurrentPath = () => {
    return location.pathname;
  };

  const goHome = () => navigateTo(navigationPaths.home);
  const goToListings = () => navigateTo(navigationPaths.listings);
  const goToListing = (id: string | number) => navigateTo(navigationPaths.listingDetail(id));
  const goToLogin = () => navigateTo(navigationPaths.login);
  const goToRegister = () => navigateTo(navigationPaths.register);
  const goToShowroom = (userId: string | number) => navigateTo(navigationPaths.showroom(userId));
  const goToMyListings = () => navigateTo(navigationPaths.myListings);
  const goToEditProfile = () => navigateTo(navigationPaths.editProfile);
  const goToAdminDashboard = () => navigateTo(navigationPaths.adminDashboard);
  const goToAdminUsers = () => navigateTo(navigationPaths.adminUsers);
  const goToAdminModeration = () => navigateTo(navigationPaths.adminModeration);

  return {
    navigateTo,
    goBack,
    getCurrentPath,
    goHome,
    goToListings,
    goToListing,
    goToLogin,
    goToRegister,
    goToShowroom,
    goToMyListings,
    goToEditProfile,
    goToAdminDashboard,
    goToAdminUsers,
    goToAdminModeration,
    paths: navigationPaths,
    location
  };
};

// Authentication Helper Functions
export const authHelpers = {
  login: (userData: { email: string; role: string; token: string }) => {
    localStorage.setItem('isAuthenticated', 'true');
    localStorage.setItem('userRole', userData.role);
    localStorage.setItem('userEmail', userData.email);
    localStorage.setItem('authToken', userData.token);
  },
  
  logout: () => {
    localStorage.removeItem('isAuthenticated');
    localStorage.removeItem('userRole');
    localStorage.removeItem('userEmail');
    localStorage.removeItem('authToken');
    window.location.href = navigationPaths.home;
  },
  
  isAuthenticated: () => {
    return localStorage.getItem('isAuthenticated') === 'true';
  },
  
  isAdmin: () => {
    return localStorage.getItem('userRole') === 'admin';
  },
  
  getCurrentUser: () => {
    if (!authHelpers.isAuthenticated()) return null;
    
    return {
      email: localStorage.getItem('userEmail'),
      role: localStorage.getItem('userRole'),
      token: localStorage.getItem('authToken'),
    };
  },
};

// Route Configuration for Navigation Menus
export const guestRoutes = [
  { path: navigationPaths.home, label: 'Home', icon: 'home' },
  { path: navigationPaths.listings, label: 'Browse', icon: 'search' },
];

export const authRoutes = [
  { path: navigationPaths.myListings, label: 'My Listings', icon: 'list' },
  { path: navigationPaths.editProfile, label: 'Profile', icon: 'user' },
];

export const adminRoutes = [
  { path: navigationPaths.adminDashboard, label: 'Dashboard', icon: 'chart' },
  { path: navigationPaths.adminUsers, label: 'Users', icon: 'users' },
  { path: navigationPaths.adminModeration, label: 'Moderation', icon: 'shield' },
];

// Breadcrumb Helper
export const getBreadcrumbs = (pathname: string) => {
  const segments = pathname.split('/').filter(Boolean);
  const breadcrumbs = [{ label: 'Home', path: '/' }];
  
  let currentPath = '';
  
  segments.forEach((segment, index) => {
    currentPath += `/${segment}`;
    
    // Convert segment to readable label
    let label = segment.charAt(0).toUpperCase() + segment.slice(1);
    
    // Handle special cases
    if (segment === 'auth') label = 'Authentication';
    if (segment === 'admin') label = 'Admin';
    if (segment === 'my-listings') label = 'My Listings';
    if (segment === 'edit-profile') label = 'Edit Profile';
    
    // Don't add breadcrumb for dynamic segments (like IDs)
    if (!/^\d+$/.test(segment)) {
      breadcrumbs.push({ label, path: currentPath });
    }
  });
  
  return breadcrumbs;
};
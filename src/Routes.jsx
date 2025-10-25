import React from "react";
import { BrowserRouter, Routes as RouterRoutes, Route } from "react-router-dom";
import ScrollToTop from "components/ScrollToTop";
import ErrorBoundary from "components/ErrorBoundary";
import NotFound from "pages/NotFound";
import AdminDashboard from './pages/admin-dashboard';
import BookingInterface from './pages/booking-interface';
import MovieDetails from './pages/movie-details';
import UserDashboard from './pages/user-dashboard';
import TheaterLocations from './pages/theater-locations';
import Homepage from './pages/homepage';
import AuthPage from './pages/auth';
import ViewAllMovies from './pages/view-all-movies';
import TrailerTest from './components/TrailerTest';
import ImageTest from './components/ImageTest';
import ImageDebugger from './components/ImageDebugger';

const Routes = () => {
  return (
    <BrowserRouter>
      <ErrorBoundary>
      <ScrollToTop />
      <RouterRoutes>
        {/* Define your route here */}
        <Route path="/" element={<Homepage />} />
        <Route path="/auth" element={<AuthPage />} />
        <Route path="/admin-dashboard" element={<AdminDashboard />} />
        <Route path="/booking-interface" element={<BookingInterface />} />
        <Route path="/movie-details" element={<MovieDetails />} />
        <Route path="/user-dashboard" element={<UserDashboard />} />
        <Route path="/theater-locations" element={<TheaterLocations />} />
        <Route path="/homepage" element={<Homepage />} />
        <Route path="/view-all-movies" element={<ViewAllMovies />} />
        <Route path="/trailer-test" element={<TrailerTest />} />
        <Route path="/image-test" element={<ImageTest />} />
        <Route path="/image-debug" element={<ImageDebugger />} />
        <Route path="*" element={<NotFound />} />
      </RouterRoutes>
      </ErrorBoundary>
    </BrowserRouter>
  );
};

export default Routes;

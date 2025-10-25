import React, { useState } from 'react';
import Icon from './AppIcon';
import Button from './ui/Button';

const TrailerModal = ({ isOpen, onClose, trailerUrl, movieTitle }) => {
  const [hasError, setHasError] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  if (!isOpen || !trailerUrl) return null;

  const handleIframeError = () => {
    setHasError(true);
    setIsLoading(false);
  };

  const handleIframeLoad = () => {
    setIsLoading(false);
  };

  const openInNewTab = () => {
    window.open(trailerUrl.replace('/embed/', '/watch?v='), '_blank');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm">
      <div className="relative w-full max-w-4xl mx-4">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute -top-12 right-0 z-10 w-10 h-10 bg-white/20 hover:bg-white/30 rounded-full flex items-center justify-center transition-colors"
        >
          <Icon name="X" size={20} className="text-white" />
        </button>

        {/* Video Container */}
        <div className="relative w-full aspect-video bg-black rounded-lg overflow-hidden">
          {isLoading && (
            <div className="absolute inset-0 flex items-center justify-center bg-gray-900">
              <div className="text-center">
                <div className="w-12 h-12 border-4 border-white border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
                <p className="text-white">Loading trailer...</p>
              </div>
            </div>
          )}
          
          {hasError ? (
            <div className="absolute inset-0 flex items-center justify-center bg-gray-900">
              <div className="text-center p-8">
                <Icon name="AlertCircle" size={48} className="text-red-400 mx-auto mb-4" />
                <h3 className="text-white text-xl font-semibold mb-2">Trailer Unavailable</h3>
                <p className="text-gray-300 mb-6">
                  This trailer is not available in your region or has been removed.
                </p>
                <div className="space-y-3">
                  <Button
                    onClick={openInNewTab}
                    className="bg-red-600 hover:bg-red-700 text-white w-full"
                  >
                    <Icon name="ExternalLink" size={16} className="mr-2" />
                    Open on YouTube
                  </Button>
                  <Button
                    variant="outline"
                    onClick={onClose}
                    className="border-white text-white hover:bg-white hover:text-black w-full"
                  >
                    Close
                  </Button>
                </div>
              </div>
            </div>
          ) : (
            <iframe
              src={trailerUrl}
              title={`${movieTitle} Trailer`}
              className="w-full h-full"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              onError={handleIframeError}
              onLoad={handleIframeLoad}
            />
          )}
        </div>

        {/* Movie Title */}
        <div className="mt-4 text-center">
          <h3 className="text-white text-xl font-semibold">{movieTitle}</h3>
          <p className="text-gray-300 text-sm">Official Trailer</p>
        </div>

        {/* Action Buttons */}
        <div className="flex justify-center space-x-4 mt-6">
          <Button
            variant="outline"
            onClick={onClose}
            className="border-white text-white hover:bg-white hover:text-black"
          >
            Close Trailer
          </Button>
          <Button
            onClick={openInNewTab}
            className="bg-red-600 hover:bg-red-700 text-white"
          >
            <Icon name="ExternalLink" size={16} className="mr-2" />
            Open on YouTube
          </Button>
        </div>
      </div>
    </div>
  );
};

export default TrailerModal;

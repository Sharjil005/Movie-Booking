import React from 'react';
import { useNavigate } from 'react-router-dom';
import Button from '../../../components/ui/Button';
import Icon from '../../../components/AppIcon';

const Footer = () => {
  const navigate = useNavigate();
  const currentYear = new Date()?.getFullYear();

  const footerSections = [
    {
      title: "Movies & Booking",
      links: [
        { label: "Now Playing", path: "/movie-details" },
        { label: "Coming Soon", path: "/movie-details" },
        { label: "Book Tickets", path: "/booking-interface" },
        { label: "Gift Cards", path: "/movie-details" }
      ]
    },
    {
      title: "Theaters",
      links: [
        { label: "Find Theaters", path: "/theater-locations" },
        { label: "IMAX Locations", path: "/theater-locations" },
        { label: "Premium Theaters", path: "/theater-locations" },
        { label: "Accessibility", path: "/theater-locations" }
      ]
    },
    {
      title: "Account",
      links: [
        { label: "My Bookings", path: "/user-dashboard" },
        { label: "Profile Settings", path: "/user-dashboard" },
        { label: "Loyalty Program", path: "/user-dashboard" },
        { label: "Payment Methods", path: "/user-dashboard" }
      ]
    },
    {
      title: "Support",
      links: [
        { label: "Help Center", path: "/homepage" },
        { label: "Contact Us", path: "/homepage" },
        { label: "Refund Policy", path: "/homepage" },
        { label: "Terms of Service", path: "/homepage" }
      ]
    }
  ];

  const socialLinks = [
    { name: "Facebook", icon: "Facebook", url: "https://facebook.com" },
    { name: "Twitter", icon: "Twitter", url: "https://twitter.com" },
    { name: "Instagram", icon: "Instagram", url: "https://instagram.com" },
    { name: "Youtube", icon: "Youtube", url: "https://youtube.com" }
  ];

  const handleLinkClick = (path) => {
    navigate(path);
  };

  const handleSocialClick = (url) => {
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  return (
    <footer className="bg-gradient-cinema text-white">
      <div className="max-w-7xl mx-auto px-6">
        {/* Main Footer Content */}
        <div className="py-12">
          <div className="grid grid-cols-1 lg:grid-cols-6 gap-8">
            {/* Brand Section */}
            <div className="lg:col-span-2">
              <div className="flex items-center space-x-3 mb-6">
                <div className="w-12 h-12 bg-accent rounded-lg flex items-center justify-center">
                  <Icon name="Film" size={24} color="var(--color-accent-foreground)" />
                </div>
                <div>
                  <h3 className="font-display font-bold text-2xl">CineBook</h3>
                  <span className="font-display text-accent text-sm">Pro</span>
                </div>
              </div>
              
              <p className="text-gray-300 mb-6 leading-relaxed">
                Your premium destination for seamless movie ticket booking. 
                Experience cinema like never before with cutting-edge technology 
                and unmatched convenience.
              </p>

              {/* Newsletter Signup */}
              <div className="space-y-3">
                <h4 className="font-semibold text-white">Stay Updated</h4>
                <div className="flex space-x-2">
                  <input
                    type="email"
                    placeholder="Enter your email"
                    className="flex-1 px-4 py-2 bg-white/10 border border-white/20 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent"
                  />
                  <Button
                    variant="default"
                    size="sm"
                    iconName="Send"
                    className="bg-accent text-accent-foreground hover:bg-accent/90"
                  />
                </div>
                <p className="text-xs text-gray-400">
                  Get updates on new movies, exclusive offers, and more.
                </p>
              </div>
            </div>

            {/* Footer Links */}
            {footerSections?.map((section, index) => (
              <div key={index}>
                <h4 className="font-semibold text-white mb-4">{section?.title}</h4>
                <ul className="space-y-3">
                  {section?.links?.map((link, linkIndex) => (
                    <li key={linkIndex}>
                      <button
                        onClick={() => handleLinkClick(link?.path)}
                        className="text-gray-300 hover:text-accent transition-cinema text-sm"
                      >
                        {link?.label}
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom Footer */}
        <div className="border-t border-white/10 py-6">
          <div className="flex flex-col lg:flex-row items-center justify-between space-y-4 lg:space-y-0">
            {/* Copyright */}
            <div className="text-sm text-gray-400">
              © {currentYear} CineBook Pro. All rights reserved.
            </div>

            {/* Social Links */}
            <div className="flex items-center space-x-4">
              <span className="text-sm text-gray-400 mr-2">Follow us:</span>
              {socialLinks?.map((social) => (
                <button
                  key={social?.name}
                  onClick={() => handleSocialClick(social?.url)}
                  className="w-8 h-8 bg-white/10 hover:bg-accent hover:text-accent-foreground rounded-full flex items-center justify-center transition-cinema"
                  aria-label={`Follow us on ${social?.name}`}
                >
                  <Icon name={social?.icon} size={16} />
                </button>
              ))}
            </div>

            {/* Legal Links */}
            <div className="flex items-center space-x-6 text-sm">
              <button
                onClick={() => handleLinkClick('/homepage')}
                className="text-gray-400 hover:text-accent transition-cinema"
              >
                Privacy Policy
              </button>
              <button
                onClick={() => handleLinkClick('/homepage')}
                className="text-gray-400 hover:text-accent transition-cinema"
              >
                Terms of Service
              </button>
              <button
                onClick={() => handleLinkClick('/homepage')}
                className="text-gray-400 hover:text-accent transition-cinema"
              >
                Cookie Policy
              </button>
            </div>
          </div>
        </div>

        {/* App Download Section */}
        <div className="border-t border-white/10 py-6">
          <div className="text-center">
            <h4 className="font-semibold text-white mb-4">Download Our App</h4>
            <div className="flex flex-col sm:flex-row items-center justify-center space-y-3 sm:space-y-0 sm:space-x-4">
              <button className="flex items-center space-x-3 bg-white/10 hover:bg-white/20 px-6 py-3 rounded-lg transition-cinema">
                <Icon name="Smartphone" size={24} />
                <div className="text-left">
                  <div className="text-xs text-gray-400">Download on the</div>
                  <div className="font-semibold">App Store</div>
                </div>
              </button>
              <button className="flex items-center space-x-3 bg-white/10 hover:bg-white/20 px-6 py-3 rounded-lg transition-cinema">
                <Icon name="Play" size={24} />
                <div className="text-left">
                  <div className="text-xs text-gray-400">Get it on</div>
                  <div className="font-semibold">Google Play</div>
                </div>
              </button>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
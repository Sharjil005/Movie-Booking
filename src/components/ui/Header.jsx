import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import Button from './Button';
import Icon from '../AppIcon';
import SearchModal from '../search/SearchModal';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [user, setUser] = useState(null);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };

    // Check for logged in user
    const userData = localStorage.getItem('user');
    if (userData) {
      setUser(JSON.parse(userData));
    }

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('user');
    setUser(null);
    navigate('/');
  };

  const navigationItems = [
    { path: '/homepage', label: 'Home', icon: 'Home' },
    { path: '/view-all-movies', label: 'Movies', icon: 'Film' },
    { path: '/theater-locations', label: 'Theaters', icon: 'MapPin' },
    { path: '/booking-interface', label: 'Book Now', icon: 'Ticket' },
    { path: '/user-dashboard', label: 'My Bookings', icon: 'User' },
  ];

  const moreMenuItems = [
    { path: '/admin-dashboard', label: 'Admin', icon: 'Settings' },
  ];

  const handleNavigation = (path) => {
    navigate(path);
    setIsMenuOpen(false);
  };

  const isActivePath = (path) => {
    return location?.pathname === path;
  };

  return (
    <header 
      className={`fixed top-0 left-0 right-0 z-50 transition-cinema ${
        isScrolled 
          ? 'bg-background/95 backdrop-blur-cinema cinema-shadow' 
          : 'bg-transparent'
      }`}
    >
      <div className="w-full">
        <div className="flex items-center justify-between h-16 px-6">
          {/* Logo */}
          <div 
            className="flex items-center cursor-pointer group"
            onClick={() => handleNavigation('/homepage')}
          >
            <div className="flex items-center space-x-3">
              <div className="relative">
                <div className="w-10 h-10 bg-gradient-cinema rounded-lg flex items-center justify-center group-hover:cinema-glow transition-cinema">
                  <Icon 
                    name="Film" 
                    size={24} 
                    color="var(--color-cinema-gold)" 
                    className="group-hover:scale-110 transition-transform duration-200"
                  />
                </div>
              </div>
              <div className="flex flex-col">
                <span className="font-display font-bold text-xl text-foreground group-hover:text-accent transition-cinema">
                  CineBook
                </span>
                <span className="font-display font-normal text-xs text-accent -mt-1">
                  Pro
                </span>
              </div>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-8">
            {navigationItems?.map((item) => (
              <button
                key={item?.path}
                onClick={() => handleNavigation(item?.path)}
                className={`flex items-center space-x-2 px-3 py-2 rounded-lg transition-cinema font-medium ${
                  isActivePath(item?.path)
                    ? 'text-accent bg-accent/10' :'text-muted-foreground hover:text-foreground hover:bg-muted/50'
                }`}
              >
                <Icon name={item?.icon} size={18} />
                <span>{item?.label}</span>
              </button>
            ))}
            
            {/* More Menu */}
            <div className="relative group">
              <button className="flex items-center space-x-2 px-3 py-2 rounded-lg transition-cinema font-medium text-muted-foreground hover:text-foreground hover:bg-muted/50">
                <Icon name="MoreHorizontal" size={18} />
                <span>More</span>
              </button>
              
              <div className="absolute top-full right-0 mt-2 w-48 bg-popover border border-border rounded-lg cinema-shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-cinema">
                {moreMenuItems?.map((item) => (
                  <button
                    key={item?.path}
                    onClick={() => handleNavigation(item?.path)}
                    className={`w-full flex items-center space-x-3 px-4 py-3 text-left transition-cinema first:rounded-t-lg last:rounded-b-lg ${
                      isActivePath(item?.path)
                        ? 'text-accent bg-accent/10' :'text-muted-foreground hover:text-foreground hover:bg-muted/50'
                    }`}
                  >
                    <Icon name={item?.icon} size={16} />
                    <span className="font-medium">{item?.label}</span>
                  </button>
                ))}
              </div>
            </div>
          </nav>

          {/* User Actions */}
          <div className="hidden lg:flex items-center space-x-4">
            <Button
              variant="ghost"
              size="sm"
              iconName="Search"
              iconPosition="left"
              onClick={() => setIsSearchOpen(true)}
              className="text-muted-foreground hover:text-foreground"
            >
              Search
            </Button>
            
            {user ? (
              <div className="flex items-center space-x-4">
                <div className="flex items-center space-x-2">
                  <div className="w-8 h-8 bg-accent rounded-full flex items-center justify-center">
                    <Icon name="User" size={16} color="white" />
                  </div>
                  <span className="text-sm font-medium text-foreground">{user.name}</span>
                </div>
                <Button
                  variant="outline"
                  size="sm"
                  iconName="LogOut"
                  iconPosition="left"
                  onClick={handleLogout}
                >
                  Logout
                </Button>
              </div>
            ) : (
              <>
                <Button
                  variant="outline"
                  size="sm"
                  iconName="LogIn"
                  iconPosition="left"
                  onClick={() => navigate('/auth')}
                >
                  Sign In
                </Button>
                
                <Button
                  variant="default"
                  size="sm"
                  className="bg-accent text-accent-foreground hover:bg-accent/90"
                  onClick={() => navigate('/auth')}
                >
                  Get Started
                </Button>
              </>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="lg:hidden p-2 rounded-lg text-muted-foreground hover:text-foreground hover:bg-muted/50 transition-cinema"
          >
            <Icon name={isMenuOpen ? "X" : "Menu"} size={24} />
          </button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="lg:hidden bg-background/95 backdrop-blur-cinema border-t border-border">
            <div className="px-6 py-4 space-y-2">
              {navigationItems?.map((item) => (
                <button
                  key={item?.path}
                  onClick={() => handleNavigation(item?.path)}
                  className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg transition-cinema font-medium text-left ${
                    isActivePath(item?.path)
                      ? 'text-accent bg-accent/10' :'text-muted-foreground hover:text-foreground hover:bg-muted/50'
                  }`}
                >
                  <Icon name={item?.icon} size={20} />
                  <span>{item?.label}</span>
                </button>
              ))}
              
              <div className="border-t border-border pt-2 mt-4">
                {moreMenuItems?.map((item) => (
                  <button
                    key={item?.path}
                    onClick={() => handleNavigation(item?.path)}
                    className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg transition-cinema font-medium text-left ${
                      isActivePath(item?.path)
                        ? 'text-accent bg-accent/10' :'text-muted-foreground hover:text-foreground hover:bg-muted/50'
                    }`}
                  >
                    <Icon name={item?.icon} size={20} />
                    <span>{item?.label}</span>
                  </button>
                ))}
              </div>
              
              <div className="border-t border-border pt-4 mt-4 space-y-2">
                <Button
                  variant="ghost"
                  fullWidth
                  iconName="Search"
                  iconPosition="left"
                  onClick={() => setIsSearchOpen(true)}
                  className="justify-start text-muted-foreground hover:text-foreground"
                >
                  Search Movies
                </Button>
                
                {user ? (
                  <>
                    <div className="flex items-center space-x-2 px-4 py-2">
                      <div className="w-8 h-8 bg-accent rounded-full flex items-center justify-center">
                        <Icon name="User" size={16} color="white" />
                      </div>
                      <span className="text-sm font-medium text-foreground">{user.name}</span>
                    </div>
                    <Button
                      variant="outline"
                      fullWidth
                      iconName="LogOut"
                      iconPosition="left"
                      className="justify-start"
                      onClick={handleLogout}
                    >
                      Logout
                    </Button>
                  </>
                ) : (
                  <>
                    <Button
                      variant="outline"
                      fullWidth
                      iconName="LogIn"
                      iconPosition="left"
                      className="justify-start"
                      onClick={() => navigate('/auth')}
                    >
                      Sign In
                    </Button>
                    
                    <Button
                      variant="default"
                      fullWidth
                      className="bg-accent text-accent-foreground hover:bg-accent/90"
                      onClick={() => navigate('/auth')}
                    >
                      Get Started
                    </Button>
                  </>
                )}
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Search Modal */}
      <SearchModal isOpen={isSearchOpen} onClose={() => setIsSearchOpen(false)} />
    </header>
  );
};

export default Header;
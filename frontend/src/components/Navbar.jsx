import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useTheme } from '../context/ThemeContext';

// Modal-optimized announcement component
const AnnouncementModalContent = () => {
  const [announcements, setAnnouncements] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedAnnouncement, setSelectedAnnouncement] = useState(null);

  useEffect(() => {
    fetchPublicAnnouncements();
  }, []);

  const fetchPublicAnnouncements = async () => {
    try {
      setLoading(true);
      setError(null);

      const response = await fetch('/api/announcements/public?limit=10');
      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Failed to fetch announcements');
      }

      if (data.success) {
        setAnnouncements(data.data.announcements);
      } else {
        throw new Error(data.message || 'Failed to fetch announcements');
      }

    } catch (error) {
      console.error('Fetch public announcements error:', error);
      setError(error.message || 'Error fetching announcements');
    } finally {
      setLoading(false);
    }
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-IN', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  const formatRelativeTime = (dateString) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffInMs = now - date;
    const diffInDays = Math.floor(diffInMs / (1000 * 60 * 60 * 24));

    if (diffInDays === 0) {
      return 'आज / Today';
    } else if (diffInDays === 1) {
      return 'कल / Yesterday';
    } else if (diffInDays < 7) {
      return `${diffInDays} दिन पहले / ${diffInDays} days ago`;
    } else {
      return formatDate(dateString);
    }
  };

  if (loading) {
    return (
      <div className="p-8">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600 dark:text-gray-400">घोषणाएं लोड हो रही हैं... / Loading announcements...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="p-8">
        <div className="text-center">
          <div className="text-red-500 mb-4">
            <svg className="w-12 h-12 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
          <p className="text-gray-600 dark:text-gray-400">घोषणाएं लोड करने में त्रुटि / Error loading announcements</p>
          <button 
            onClick={fetchPublicAnnouncements}
            className="mt-4 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
          >
            पुनः प्रयास करें / Retry
          </button>
        </div>
      </div>
    );
  }

  if (announcements.length === 0) {
    return (
      <div className="p-8">
        <div className="text-center">
          <div className="text-gray-400 mb-4">
            <svg className="w-16 h-16 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5.882V19.24a1.76 1.76 0 01-3.417.592l-2.147-6.15M18 13a3 3 0 100-6M5.436 13.683A4.001 4.001 0 017 6h1.832c4.1 0 7.625-1.234 9.168-3v14c-1.543-1.766-5.067-3-9.168-3H7a3.988 3.988 0 01-1.564-.317z" />
            </svg>
          </div>
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
            कोई घोषणा उपलब्ध नहीं / No Announcements Available
          </h3>
          <p className="text-gray-600 dark:text-gray-400">
            फिलहाल कोई नई घोषणा नहीं है / No new announcements at the moment
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="p-6">
      {/* Announcements Grid */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {announcements.map((announcement, index) => (
          <div
            key={announcement._id}
            className="bg-white dark:bg-gray-700 rounded-lg shadow-sm hover:shadow-md transition-all duration-300 overflow-hidden cursor-pointer border border-gray-200 dark:border-gray-600 hover:border-blue-300 dark:hover:border-blue-500"
            onClick={() => setSelectedAnnouncement(announcement)}
          >
            {/* Card Header */}
            <div className="p-4">
              <div className="flex items-start justify-between mb-3">
                <h3 className="text-base font-semibold text-gray-900 dark:text-white line-clamp-2 pr-2">
                  {announcement.title}
                </h3>
                {index === 0 && (
                  <span className="bg-red-100 dark:bg-red-900 text-red-800 dark:text-red-200 text-xs font-medium px-2 py-1 rounded-full flex-shrink-0">
                    नया
                  </span>
                )}
              </div>

              {/* Description Preview */}
              <p className="text-gray-600 dark:text-gray-300 text-sm mb-3 line-clamp-2">
                {announcement.description.length > 100 
                  ? announcement.description.substring(0, 100) + '...'
                  : announcement.description
                }
              </p>

              {/* Meta Information */}
              <div className="flex items-center justify-between text-xs text-gray-500 dark:text-gray-400">
                <div className="flex items-center space-x-2">
                  <span className="flex items-center">
                    <svg className="w-3 h-3 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                    </svg>
                    {formatRelativeTime(announcement.postedOn)}
                  </span>
                  <span>•</span>
                  <span>{announcement.year}</span>
                </div>
                <span className="bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 px-2 py-1 rounded text-xs">
                  {announcement.medium}
                </span>
              </div>
            </div>

            {/* Card Footer */}
            <div className="px-4 py-3 bg-gray-50 dark:bg-gray-800 border-t border-gray-200 dark:border-gray-600">
              <div className="flex items-center justify-between">
                <span className="text-sm text-blue-600 dark:text-blue-400 font-medium">
                  पूरा पढ़ें / Read More
                </span>
                <svg className="w-4 h-4 text-blue-600 dark:text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Announcement Details Modal */}
      {selectedAnnouncement && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-xl max-w-2xl w-full max-h-[80vh] overflow-y-auto">
            <div className="flex items-center justify-between p-6 border-b border-gray-200 dark:border-gray-700">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                {selectedAnnouncement.title}
              </h3>
              <button
                onClick={() => setSelectedAnnouncement(null)}
                className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            <div className="p-6">
              <div className="mb-4">
                <div className="flex items-center space-x-4 text-sm text-gray-500 dark:text-gray-400 mb-4">
                  <span>📅 {formatDate(selectedAnnouncement.postedOn)}</span>
                  <span>🎓 {selectedAnnouncement.year}</span>
                  <span>📖 {selectedAnnouncement.medium}</span>
                </div>
              </div>

              <div className="prose max-w-none">
                <p className="text-gray-700 dark:text-gray-300 whitespace-pre-line leading-relaxed">
                  {selectedAnnouncement.description}
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

const Navbar = ({ onApplyNowClick }) => {
  const { isDarkMode } = useTheme();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [showAnnouncements, setShowAnnouncements] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const scrollToSection = (sectionId) => {
    const section = document.getElementById(sectionId);
    if (section) {
      section.scrollIntoView({ behavior: 'smooth' });
    }
    setIsMenuOpen(false);
  };

  return (
    <div className="w-full relative z-10">
      {/* Main Navigation */}
      <nav className={`w-full bg-theme-surface shadow-md transition-all duration-300 ${
        isScrolled 
          ? 'shadow-lg backdrop-blur-md bg-opacity-95' 
          : ''
      }`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16 md:h-20">
            {/* Logo */}
            <div className="flex-shrink-0 flex items-center">
              <div className="flex items-center space-x-3">
                <div className="w-12 h-12 bg-gradient-to-br from-theme-secondary to-theme-accent rounded-xl flex items-center justify-center shadow-lg overflow-hidden">
                  <img 
                    src="https://allpngfree.com/apf-prod-storage-api/storage/thumbnails/saraswati-png-image-download-thumbnail-1643211966.jpg" 
                    alt="Saraswati School Logo" 
                    className="w-10 h-10 object-contain"
                  />
                </div>
                <div className="hidden sm:block">
                  <h2 className="font-bold text-xl text-theme-text">
                    Saraswati Shiksha
                  </h2>
                  <p className="text-xs text-theme-muted">
                    Niketan Sr. Sec School, Bandikui
                  </p>
                </div>
              </div>
            </div>

            {/* Desktop Navigation */}
            <div className="hidden lg:block">
              <div className="ml-10 flex items-baseline space-x-8">
                {[
                  { name: 'Home', id: 'home' },
                  { name: 'About', id: 'about' },
                  { name: 'Toppers', id: 'toppers' },
                  { name: 'Announcements', action: 'announcements' },
                  { name: 'Contact', id: 'contact' }
                ].map((item) => (
                  <button
                    key={item.name}
                    onClick={() => {
                      if (item.action === 'announcements') {
                        setShowAnnouncements(true);
                      } else {
                        scrollToSection(item.id);
                      }
                    }}
                    className="px-3 py-2 text-sm font-medium transition-colors duration-200 text-theme-muted hover:text-theme-primary flex items-center space-x-1"
                  >
                    {item.name === 'Announcements' && (
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5.882V19.24a1.76 1.76 0 01-3.417.592l-2.147-6.15M18 13a3 3 0 100-6M5.436 13.683A4.001 4.001 0 017 6h1.832c4.1 0 7.625-1.234 9.168-3v14c-1.543-1.766-5.067-3-9.168-3H7a3.988 3.988 0 01-1.564-.317z" />
                      </svg>
                    )}
                    <span>{item.name}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* CTA and Login Buttons */}
            <div className="hidden lg:flex items-center space-x-3">
              <button
                onClick={onApplyNowClick}
                className="btn-accent px-5 py-2.5 rounded-lg font-semibold text-sm transition-all duration-200 transform hover:scale-105 shadow-lg hover:shadow-xl whitespace-nowrap"
              >
                Apply Now
              </button>
              <button 
                onClick={() => navigate('/parent/login')}
                className="btn-outline px-5 py-2.5 text-sm font-medium rounded-lg transition-all duration-200 whitespace-nowrap">
                Parents Login
              </button>
            </div>

            {/* Mobile menu button */}
            <div className="lg:hidden">
              <button
                onClick={toggleMenu}
                className="inline-flex items-center justify-center p-2 rounded-md transition-colors text-theme-muted hover:text-theme-primary hover:bg-theme-surface-light"
                aria-expanded="false"
              >
                <span className="sr-only">Open main menu</span>
                <div className="w-6 h-6 flex flex-col justify-center items-center">
                  <span className={`block w-5 h-0.5 bg-current transition-all duration-300 ${
                    isMenuOpen ? 'rotate-45 translate-y-1' : ''
                  }`}></span>
                  <span className={`block w-5 h-0.5 bg-current mt-1 transition-all duration-300 ${
                    isMenuOpen ? 'opacity-0' : ''
                  }`}></span>
                  <span className={`block w-5 h-0.5 bg-current mt-1 transition-all duration-300 ${
                    isMenuOpen ? '-rotate-45 -translate-y-1' : ''
                  }`}></span>
                </div>
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Navigation Menu */}
        <div className={`lg:hidden transition-all duration-300 ease-in-out ${
          isMenuOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
        } overflow-hidden bg-theme-surface shadow-lg backdrop-blur-md bg-opacity-95 border-t border-theme-border`}>
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            {[
              { name: 'Home', id: 'home' },
              { name: 'About', id: 'about' },
              { name: 'Toppers', id: 'toppers' },
              { name: 'Announcements', action: 'announcements' },
              { name: 'Contact', id: 'contact' }
            ].map((item) => (
              <button
                key={item.name}
                onClick={() => {
                  if (item.action === 'announcements') {
                    setShowAnnouncements(true);
                    setIsMenuOpen(false);
                  } else {
                    scrollToSection(item.id);
                  }
                }}
                className="text-theme-muted hover:text-theme-primary hover:bg-theme-surface-light block px-3 py-2 text-base font-medium transition-colors duration-200 w-full text-left rounded-md flex items-center space-x-2"
              >
                {item.name === 'Announcements' && (
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5.882V19.24a1.76 1.76 0 01-3.417.592l-2.147-6.15M18 13a3 3 0 100-6M5.436 13.683A4.001 4.001 0 017 6h1.832c4.1 0 7.625-1.234 9.168-3v14c-1.543-1.766-5.067-3-9.168-3H7a3.988 3.988 0 01-1.564-.317z" />
                  </svg>
                )}
                <span>{item.name}</span>
              </button>
            ))}
            <div className="px-3 py-2 space-y-3">
              <button
                onClick={() => {
                  onApplyNowClick();
                  setIsMenuOpen(false);
                }}
                className="w-full btn-accent px-4 py-3 rounded-lg font-semibold text-sm transition-all duration-200"
              >
                Apply Now
              </button>
              <button 
                onClick={() => {
                  navigate('/parent/login');
                  setIsMenuOpen(false);
                }}
                className="w-full btn-outline px-3 py-2 text-sm font-medium rounded-lg transition-all duration-200">
                Parents Login
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Announcements Modal */}
      {showAnnouncements && (
        <div 
          className="fixed inset-0 bg-black bg-opacity-60 flex items-center justify-center z-50 p-4 backdrop-blur-sm"
          onClick={() => setShowAnnouncements(false)}
        >
          <div 
            className="bg-white dark:bg-gray-800 rounded-xl shadow-2xl max-w-5xl w-full max-h-[85vh] overflow-hidden border border-gray-200 dark:border-gray-700"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="flex items-center justify-between p-4 sm:p-6 border-b border-gray-200 dark:border-gray-700 bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-gray-800 dark:to-gray-700">
              <div className="flex items-center space-x-3">
                <div className="p-2 bg-blue-100 dark:bg-blue-900 rounded-lg">
                  <svg className="w-5 h-5 text-blue-600 dark:text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5.882V19.24a1.76 1.76 0 01-3.417.592l-2.147-6.15M18 13a3 3 0 100-6M5.436 13.683A4.001 4.001 0 017 6h1.832c4.1 0 7.625-1.234 9.168-3v14c-1.543-1.766-5.067-3-9.168-3H7a3.988 3.988 0 01-1.564-.317z" />
                  </svg>
                </div>
                <div>
                  <h2 className="text-xl sm:text-2xl font-bold text-gray-900 dark:text-white">
                    घोषणाएं / Announcements
                  </h2>
                  <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                    महत्वपूर्ण सूचनाएं और अपडेट्स / Important notices and updates
                  </p>
                </div>
              </div>
              <button
                onClick={() => setShowAnnouncements(false)}
                className="text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200 transition-colors duration-200 p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            {/* Modal Content */}
            <div className="overflow-y-auto max-h-[calc(85vh-120px)]">
              <AnnouncementModalContent />
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Navbar; 
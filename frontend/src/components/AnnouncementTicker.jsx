import React, { useState, useEffect } from 'react';
import { useTheme } from '../context/ThemeContext';
import { 
  Megaphone, 
  ChevronDown, 
  ChevronUp, 
  Calendar, 
  Clock,
  X,
  ExternalLink
} from 'lucide-react';

const AnnouncementTicker = () => {
  const { isDarkMode } = useTheme();
  const [announcements, setAnnouncements] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [isExpanded, setIsExpanded] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);

  // Fetch public announcements
  const fetchAnnouncements = async () => {
    try {
      setLoading(true);
      const response = await fetch('/api/announcements/public?limit=10');
      const data = await response.json();
      
      if (response.ok && data.success) {
        setAnnouncements(data.data.announcements || []);
      } else {
        setError(data.message || 'Failed to fetch announcements');
      }
    } catch (err) {
      console.error('Error fetching announcements:', err);
      setError('Failed to load announcements');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAnnouncements();
  }, []);

  // Auto-scroll through announcements
  useEffect(() => {
    if (announcements.length > 1 && !isExpanded) {
      const interval = setInterval(() => {
        setCurrentIndex((prev) => (prev + 1) % announcements.length);
      }, 5000); // Change every 5 seconds

      return () => clearInterval(interval);
    }
  }, [announcements.length, isExpanded]);

  // Format date
  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-IN', {
      day: 'numeric',
      month: 'short',
      year: 'numeric'
    });
  };

  // Check if announcement is recent (within 7 days)
  const isRecent = (dateString) => {
    const announcementDate = new Date(dateString);
    const sevenDaysAgo = new Date(Date.now() - 7 * 24 * 60 * 60 * 1000);
    return announcementDate > sevenDaysAgo;
  };

  if (loading) {
    return (
      <div className="bg-gradient-to-r from-theme-primary to-theme-accent border-b border-theme-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-center py-3">
            <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-theme-background"></div>
            <span className="ml-2 text-sm text-theme-background">Loading announcements...</span>
          </div>
        </div>
      </div>
    );
  }

  if (error || announcements.length === 0) {
    return null; // Don't show anything if there are no announcements or error
  }

  const currentAnnouncement = announcements[currentIndex];

  return (
    <div className="bg-gradient-to-r from-theme-primary to-theme-accent shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Ticker Mode - Single announcement scrolling */}
        {!isExpanded && (
          <div className="flex items-center py-3">
            <div className="flex items-center space-x-3 flex-shrink-0">
              <div className="flex items-center space-x-2 bg-theme-background bg-opacity-20 px-3 py-1 rounded-full">
                <Megaphone className="h-4 w-4 text-theme-background animate-pulse" />
                <span className="text-sm font-semibold text-theme-background">
                  📢 Announcements
                </span>
              </div>
              {announcements.length > 1 && (
                <div className="flex items-center space-x-1 text-xs text-theme-background bg-theme-background bg-opacity-20 px-2 py-1 rounded-full">
                  <span>{currentIndex + 1}</span>
                  <span>/</span>
                  <span>{announcements.length}</span>
                </div>
              )}
            </div>

            <div className="flex-1 mx-4 overflow-hidden">
              <div className="flex items-center space-x-4">
                <div className="flex-1 min-w-0">
                  <div className="flex items-center space-x-2">
                    <h3 className="text-sm font-semibold text-theme-background truncate">
                      {currentAnnouncement.title}
                    </h3>
                    {isRecent(currentAnnouncement.postedOn) && (
                      <span className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-bold bg-theme-background text-theme-primary animate-bounce">
                        ✨ New
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-theme-background opacity-90 truncate mt-1">
                    {currentAnnouncement.description}
                  </p>
                </div>
                <div className="flex items-center space-x-2 text-xs text-theme-background bg-theme-background bg-opacity-20 px-2 py-1 rounded-full">
                  <Calendar className="h-3 w-3" />
                  <span>{formatDate(currentAnnouncement.postedOn)}</span>
                </div>
              </div>
            </div>

            <button
              onClick={() => setIsExpanded(true)}
              className="flex items-center space-x-1 px-4 py-2 text-xs font-semibold text-theme-background bg-theme-background bg-opacity-20 hover:bg-opacity-30 rounded-full transition-all duration-200 hover:scale-105"
            >
              <span>View All</span>
              <ChevronDown className="h-3 w-3" />
            </button>
          </div>
        )}

        {/* Expanded Mode - All announcements */}
        {isExpanded && (
          <div className="py-6">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center space-x-3">
                <div className="flex items-center space-x-2 bg-theme-background bg-opacity-20 px-4 py-2 rounded-full">
                  <Megaphone className="h-5 w-5 text-theme-background" />
                  <h2 className="text-lg font-bold text-theme-background">
                    📢 School Announcements
                  </h2>
                </div>
                <span className="text-sm text-theme-background bg-theme-background bg-opacity-20 px-3 py-1 rounded-full font-semibold">
                  {announcements.length} announcements
                </span>
              </div>
              <button
                onClick={() => setIsExpanded(false)}
                className="flex items-center space-x-1 px-4 py-2 text-sm font-semibold text-theme-background bg-theme-background bg-opacity-20 hover:bg-opacity-30 rounded-full transition-all duration-200 hover:scale-105"
              >
                <ChevronUp className="h-4 w-4" />
                <span>Collapse</span>
              </button>
            </div>

            <div className="grid gap-4 max-h-96 overflow-y-auto bg-theme-background bg-opacity-10 p-4 rounded-xl">
              {announcements.map((announcement, index) => (
                <div
                  key={announcement._id}
                  className={`p-5 rounded-xl border-2 transition-all duration-300 hover:shadow-xl hover:scale-102 ${
                    index === currentIndex 
                      ? 'border-theme-background bg-theme-background text-theme-primary shadow-lg' 
                      : 'border-theme-background border-opacity-30 bg-theme-background bg-opacity-80 text-theme-text hover:border-opacity-60'
                  }`}
                >
                  <div className="flex items-start justify-between">
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center space-x-3 mb-3">
                        <h3 className={`text-base font-bold ${
                          index === currentIndex ? 'text-theme-primary' : 'text-theme-text'
                        }`}>
                          {announcement.title}
                        </h3>
                        {isRecent(announcement.postedOn) && (
                          <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-bold bg-theme-accent text-theme-background animate-pulse">
                            ✨ New
                          </span>
                        )}
                      </div>
                      <p className={`text-sm mb-4 leading-relaxed ${
                        index === currentIndex ? 'text-theme-primary opacity-80' : 'text-theme-muted'
                      }`}>
                        {announcement.description}
                      </p>
                      <div className="flex items-center space-x-6 text-xs">
                        <div className={`flex items-center space-x-2 px-3 py-1 rounded-full ${
                          index === currentIndex 
                            ? 'bg-theme-primary bg-opacity-20 text-theme-primary' 
                            : 'bg-theme-surface-light text-theme-muted'
                        }`}>
                          <Calendar className="h-3 w-3" />
                          <span className="font-medium">{formatDate(announcement.postedOn)}</span>
                        </div>
                        <div className={`flex items-center space-x-2 px-3 py-1 rounded-full ${
                          index === currentIndex 
                            ? 'bg-theme-primary bg-opacity-20 text-theme-primary' 
                            : 'bg-theme-surface-light text-theme-muted'
                        }`}>
                          <Clock className="h-3 w-3" />
                          <span className="font-medium">
                            {new Date(announcement.postedOn).toLocaleTimeString('en-IN', {
                              hour: '2-digit',
                              minute: '2-digit'
                            })}
                          </span>
                        </div>
                        {announcement.medium && (
                          <span className="px-3 py-1 bg-theme-secondary text-theme-background rounded-full text-xs font-bold">
                            {announcement.medium}
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {announcements.length === 0 && (
              <div className="text-center py-8">
                <Megaphone className="h-12 w-12 text-theme-muted mx-auto mb-3" />
                <p className="text-theme-muted">No announcements available</p>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default AnnouncementTicker;
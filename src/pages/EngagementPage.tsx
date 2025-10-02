import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import './EngagementPage.css';

const EngagementPage = () => {
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0
  });

  // Set your engagement date here
  const engagementDate = new Date('2025-10-05T10:30:00').getTime();

  useEffect(() => {
    const timer = setInterval(() => {
      const now = new Date().getTime();
      const difference = engagementDate - now;

      if (difference > 0) {
        setTimeLeft({
          days: Math.floor(difference / (1000 * 60 * 60 * 24)),
          hours: Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
          minutes: Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60)),
          seconds: Math.floor((difference % (1000 * 60)) / 1000)
        });
      }
    }, 1000);

    return () => clearInterval(timer);
  }, [engagementDate]);

  return (
    <div className="engagement-page">
      <div className="container">
        <nav className="page-nav">
          <Link to="/" className="back-button">
            <span className="back-icon">←</span>
            <span>Back to Home</span>
          </Link>
        </nav>
        
        <header className="page-header">
          <h1>Our Engagement</h1>
          <p>The beginning of our forever journey</p>
        </header>

        <div className="main-content">
          <div className="left-section">
            <div className="engagement-photo-container">
              <img 
                src="/engagement.jpeg" 
                alt="Our Engagement Photo" 
                className="engagement-photo"
              />
            </div>
            <div className="countdown-timer">
              <h3>Countdown to Our Special Day</h3>
              <div className="timer-display">
                <div className="time-unit">
                  <span className="number">{timeLeft.days}</span>
                  <span className="label">Days</span>
                </div>
                <div className="time-unit">
                  <span className="number">{timeLeft.hours}</span>
                  <span className="label">Hours</span>
                </div>
                <div className="time-unit">
                  <span className="number">{timeLeft.minutes}</span>
                  <span className="label">Minutes</span>
                </div>
                <div className="time-unit">
                  <span className="number">{timeLeft.seconds}</span>
                  <span className="label">Seconds</span>
                </div>
              </div>
            </div>
          </div>

          <div className="right-section">
            <div className="event-details">
              <h2>Event Details</h2>
              <div className="detail-item">
                <span className="label">📅 Date:</span>
                <span className="value">5th October 2025</span>
              </div>
              <div className="detail-item">
                <span className="label">🕥 Time:</span>
                <span className="value">10:30 AM onwards</span>
              </div>
              <div className="detail-item">
                <span className="label">📍 Venue:</span>
                <span className="value">Star Banquet Hall, Suryapet</span>
              </div>
              <div className="detail-item">
                <span className="label">🔗 Location:</span>
                <span className="value">
                  <a href="https://share.google/6hCqoUPzd6PLcJXHx" target="_blank" rel="noopener noreferrer" className="location-link">
                    View on Google Maps
                  </a>
                </span>
              </div>
            </div>

            <div className="map-section">
              <h3>Venue Location</h3>
              <div className="map-placeholder">
                <p>📍 Star Banquet Hall, Suryapet</p>
                <a href="https://share.google/6hCqoUPzd6PLcJXHx" target="_blank" rel="noopener noreferrer" className="directions-btn">
                  Get Directions
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* <div className="navigation-footer">
          <Link to="/wedding" className="next-event-btn">
            Next: Wedding Ceremony →
          </Link>
        </div> */}
      </div>
    </div>
  );
};

export default EngagementPage;

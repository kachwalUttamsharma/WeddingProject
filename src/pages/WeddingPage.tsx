import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import './WeddingPage.css';

const WeddingPage = () => {
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0
  });

  // Set your wedding date here
  const weddingDate = new Date('2025-01-15T10:00:00').getTime();

  useEffect(() => {
    const timer = setInterval(() => {
      const now = new Date().getTime();
      const difference = weddingDate - now;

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
  }, [weddingDate]);

  return (
    <div className="wedding-page">
      <div className="container">
        <Link to="/" className="back-button">← Back to Home</Link>
        
        <header className="page-header">
          <h1>Our Wedding Ceremony</h1>
          <p>Where two hearts become one</p>
        </header>

        <div className="content-grid">
          <div className="images-section">
            <div className="image-placeholder large">
              <p>Wedding Venue Photo</p>
            </div>
            <div className="image-row">
              <div className="image-placeholder">
                <p>Couple Photo</p>
              </div>
              <div className="image-placeholder">
                <p>Ring Photo</p>
              </div>
            </div>
          </div>

          <div className="details-section">
            <div className="event-details">
              <h2>Ceremony Details</h2>
              <div className="detail-item">
                <span className="label">Date:</span>
                <span className="value">January 15, 2025</span>
              </div>
              <div className="detail-item">
                <span className="label">Time:</span>
                <span className="value">10:00 AM</span>
              </div>
              <div className="detail-item">
                <span className="label">Venue:</span>
                <span className="value">Sacred Heart Church</span>
              </div>
              <div className="detail-item">
                <span className="label">Address:</span>
                <span className="value">456 Church Lane, City</span>
              </div>
              <div className="detail-item">
                <span className="label">Dress Code:</span>
                <span className="value">Formal</span>
              </div>
            </div>

            <div className="countdown-timer">
              <h3>Countdown to "I Do"</h3>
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
        </div>

        <div className="ceremony-schedule">
          <h3>Ceremony Schedule</h3>
          <div className="schedule-grid">
            <div className="schedule-item">
              <div className="time">9:30 AM</div>
              <div className="event">Guest Arrival & Seating</div>
            </div>
            <div className="schedule-item">
              <div className="time">10:00 AM</div>
              <div className="event">Processional & Ceremony Begins</div>
            </div>
            <div className="schedule-item">
              <div className="time">10:30 AM</div>
              <div className="event">Exchange of Vows</div>
            </div>
            <div className="schedule-item">
              <div className="time">10:45 AM</div>
              <div className="event">Ring Exchange & Kiss</div>
            </div>
            <div className="schedule-item">
              <div className="time">11:00 AM</div>
              <div className="event">Recessional & Photos</div>
            </div>
          </div>
        </div>

        <div className="message-section">
          <h3>A Sacred Union</h3>
          <p>
            Join us as we exchange vows and promise to love, honor, and cherish each other 
            for all the days of our lives. This sacred ceremony will be the foundation of 
            our new life together as husband and wife. Your presence and blessings mean 
            the world to us on this most important day.
          </p>
        </div>

        <div className="map-section">
          <h3>Ceremony Location</h3>
          <div className="map-placeholder">
            <p>Google Maps Integration</p>
            <p>⛪ Sacred Heart Church</p>
            <p>456 Church Lane, City, State 12345</p>
            <button className="directions-btn">Get Directions</button>
          </div>
        </div>

        <div className="navigation-footer">
          <Link to="/engagement" className="prev-event-btn">
            ← Previous: Engagement
          </Link>
          <Link to="/reception" className="next-event-btn">
            Next: Reception →
          </Link>
        </div>
      </div>
    </div>
  );
};

export default WeddingPage;

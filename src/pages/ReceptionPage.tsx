import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import './ReceptionPage.css';

const ReceptionPage = () => {
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0
  });

  // Set your reception date here
  const receptionDate = new Date('2025-01-15T18:00:00').getTime();

  useEffect(() => {
    const timer = setInterval(() => {
      const now = new Date().getTime();
      const difference = receptionDate - now;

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
  }, [receptionDate]);

  return (
    <div className="reception-page">
      <div className="container">
        <Link to="/" className="back-button">← Back to Home</Link>
        
        <header className="page-header">
          <h1>Wedding Reception</h1>
          <p>Let's celebrate our new beginning together</p>
        </header>

        <div className="content-grid">
          <div className="images-section">
            <div className="image-placeholder large">
              <p>Reception Venue Photo</p>
            </div>
            <div className="image-row">
              <div className="image-placeholder">
                <p>Dance Floor</p>
              </div>
              <div className="image-placeholder">
                <p>Dinner Setup</p>
              </div>
            </div>
          </div>

          <div className="details-section">
            <div className="event-details">
              <h2>Reception Details</h2>
              <div className="detail-item">
                <span className="label">Date:</span>
                <span className="value">January 15, 2025</span>
              </div>
              <div className="detail-item">
                <span className="label">Time:</span>
                <span className="value">6:00 PM - 11:00 PM</span>
              </div>
              <div className="detail-item">
                <span className="label">Venue:</span>
                <span className="value">Grand Ballroom, Hotel Paradise</span>
              </div>
              <div className="detail-item">
                <span className="label">Address:</span>
                <span className="value">789 Celebration Ave, City</span>
              </div>
              <div className="detail-item">
                <span className="label">Dress Code:</span>
                <span className="value">Cocktail Attire</span>
              </div>
            </div>

            <div className="countdown-timer">
              <h3>Countdown to Celebration</h3>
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

        <div className="reception-schedule">
          <h3>Reception Timeline</h3>
          <div className="schedule-grid">
            <div className="schedule-item">
              <div className="time">6:00 PM</div>
              <div className="event">Cocktail Hour & Guest Arrival</div>
            </div>
            <div className="schedule-item">
              <div className="time">7:00 PM</div>
              <div className="event">Grand Entrance & Welcome</div>
            </div>
            <div className="schedule-item">
              <div className="time">7:30 PM</div>
              <div className="event">Dinner Service</div>
            </div>
            <div className="schedule-item">
              <div className="time">8:30 PM</div>
              <div className="event">Speeches & Toasts</div>
            </div>
            <div className="schedule-item">
              <div className="time">9:00 PM</div>
              <div className="event">First Dance & Dancing</div>
            </div>
            <div className="schedule-item">
              <div className="time">10:30 PM</div>
              <div className="event">Cake Cutting & Celebration</div>
            </div>
          </div>
        </div>

        <div className="features-section">
          <h3>What to Expect</h3>
          <div className="features-grid">
            <div className="feature-card">
              <div className="feature-icon">🍽️</div>
              <h4>Gourmet Dinner</h4>
              <p>Three-course plated dinner with vegetarian options available</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">🎵</div>
              <h4>Live Music & DJ</h4>
              <p>Professional DJ and live band for dancing all night long</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">🍰</div>
              <h4>Wedding Cake</h4>
              <p>Traditional cake cutting ceremony with delicious desserts</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">📸</div>
              <h4>Photo Booth</h4>
              <p>Fun photo booth with props to capture memories</p>
            </div>
          </div>
        </div>

        <div className="message-section">
          <h3>Join Our Celebration</h3>
          <p>
            After our ceremony, we invite you to join us for an evening of dining, dancing, 
            and celebration! Come ready to party as we celebrate the beginning of our married 
            life together. Your presence will make our special day complete, and we can't 
            wait to dance the night away with all our favorite people.
          </p>
        </div>

        <div className="map-section">
          <h3>Reception Venue</h3>
          <div className="map-placeholder">
            <p>Google Maps Integration</p>
            <p>🏨 Grand Ballroom, Hotel Paradise</p>
            <p>789 Celebration Ave, City, State 12345</p>
            <button className="directions-btn">Get Directions</button>
          </div>
        </div>

        <div className="navigation-footer">
          <Link to="/wedding" className="prev-event-btn">
            ← Previous: Wedding Ceremony
          </Link>
          <Link to="/" className="home-btn">
            Back to Home
          </Link>
        </div>
      </div>
    </div>
  );
};

export default ReceptionPage;

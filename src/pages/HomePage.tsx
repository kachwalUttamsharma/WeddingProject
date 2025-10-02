import { Link } from 'react-router-dom';
import './HomePage.css';

const HomePage = () => {
  return (
    <div className="home-page">
      <div className="hero-section">
        <div className="hero-content">
          <div className="title-section">
            <div className="welcome-note">
              <p className="welcome-text">Welcome to the wedding celebration of</p>
              <h1 className="couple-names">Rohith weds Madhavi</h1>
            </div>
            <h1 className="main-title">Together Forever</h1>
            <h2 className="subtitle">Begins Here</h2>
            <div className="decorative-line"></div>
          </div>
          
          <div className="couple-image-container">
            <div className="couple-image-frame large">
              <img 
                src="/MainProfile.jpeg" 
                alt="Rohith and Madhavi" 
                className="couple-main-photo"
              />
            </div>
          </div>
        </div>
      </div>

      <div className="navigation-section">
        <div className="nav-container">
          <h3 className="nav-title">Our Journey</h3>
          <div className="nav-grid">
            <Link to="/engagement" className="nav-card engagement">
              <div className="nav-icon">💍</div>
              <h4>Engagement</h4>
              <p>Where it all began</p>
              <div className="nav-arrow">→</div>
            </Link>
            
            {/* <Link to="/wedding" className="nav-card wedding">
              <div className="nav-icon">💒</div>
              <h4>Wedding</h4>
              <p>Our sacred union</p>
              <div className="nav-arrow">→</div>
            </Link>
            
            <Link to="/reception" className="nav-card reception">
              <div className="nav-icon">🎉</div>
              <h4>Reception</h4>
              <p>Let's celebrate</p>
              <div className="nav-arrow">→</div>
            </Link> */}
          </div>
        </div>
      </div>

    </div>
  );
};

export default HomePage;

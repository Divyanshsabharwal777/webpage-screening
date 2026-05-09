import React from 'react';
import './Home.css';

const Home = () => {
  return (
    <div className="home-container">
      {/* Background Image Layer */}
      <img src="/pagebackground.jpg" className="home-background" alt="Background plant" />

      <div className="home-content-wrapper">
        {/* Hero Section */}
        <section className="hero-section">
          {/* Left Content */}
          <div className="hero-content">
            <h1 className="hero-title">Earth's Exhale</h1>
            <p className="hero-subtitle">
              "Earth Exhale" symbolizes the purity and vitality of the Earth's natural
              environment and its essential role in sustaining life.
            </p>
            <div className="hero-buttons">
              <button className="btn-outline">Buy Now</button>
              <button className="btn-play">
                <span className="play-icon">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <polygon points="5 3 19 12 5 21 5 3"></polygon>
                  </svg>
                </span>
                <span className="live-demo-text">Live Demo...</span>
              </button>
            </div>

            {/* Testimonial Card */}
            <div className="glass-card testimonial-card">
              <div className="testimonial-header">
                <div className="testimonial-avatar"></div>
                <div className="testimonial-info">
                  <h4>Ronnie Hamill</h4>
                  <div className="stars">
                    <span className="star-filled">★</span>
                    <span className="star-filled">★</span>
                    <span className="star-filled">★</span>
                    <span className="star-filled">★</span>
                    <span className="star-half">★</span>
                  </div>
                </div>
              </div>
              <p className="testimonial-text">
                I can't express how thrilled I am with my<br/>
                new natural plants! They bring such a<br/>
                fresh and vibrant energy to my home.
              </p>
            </div>
          </div>

          {/* Right Content */}
          <div className="hero-image-container">
            <div className="featured-plant-card">
              <img src="/Plant1.png" alt="Aglaonema plant" className="featured-plant-image" />

              <div className="glass-card featured-plant-surface">
                <div className="featured-plant-info">
                  <span className="plant-category">Indoor Plant</span>
                  <div className="plant-name-row">
                    <h3 className="plant-name">Aglaonema &nbsp;plant</h3>
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="card-arrow-icon">
                      <polyline points="9 18 15 12 9 6"></polyline>
                    </svg>
                  </div>
                  <div className="featured-plant-footer">
                    <button className="btn-outline-small">Buy Now</button>
                  </div>
                  <div className="card-dots">
                    <span className="dot active"></span>
                    <span className="dot"></span>
                    <span className="dot"></span>
                  </div>
                </div>
              </div>

              <svg className="featured-plant-outline" viewBox="0 0 512 624" preserveAspectRatio="none" aria-hidden="true">
                <defs>
                  <linearGradient id="featuredPlantStroke" x1="32.5" y1="25.1571" x2="459.5" y2="609.157" gradientUnits="userSpaceOnUse">
                    <stop stopColor="#FFFFFF" />
                    <stop offset="1" stopColor="#000000" />
                  </linearGradient>
                </defs>
                <path d="M0.5 62.2177C0.500045 21.6647 40.3416 -7.51036 79.6914 2.4696C133.868 16.2101 205.805 30.9338 263.007 30.1571C315.825 29.4399 381.619 15.6258 432.31 2.63171C471.644 -7.45133 511.5 21.6941 511.5 62.2587V563.157C511.5 596.018 484.861 622.657 452 622.657H60C27.1391 622.657 0.5 596.018 0.5 563.157V62.2177Z" fill="none" stroke="url(#featuredPlantStroke)" strokeWidth="1" />
              </svg>
            </div>
          </div>
        </section>

        {/* Trendy Plants Section */}
        <section className="trendy-section">
          <div className="trendy-header-container">
             <h2 className="trendy-title">Our Trendy plants</h2>
          </div>
          
          {/* Card 1 */}
          <div className="trendy-card-wrapper trendy-card-left">
            <img src="/Plant2.png" alt="Trendy Plant 1" className="trendy-image left-image" />
            <svg className="trendy-card-bg" viewBox="0 0 1619 526" preserveAspectRatio="none" aria-hidden="true">
              <defs>
                <clipPath id="trendyClip1" transform="translate(40 40)">
                  <rect x="1" y="1" width="1617" height="524" rx="150" />
                </clipPath>
                <linearGradient id="trendyStroke1" x1="83.9376" y1="62.0365" x2="337.159" y2="861.232" gradientUnits="userSpaceOnUse">
                  <stop stopColor="#FFFFFF" stopOpacity="0.27" />
                  <stop offset="0.615" stopColor="#FFFFFF" stopOpacity="0" />
                  <stop offset="1" stopColor="#FFFFFF" stopOpacity="0.33" />
                </linearGradient>
              </defs>
              <foreignObject x="-40" y="-40" width="1699" height="606">
                <div xmlns="http://www.w3.org/1999/xhtml" style={{ backdropFilter: 'blur(20px)', WebkitBackdropFilter: 'blur(20px)', clipPath: 'url(#trendyClip1)', height: '100%', width: '100%' }}></div>
              </foreignObject>
              <rect x="1" y="1" width="1617" height="524" rx="150" fill="white" fillOpacity="0.05" stroke="url(#trendyStroke1)" strokeWidth="2" />
            </svg>
            <div className="trendy-content trendy-content-left">
              <h3>For Your Desks Decorations</h3>
              <p className="trendy-desc">I recently added a beautiful desk decoration plant to my workspace, and it has made such a positive difference!</p>
              <div className="trendy-price-row">
                <span className="price">Rs. 599/-</span>
              </div>
              <div className="trendy-actions">
                <button className="btn-outline">Explore</button>
                <button className="btn-icon">
                  <img src="/bag.png" alt="Bag" style={{ width: '34px', height: '34px', objectFit: 'contain' }} />
                </button>
              </div>
            </div>
          </div>

          {/* Card 2 */}
          <div className="trendy-card-wrapper trendy-card-right">
            <img src="/Plant3.png" alt="Trendy Plant 2" className="trendy-image right-image" />
            <svg className="trendy-card-bg" viewBox="0 0 1619 526" preserveAspectRatio="none" aria-hidden="true">
              <defs>
                <clipPath id="trendyClip2" transform="translate(40 40)">
                  <rect x="1" y="1" width="1617" height="524" rx="150" />
                </clipPath>
                <linearGradient id="trendyStroke2" x1="83.9376" y1="62.0365" x2="337.159" y2="861.232" gradientUnits="userSpaceOnUse">
                  <stop stopColor="#FFFFFF" stopOpacity="0.27" />
                  <stop offset="0.615" stopColor="#FFFFFF" stopOpacity="0" />
                  <stop offset="1" stopColor="#FFFFFF" stopOpacity="0.33" />
                </linearGradient>
              </defs>
              <foreignObject x="-40" y="-40" width="1699" height="606">
                <div xmlns="http://www.w3.org/1999/xhtml" style={{ backdropFilter: 'blur(20px)', WebkitBackdropFilter: 'blur(20px)', clipPath: 'url(#trendyClip2)', height: '100%', width: '100%' }}></div>
              </foreignObject>
              <rect x="1" y="1" width="1617" height="524" rx="150" fill="white" fillOpacity="0.05" stroke="url(#trendyStroke2)" strokeWidth="2" />
            </svg>
            <div className="trendy-content trendy-content-right">
              <h3>For Your Desks Decorations</h3>
              <p className="trendy-desc">The greenery adds a touch of nature and serenity to my desk, making it feel<br/>more inviting and calming</p>
              <div className="trendy-price-row">
                <span className="price">Rs. 399/-</span>
              </div>
              <div className="trendy-actions">
                <button className="btn-outline">Explore</button>
                <button className="btn-icon">
                  <img src="/bag.png" alt="Bag" style={{ width: '20px', height: '20px', objectFit: 'contain' }} />
                </button>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default Home;

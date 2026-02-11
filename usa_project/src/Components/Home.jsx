import React, { useState } from 'react';
import { Sun, Moon, Menu, X } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

// Header Component
const Header = () => {
  const { isDark, toggleTheme } = useTheme();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  
  return (
    <header className={`header ${isDark ? 'dark' : 'light'}`}>
      <div className="header-content">
        <div className="logo">
          <svg width="30" height="30" viewBox="0 0 30 30" fill="none">
            <polygon points="15,5 25,20 5,20" fill="#4A90E2"/>
          </svg>
        </div>
        
        <nav className={`nav ${mobileMenuOpen ? 'open' : ''}`}>
          <a href="#courses">Courses</a>
          <a href="#about">About Us</a>
          <a href="#blog">Blog</a>
        </nav>
        
        <div className="header-actions">
          <button className="contact-btn">Contact Us</button>
          <button className="theme-toggle" onClick={toggleTheme}>
            {isDark ? <Sun size={20} /> : <Moon size={20} />}
          </button>
          <button className="mobile-menu-btn" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>
    </header>
  );
};

// Hero Section Component
const HeroSection = () => {
  const { isDark } = useTheme();
  
  return (
    <section className={`hero-section ${isDark ? 'dark' : 'light'}`}>
      <div className="hero-content">
        <p className="hero-subtitle">Check out our new Tableau course!</p>
        <h1 className="hero-title">Elevate your career with data</h1>
        <p className="hero-description">Access our Free Analytics Courses Now!</p>
        <button className="cta-button">Start Now</button>
        <p className="login-text">No sure where to begin? →</p>
      </div>
      
      <div className="tech-logos">
        <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='80' height='40' viewBox='0 0 80 40'%3E%3Ctext x='10' y='25' fill='%23888' font-size='16' font-family='Arial'%3Epython%3C/text%3E%3C/svg%3E" alt="Python" className="tech-logo" />
        <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='80' height='40' viewBox='0 0 80 40'%3E%3Ctext x='10' y='25' fill='%23888' font-size='16' font-family='Arial'%3ELooker%3C/text%3E%3C/svg%3E" alt="Looker" className="tech-logo" />
        <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='80' height='40' viewBox='0 0 80 40'%3E%3Ctext x='10' y='25' fill='%23888' font-size='16' font-family='Arial'%3EBox%3C/text%3E%3C/svg%3E" alt="Box" className="tech-logo" />
        <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='80' height='40' viewBox='0 0 80 40'%3E%3Ctext x='10' y='25' fill='%23888' font-size='16' font-family='Arial'%3ETableau%3C/text%3E%3C/svg%3E" alt="Tableau" className="tech-logo" />
        <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='100' height='40' viewBox='0 0 100 40'%3E%3Ctext x='5' y='25' fill='%23888' font-size='14' font-family='Arial'%3EGoogle Sheets%3C/text%3E%3C/svg%3E" alt="Google Sheets" className="tech-logo" />
      </div>
    </section>
  );
};



const CourseCard = () => {
  const { isDark } = useTheme();
  const [index, setIndex] = useState(0);

  const nextSlide = () => {
    setIndex(prev => (prev === 1 ? 0 : 1));
  };

  return (
    <section className={`course-section ${isDark ? "dark" : "light"}`}>
      <h2 className="section-title">
        Sharpen your <br /> data analytics skills
      </h2>

      {/* ===== SLIDER VIEWPORT ===== */}
      <div className="course-slider">
        <div
          className="course-track"
          style={{ transform: `translateX(-${index * 100}%)` }}
        >
          {/* ===== SLIDE 1 : GOOGLE SHEETS ===== */}
          <div className="course-slide">
            <div className="course-card">
              <div className="course-icon">
                <svg width="40" height="40" viewBox="0 0 40 40">
                  <rect width="40" height="40" rx="4" fill="white" />
                  <path
                    d="M12 16h16M12 20h16M12 24h16M12 28h10"
                    stroke="#0F9D58"
                    strokeWidth="2"
                  />
                </svg>
              </div>

              <div className="course-info">
                <h3 className="course-title">
                  Getting started with <br /> Google Sheets
                </h3>

                <div className="course-tags">
                  <span className="tag">Beginner</span>
                  <span className="tag">10+ Hours</span>
                </div>

                <button className="learn-more-btn">Learn More</button>
              </div>
            </div>
          </div>

          {/* ===== SLIDE 2 : POWER BI ===== */}
          <div className="course-slide">
            <div className="course-card">
              <div className="course-icon">
                <svg width="40" height="40" viewBox="0 0 40 40">
                  <rect width="40" height="40" rx="4" fill="#F2C811" />
                  <rect x="10" y="14" width="4" height="12" fill="#5A4A00" />
                  <rect x="18" y="10" width="4" height="16" fill="#5A4A00" />
                  <rect x="26" y="18" width="4" height="8" fill="#5A4A00" />
                </svg>
              </div>

              <div className="course-info">
                <h3 className="course-title">
                  Getting started with <br /> Power BI
                </h3>

                <div className="course-tags">
                  <span className="tag">Beginner</span>
                  <span className="tag">10+ Hours</span>
                </div>

                <button className="learn-more-btn">Learn More</button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ===== DOTS ===== */}
      <div className="carousel-dots">
        <span
          className={`dot ${index === 0 ? "active" : ""}`}
          onClick={() => setIndex(0)}
        />
        <span
          className={`dot ${index === 1 ? "active" : ""}`}
          onClick={() => setIndex(1)}
        />
      </div>

      {/* ===== BUTTON ===== */}
      <button className="view-all-btn" onClick={nextSlide}>
        View all courses →
      </button>
    </section>
  );
};





// Education Cards Component
const EducationSection = () => {
  const { isDark } = useTheme();
  
  return (
    <section className={`education-section ${isDark ? 'dark' : 'light'}`}>
      <h2 className="section-title">Accessible education for a<br />brighter future</h2>
      
      <div className="education-grid">
        <div className="education-card small">
          <div className="card-visual" style={{background: 'linear-gradient(135deg, #8B0000 0%, #FF6B6B 100%)'}}>
            <div className="visual-shape"></div>
          </div>
          <h3 className="card-title">Industry Standard</h3>
          <p className="card-description">We teach the latest with up-to-date industry standard data curriculums</p>
        </div>
        
        <div className="education-card small">
          <div className="card-visual" style={{background: 'linear-gradient(135deg, #FFB6C1 0%, #FFA07A 100%)'}}>
          </div>
          <h3 className="card-title">Core Fundamentals</h3>
          <p className="card-description">Our courses focus on the core fundamentals of data analytics</p>
        </div>
        
        <div className="education-card small">
          <div className="card-visual" style={{background: 'linear-gradient(135deg, #B0E0E6 0%, #87CEEB 100%)'}}>
          </div>
          <h3 className="card-title">Relevant Techniques</h3>
          <p className="card-description">We stay in contact with our ever evolving industry</p>
        </div>
        
        <div className="education-card small">
          <div className="card-visual" style={{background: 'linear-gradient(135deg, #0000FF 0%, #00BFFF 100%)'}}>
            <div className="wave-pattern"></div>
          </div>
          <h3 className="card-title">For all learning levels</h3>
          <p className="card-description">The courses we offer benefit beginners starting their journey and veterans looking to refresh their skills</p>
        </div>
        
        <div className="education-card large">
          <div className="card-visual large-visual" style={{background: 'linear-gradient(135deg, #E6D5FF 0%, #FFB6E1 100%)'}}>
            <div className="geometric-shape"></div>
          </div>
          <h3 className="card-title">Accessible Education</h3>
          <p className="card-description">Our mission is to make education accessible to everyone, with easy to access, easy to see, and easy to understand curriculums designed to promote challenges</p>
        </div>
      </div>
      
      <button className="supporter-btn">Become a supporter</button>
      <p className="learn-more-link">Learn more about us →</p>
    </section>
  );
};

// Blog Section Component
const BlogSection = () => {
  const { isDark } = useTheme();
  
  return (
    <section className={`blog-section ${isDark ? 'dark' : 'light'}`}>
      <h2 className="section-title">Read the latest industry<br />news and trends</h2>
      
      <div className="blog-grid">
        <div className="blog-card">
          <span className="blog-badge">NEW</span>
          <div className="blog-image" style={{background: 'linear-gradient(135deg, #90EE90 0%, #32CD32 100%)'}}>
            <div className="blog-graphic"></div>
          </div>
          <h3 className="blog-title">Sora: OpenAI's Revolutionary Tool</h3>
          <p className="read-more">Read more →</p>
        </div>
        
        <div className="blog-card">
          <span className="blog-badge">NEW</span>
          <div className="blog-image" style={{background: 'linear-gradient(135deg, #ADD8E6 0%, #87CEEB 100%)'}}>
            <div className="blog-graphic-2"></div>
          </div>
          <h3 className="blog-title">CTEs And Subqueries</h3>
          <p className="read-more">Read more →</p>
        </div>
      </div>
      
      <p className="view-all-blogs">Read all our blogs →</p>
    </section>
  );
};

// Footer Component
const Footer = () => {
  const { isDark } = useTheme();
  
  return (
    <footer className={`footer ${isDark ? 'dark' : 'light'}`}>
      <div className="footer-banner">
        <p>Learn Data Skills is funded by donations or sponsorships with the mission to provide accessible education and empower learners. Your contribution, regardless of size, supports our efforts. Help us make a lasting impact on countless individuals striving for your data analytics requirements. <a href="#">Contact Us Here</a></p>
      </div>
      
      <div className="footer-content">
        <div className="footer-column">
          <h4>Browse</h4>
          <ul>
            <li><a href="#">Home</a></li>
            <li><a href="#">About</a></li>
            <li><a href="#">Courses</a></li>
            <li><a href="#">Blog</a></li>
          </ul>
        </div>
        
        <div className="footer-column">
          <h4>Courses</h4>
          <ul>
            <li><a href="#">Google Sheets</a></li>
            <li><a href="#">SQL</a></li>
            <li><a href="#">LLMS</a></li>
            <li><a href="#">Tableau</a></li>
          </ul>
        </div>
        
        <div className="footer-column">
          <h4>Legal</h4>
          <ul>
            <li><a href="#">Privacy Policy</a></li>
            <li><a href="#">Terms and Conditions</a></li>
          </ul>
        </div>
        
        <div className="footer-column social">
          <div className="social-icons">
            <a href="#" className="social-icon">f</a>
            <a href="#" className="social-icon">X</a>
            <a href="#" className="social-icon">in</a>
          </div>
          <button className="footer-cta">Contact Us</button>
          <p className="footer-note">Have no notification about</p>
          <p className="copyright">© 2024 Learn Data Skills.<br />All Rights Reserved.</p>
        </div>
      </div>
    </footer>
  );
};

// Main Home Component
const Home = () => {
  const { isDark } = useTheme();
  
  return (
    <div className={`app ${isDark ? 'dark' : 'light'}`}>
      <Header />
      <main>
        <HeroSection />
        <CourseCard />
        <EducationSection />
        <BlogSection />
      </main>
      <Footer />
    </div>
  );
};

export default Home;
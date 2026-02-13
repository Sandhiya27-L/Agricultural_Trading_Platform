import "./Home.css";
import { useNavigate } from "react-router-dom";

const Home = () => {
  const navigate = useNavigate();
  return (
    <div className="landing-page">
      {/* 1. NAVIGATION BAR */}
      <nav className="navbar">
        <div className="portal-logo">AGRI MARKET PORTAL</div>
        <ul className="nav-links">
          <li>
            <button
              className="nav-btn"
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            >
              Home
            </button>
          </li>
          <li>
            <button
              className="nav-btn"
              onClick={() =>
                document
                  .getElementById("services")
                  .scrollIntoView({ behavior: "smooth" })
              }
            >
              Services
            </button>
          </li>
          <li>
            <button
              className="nav-btn"
              onClick={() =>
                document
                  .getElementById("about")
                  .scrollIntoView({ behavior: "smooth" })
              }
            >
              About
            </button>
          </li>
          <li>
            <button
              className="nav-btn"
              onClick={() =>
                document
                  .getElementById("contact")
                  .scrollIntoView({ behavior: "smooth" })
              }
            >
              Contact
            </button>
          </li>
        </ul>
        <div className="auth-buttons">
          <button
            className="btn farmer-btn"
            onClick={() => navigate("/farmer/login")}
          >
            Farmer Login
          </button>
          <button
            className="btn retailer-btn"
            onClick={() => navigate("/retailer/login")}
          >
            Retailer Login
          </button>
          
        </div>
      </nav>

      {/* 2. HERO SECTION */}
      <header id="home" className="hero">
        <div className="hero-overlay">
          <div className="hero-content">
            {" "}
            {/* Added a wrapper for easier centering */}
            <h1>Empowering Farmers, Connecting Retailers</h1>
            <p className="sub-headline">
              A digital platform for seamless agricultural trade.
            </p>
            {/* New Line Added Below */}
            <p className="hero-info">
              Building trust and transparency in the farm-to-fork supply chain.
            </p>
            <div className="hero-cards">
              <div
                className="reg-card"
                onClick={() => navigate("/farmer/register")}
                style={{ cursor: "pointer" }}
              >
                Register as <strong>Farmer</strong>
              </div>
              <div
                className="reg-card"
                onClick={() => navigate("/retailer/register")}
                style={{ cursor: "pointer" }}
              >
                Register as <strong>Retailer</strong>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* 3. FEATURE CARDS */}
      <section className="features">
        <div className="feature-card">
          <div className="icon">🛡️</div>
          <h3>Verified Sellers</h3>
          <p>
            Access a network of trusted and verified agricultural producers.
          </p>
        </div>
        <div className="feature-card">
          <div className="icon">💰</div>
          <h3>Secure Payments</h3>
          <p>Safe escrow-based transactions for every single trade.</p>
        </div>
        <div className="feature-card">
          <div className="icon">🚛</div>
          <h3>Smart Logistics</h3>
          <p>Integrated tracking and route optimization for your harvest.</p>
        </div>
      </section>

      {/* 4. FUNCTIONS SECTION */}
      <section id="services" className="functions">
        <div className="func-container">
          <div className="func-column">
            <h2>For Farmers</h2>
            <ul>
              <li>🌾 Crop Listing Portal</li>
              <li>📈 Live Price Bidding</li>
              <li>🌱 Soil Health Insights</li>
              <li>💸 Direct Payment Settlement</li>
            </ul>
          </div>
          <div className="func-column">
            <h2>For Retailers</h2>
            <ul>
              <li>📦 Bulk Order Management</li>
              <li>🔍 Quality Grade Filters</li>
              <li>📊 Inventory Tracking</li>
              <li>📑 Digital Invoicing</li>
            </ul>
          </div>
        </div>
      </section>

      {/* 5. WHY CHOOSE US */}
      <section className="why-choose">
        <div className="section-header">
          <span className="badge">Why Agri Market Portal?</span>
          <h2>Revolutionizing the Farm-to-Retail Journey</h2>
          <div className="underline"></div>
        </div>

        <div className="why-grid">
          {/* Card 1 */}
          <div className="why-card">
            <div className="why-icon">💸</div>
            <h3>Zero Middlemen</h3>
            <p>
              By removing traditional agents, we ensure farmers take home up to
              30% more profit while retailers save on unnecessary commission
              fees.
            </p>
          </div>

          {/* Card 2 */}
          <div className="why-card">
            <div className="why-icon">🛡️</div>
            <h3>Escrow Protection</h3>
            <p>
              Our secure payment gateway holds funds in escrow. Payments are
              only released to the farmer once the retailer confirms quality
              delivery.
            </p>
          </div>

          {/* Card 3 */}
          <div className="why-card">
            <div className="why-icon">📈</div>
            <h3>Real-Time Pricing</h3>
            <p>
              Eliminate guesswork with our live mandi price tracker. Access
              data-driven insights to sell or buy at the most profitable time.
            </p>
          </div>

          {/* Card 4 */}
          <div className="why-card">
            <div className="why-icon">🚛</div>
            <h3>Verified Logistics</h3>
            <p>
              Every shipment is tracked. Our network of verified transporters
              ensures your produce stays fresh and arrives on schedule.
            </p>
          </div>
        </div>
      </section>

      {/* 6. ABOUT SECTION */}
      <section id="about" className="about">
        <div className="about-content">
          <h2>About Our Website</h2>
          <p>
            Agri Market Portal isn't just a website; it's a digital revolution
            for the backbone of our nation. For decades, the gap between the
            field and the store has been filled with inefficiency and unfair
            pricing. We built this platform to put the power back where it
            belongs—with the producers and the providers. By leveraging modern
            technology, we are creating a transparent, sustainable, and
            waste-free agricultural ecosystem where every harvest is valued and
            every transaction is secure
          </p>
        </div>
      </section>

      {/* 7. FOOTER */}
      <footer id="contact" className="footer">
        <div className="footer-overlay">
          <div className="footer-container">
            {/* LEFT: About/Brand (Flipped as requested) */}
            <div className="footer-col brand-col">
              <h3 className="footer-logo">
                AGRI MARKET <span>PORTAL</span>
              </h3>
              <p className="footer-description">
                Bridging the gap between rural production and urban demand. We
                empower farmers with technology to ensure a sustainable and fair
                future for all.
              </p>
              <div className="social-group">
                <button className="social-icon" aria-label="Facebook">
                  FB
                </button>
                <button className="social-icon" aria-label="Twitter">
                  TW
                </button>
                <button className="social-icon" aria-label="LinkedIn">
                  LN
                </button>
              </div>
            </div>

            {/* CENTER: Quick Links */}
            <div className="footer-col links-col">
              <h4>Navigation</h4>
              <div className="links-grid">
                <button
                  className="foot-link"
                  onClick={() => window.scrollTo(0, 0)}
                >
                  Home
                </button>
                <button
                  className="foot-link"
                  onClick={() =>
                    document.getElementById("about").scrollIntoView()
                  }
                >
                  About Us
                </button>
                <button
                  className="foot-link"
                  onClick={() =>
                    document.getElementById("services").scrollIntoView()
                  }
                >
                  Services
                </button>
              </div>
            </div>

            {/* RIGHT: Get In Touch (Flipped as requested) */}
            <div className="footer-col contact-col">
              <h4>Get In Touch</h4>
              <div className="contact-item">
                <span className="icon">📍</span>
                <p>123 Agri-Tech Park, Digital Valley, India</p>
              </div>
              <div className="contact-item">
                <span className="icon">📞</span>
                <p>+91 9876543210</p>
              </div>
              <div className="contact-item">
                <span className="icon">✉️</span>
                <p>support@agrimarket.com</p>
              </div>
            </div>
          </div>

          <div className="footer-bottom">
            <div className="bottom-content">
              <p>&copy; 2026 Agri Market Portal. All Rights Reserved.</p>
              <div className="legal-links">
                <button className="legal-btn">Privacy Policy</button>
                <button className="legal-btn">Terms of Service</button>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Home;

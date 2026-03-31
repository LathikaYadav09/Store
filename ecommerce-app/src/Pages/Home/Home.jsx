import "./Home.css";
import { Link } from "react-router-dom";

const Home = () => {
  return (
    <div className="home-container">
      
      {/* Hero Section */}
      <div className="hero">
        <h1>Welcome to Our Store 🛍️</h1>
        <p>Discover the best products at amazing prices</p>

        <Link to="/products">
          <button>Shop Now</button>
        </Link>
      </div>

      {/* Features Section */}
      <div className="features">
        <div className="feature">
          <h3>🚚 Fast Delivery</h3>
          <p>Get your products delivered quickly</p>
        </div>

        <div className="feature">
          <h3>💳 Secure Payment</h3>
          <p>100% secure payment options</p>
        </div>

        <div className="feature">
          <h3>⭐ Best Quality</h3>
          <p>High quality products guaranteed</p>
        </div>
      </div>

    </div>
  );
};

export default Home;
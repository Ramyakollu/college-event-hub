import "./Hero.css";
import heroImage from "../../assets/images/hero.png";
import { Link } from "react-router-dom";

function Hero() {
  return (
    <section
      className="hero"
      style={{
        backgroundImage: `linear-gradient(
          rgba(15, 23, 42, 0.75),
          rgba(15, 23, 42, 0.75)
        ), url(${heroImage})`,
      }}
    >
      <div className="hero-content">

        <div className="hero-badge">
          🎓 Campus Life, Supercharged
        </div>

        <h1>
          Every campus event,
          <br />
          <span>in one place.</span>
        </h1>

        <p>
          Discover hackathons, workshops, cultural fests,
          sports events and much more happening in your college.
        </p>

        <div className="hero-buttons">

          <Link to="/events">
            <button className="primary-btn">
              Browse Events
            </button>
          </Link>

          <Link to="/login">
            <button className="secondary-btn">
              Organizer Login
            </button>
          </Link>

        </div>

      </div>
    </section>
  );
}

export default Hero;
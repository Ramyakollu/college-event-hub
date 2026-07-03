import "./FeaturedEvents.css";
import { Link } from "react-router-dom";

function FeaturedEvents() {
  return (
    <section className="featured-events">

      <div className="featured-header">

        <div>
          <h2>Featured Upcoming Events</h2>
          <p>Fresh off the campus calendar.</p>
        </div>

        <Link to="/events" className="view-all">
          View All →
        </Link>

      </div>

      <div className="no-events">
        <p>No events yet. Check back soon, or sign in as an admin to add one.</p>
      </div>

    </section>
  );
}

export default FeaturedEvents;
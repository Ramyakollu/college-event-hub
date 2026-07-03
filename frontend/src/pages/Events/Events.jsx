import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import API from "../../api/eventApi";

import SearchBar from "../../components/SearchBar/Search";
import CategoryFilter from "../../components/CategoryFilter/Categories";

import "./Events.css";

function Events() {
  const [events, setEvents] = useState([]);
  const navigate = useNavigate();

  // Fetch all events
  const fetchEvents = async () => {
    try {
      const response = await API.get("/events");
      setEvents(response.data);
    } catch (error) {
      console.error("Error fetching events:", error);
    }
  };

  useEffect(() => {
    fetchEvents();
  }, []);

  return (
    <section className="events-page">

      <h1>All Events</h1>

      <p>
        Find your next hackathon, fest, workshop, or cultural event.
      </p>

      <SearchBar />

      <CategoryFilter />

      {events.length === 0 ? (
        <div className="empty-events">
          <p>
            No events available.
            <br />
            Admin can add events from the dashboard.
          </p>
        </div>
      ) : (
        <div className="events-grid">

          {events.map((event) => (
            <div className="event-card" key={event._id}>

              <img
                src={event.image}
                alt={event.title}
              />

              <div className="event-content">

                <h2>{event.title}</h2>

                <p>{event.description}</p>

                <p>
                  <strong>📅 Date:</strong> {event.date}
                </p>

                <p>
                  <strong>🕒 Time:</strong> {event.time}
                </p>

                <p>
                  <strong>📍 Venue:</strong> {event.venue}
                </p>

                <p>
                  <strong>🏷 Category:</strong> {event.category}
                </p>

                <button
                  className="view-btn"
                  onClick={() => navigate(`/event/${event._id}`)}
                >
                  View Details
                </button>

              </div>

            </div>
          ))}

        </div>
      )}

    </section>
  );
}

export default Events;
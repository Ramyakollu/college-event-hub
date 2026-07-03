import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import API from "../../api/eventApi";
import "./EventDetails.css";

function EventDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [event, setEvent] = useState(null);

  useEffect(() => {
    const fetchEvent = async () => {
      try {
        const response = await API.get(`/events/${id}`);
        setEvent(response.data);
      } catch (error) {
        console.error(error);
      }
    };

    fetchEvent();
  }, [id]);

  if (!event) {
    return <h2 style={{ textAlign: "center" }}>Loading...</h2>;
  }

  return (
    <div className="details-container">

      <img
        src={event.image}
        alt={event.title}
        className="details-image"
      />

      <div className="details-content">

        <h1>{event.title}</h1>

        <p>{event.description}</p>

        <p><strong>📅 Date:</strong> {event.date}</p>

        <p><strong>🕒 Time:</strong> {event.time}</p>

        <p><strong>📍 Venue:</strong> {event.venue}</p>

        <p><strong>🏷 Category:</strong> {event.category}</p>

        <button
  className="register-btn"
  onClick={() => navigate(`/register/${event._id}`)}
>
  Register Now
</button>

      </div>

    </div>
  );
}

export default EventDetails;
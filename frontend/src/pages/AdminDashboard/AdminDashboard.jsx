import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import API from "../../api/eventApi";
import RegistrationAPI from "../../api/registrationApi";
import "./AdminDashboard.css";

function AdminDashboard() {
  const navigate = useNavigate();
  // Form State
  const [eventData, setEventData] = useState({
    title: "",
    description: "",
    date: "",
    time: "",
    venue: "",
    category: "Technical",
    image: "",
  });

  // Events State
  const [events, setEvents] = useState([]);
  const [registrations, setRegistrations] = useState([]);
  const [selectedEventId, setSelectedEventId] = useState(null);
  const [editingId, setEditingId] = useState(null);

  // Fetch Events
  const fetchEvents = async () => {
    try {
      const response = await API.get("/events");
      setEvents(response.data);
    } catch (error) {
      console.error("Error fetching events:", error);
    }
  };
  const deleteEvent = async (id) => {
  const confirmDelete = window.confirm(
    "Are you sure you want to delete this event?"
  );

  if (!confirmDelete) return;

  try {
    await API.delete(`/events/${id}`);

    alert("Event deleted successfully!");

    fetchEvents();

  } catch (error) {
    console.error(error);
    alert("Failed to delete event.");
  }
};
const editEvent = (event) => {
  setEditingId(event._id);

  setEventData({
    title: event.title,
    description: event.description,
    date: event.date,
    time: event.time,
    venue: event.venue,
    category: event.category,
    image: event.image,
  });

  window.scrollTo({
    top: 0,
    behavior: "smooth",
  });
};

  // Fetch Registrations
  const fetchRegistrations = async (eventId) => {
    try {
      const response = await RegistrationAPI.get(
        `/registrations/${eventId}`
      );

      setRegistrations(response.data);
      setSelectedEventId(eventId);

    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    fetchEvents();
  }, []);

  // Handle Input Change
  const handleChange = (e) => {
    setEventData({
      ...eventData,
      [e.target.name]: e.target.value,
    });
  };

  // Handle Submit
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      if (editingId) {
  await API.put(`/events/${editingId}`, eventData);

  alert("Event updated successfully!");

  setEditingId(null);

} else {
  await API.post("/events", eventData);

  alert("Event added successfully!");
}

      fetchEvents();

      setEventData({
        title: "",
        description: "",
        date: "",
        time: "",
        venue: "",
        category: "Technical",
        image: "",
      });

    } catch (error) {
      console.error(error);
      alert("Failed to add event.");
    }
  };
  const handleLogout = () => {
  localStorage.removeItem("adminLoggedIn");

  alert("Logged Out Successfully!");

  navigate("/login");
};

  return (
    <div className="dashboard">

      {/* Header */}
      <div className="dashboard-header">
        <div>
          <h1>Admin Dashboard</h1>
          <p>Manage all college events from one place.</p>
        </div>

        <button className="logout-btn" onClick={handleLogout}>
          Logout
        </button>
      </div>

      {/* Statistics */}
      <div className="stats-container">

        <div className="stat-card">
          <h2>{events.length}</h2>
          <p>Total Events</p>
        </div>

        <div className="stat-card">
          <h2>{registrations.length}</h2>
          <p>Registrations</p>
        </div>

        <div className="stat-card">
          <h2>{events.length}</h2>
          <p>Upcoming Events</p>
        </div>

      </div>

      {/* Add Event Form */}
      <div className="event-form">

        <h2>Add New Event</h2>

        <form onSubmit={handleSubmit}>

          <input
            type="text"
            name="title"
            placeholder="Event Title"
            value={eventData.title}
            onChange={handleChange}
            required
          />

          <textarea
            rows="4"
            name="description"
            placeholder="Event Description"
            value={eventData.description}
            onChange={handleChange}
            required
          ></textarea>

          <div className="row">

            <input
              type="date"
              name="date"
              value={eventData.date}
              onChange={handleChange}
              required
            />

            <input
              type="time"
              name="time"
              value={eventData.time}
              onChange={handleChange}
              required
            />

          </div>

          <input
            type="text"
            name="venue"
            placeholder="Venue"
            value={eventData.venue}
            onChange={handleChange}
            required
          />

          <select
            name="category"
            value={eventData.category}
            onChange={handleChange}
          >
            <option>Technical</option>
            <option>Cultural</option>
            <option>Workshop</option>
            <option>Sports</option>
            <option>Academic</option>
            <option>Other</option>
          </select>

          <input
            type="text"
            name="image"
            placeholder="Image URL"
            value={eventData.image}
            onChange={handleChange}
          />

          <button type="submit" className="add-btn">
  {editingId ? "Update Event" : "Add Event"}
</button>

        </form>

      </div>

      {/* Manage Events */}
      <div className="recent-events">

        <div className="recent-header">
          <h2>Manage Events</h2>
        </div>

        {events.length === 0 ? (
          <div className="empty-events">
            No events available yet.
          </div>
        ) : (
          events.map((event) => (
            <div className="event-card" key={event._id}>

              <h3>{event.title}</h3>

              <p>
                <strong>Description:</strong> {event.description}
              </p>

              <p>
                <strong>Date:</strong> {event.date}
              </p>

              <p>
                <strong>Time:</strong> {event.time}
              </p>

              <p>
                <strong>Venue:</strong> {event.venue}
              </p>

              <p>
                <strong>Category:</strong> {event.category}
              </p>

              {event.image && (
                <img
                  src={event.image}
                  alt={event.title}
                  style={{
                    width: "220px",
                    marginTop: "10px",
                    borderRadius: "10px",
                  }}
                />
              )}

              <br />

              <button
                className="view-btn"
                onClick={() => fetchRegistrations(event._id)}
              >
                View Registrations
              </button>
              <button
  className="edit-btn"
  onClick={() => editEvent(event)}
>
  Edit Event
</button>
              <button
  className="delete-btn"
  onClick={() => deleteEvent(event._id)}
>
  Delete Event
</button>


              {selectedEventId === event._id &&registrations.length > 0 && (
                <div style={{ marginTop: "20px" }}>

                  <h4>Registered Students</h4>

                  <table
                    border="1"
                    cellPadding="8"
                    style={{
                      width: "100%",
                      borderCollapse: "collapse",
                      marginTop: "10px",
                    }}
                  >

                    <thead>

                      <tr>
                        <th>Name</th>
                        <th>Email</th>
                        <th>Phone</th>
                        <th>Branch</th>
                        <th>Year</th>
                      </tr>

                    </thead>

                    <tbody>

                      {registrations.map((student) => (

                        <tr key={student._id}>

                          <td>{student.name}</td>

                          <td>{student.email}</td>

                          <td>{student.phone}</td>

                          <td>{student.branch}</td>

                          <td>{student.year}</td>

                        </tr>

                      ))}

                    </tbody>

                  </table>

                </div>
              )}

              <hr />

            </div>
          ))
        )}

      </div>

    </div>
  );
}

export default AdminDashboard;
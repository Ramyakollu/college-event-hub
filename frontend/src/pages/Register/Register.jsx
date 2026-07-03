import { useState } from "react";
import { useParams } from "react-router-dom";
import RegistrationAPI from "../../api/registrationApi";
import "./Register.css";

function Register() {
  const { id } = useParams();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    branch: "",
    year: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const registrationData = {
        eventId: id,
        ...formData,
      };

      const response = await RegistrationAPI.post(
        "/registrations",
        registrationData
      );

      console.log("Registration Saved:", response.data);

      alert("Registration Successful!");

      setFormData({
        name: "",
        email: "",
        phone: "",
        branch: "",
        year: "",
      });

    } catch (error) {
      console.error(error);
      alert("Registration Failed!");
    }
  };

  return (
    <div className="register-container">

      <div className="register-card">

        <h1>Event Registration</h1>

        <form onSubmit={handleSubmit}>

          <input
            type="text"
            name="name"
            placeholder="Full Name"
            value={formData.name}
            onChange={handleChange}
            required
          />

          <input
            type="email"
            name="email"
            placeholder="Email Address"
            value={formData.email}
            onChange={handleChange}
            required
          />

          <input
            type="text"
            name="phone"
            placeholder="Phone Number"
            value={formData.phone}
            onChange={handleChange}
            required
          />

          <input
            type="text"
            name="branch"
            placeholder="Branch"
            value={formData.branch}
            onChange={handleChange}
            required
          />

          <select
            name="year"
            value={formData.year}
            onChange={handleChange}
            required
          >
            <option value="">Select Year</option>
            <option>1st Year</option>
            <option>2nd Year</option>
            <option>3rd Year</option>
            <option>4th Year</option>
          </select>

          <button type="submit">
            Register Now
          </button>

        </form>

      </div>

    </div>
  );
}

export default Register;
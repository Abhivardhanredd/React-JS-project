
import React, { useState } from 'react';
import './contact.css';

function Contact() {

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    alert("Thank you for contacting ShopEasy!");

    setFormData({
      name: '',
      email: '',
      subject: '',
      message: ''
    });
  };

  return (
    <div id="contactpage">

      <h1 id="contactheading">Contact Us</h1>

      <p id="contactpara">
        We'd love to hear from you! Feel free to contact us
        for any questions or support.
      </p>

      <div id="contactcontainer">

        <div id="contactinfo">
          <h2>Get In Touch</h2>

          <p><b>Email:</b> support@shopeasy.com</p>
          <p><b>Phone:</b> +91 9876543210</p>
          <p><b>Address:</b> Hyderabad, Telangana, India</p>

          <h3>We're Here To Help!</h3>
          <p>
            Our customer support team is always ready
            to help you with your shopping experience.
          </p>
        </div>

        <div id="contactform">
          <h2>Send Us a Message</h2>

          <form onSubmit={handleSubmit}>

            <input
              type="text"
              name="name"
              placeholder="Enter Your Name"
              value={formData.name}
              onChange={handleChange}
              required
            />

            <input
              type="email"
              name="email"
              placeholder="Enter Your Email"
              value={formData.email}
              onChange={handleChange}
              required
            />

            <input
              type="text"
              name="subject"
              placeholder="Enter Subject"
              value={formData.subject}
              onChange={handleChange}
              required
            />

            <textarea
              name="message"
              placeholder="Enter Your Message"
              value={formData.message}
              onChange={handleChange}
              required
            ></textarea>

            <button type="submit">Send Message</button>

          </form>
        </div>

      </div>

    </div>
  );
}

export default Contact;


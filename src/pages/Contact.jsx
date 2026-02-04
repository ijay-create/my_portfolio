import React, { useState, useEffect, useRef } from "react";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const Contact = () => {
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});
  const contactRef = useRef(null);

  // Scroll-in animation
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          contactRef.current.classList.add("visible");
        }
      },
      { threshold: 0.2 }
    );

    if (contactRef.current) observer.observe(contactRef.current);
    return () => observer.disconnect();
  }, []);

  const validate = (form) => {
    const newErrors = {};
    const emailRegex = /\S+@\S+\.\S+/;
    if (!form.name.value.trim()) newErrors.name = "Name is required";
    if (!emailRegex.test(form.email.value)) newErrors.email = "Invalid email";
    if (!form.message.value.trim()) newErrors.message = "Message cannot be empty";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const form = e.target;

    if (!validate(form)) return;

    setLoading(true);

    const data = new FormData(form);

    try {
      const response = await fetch("https://formspree.io/f/mgozgdjg", {
        method: "POST",
        body: data,
        headers: { Accept: "application/json" },
      });

      if (response.ok) {
        setSent(true);
        toast.success("🎉 Message sent successfully!");
        form.reset();
      } else {
        toast.error("⚠️ Something went wrong. Please try again.");
      }
    } catch {
      toast.error("⚠️ Network error. Please try later.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container contact-section" ref={contactRef}>
      <h1 className="contact-title">Get In Touch</h1>
      <p className="contact-subtext">
        Have a question or want to work together? Drop me a message and I’ll get back to you.
      </p>

      {!sent ? (
        <form onSubmit={handleSubmit} className="contact-form">
          {/* Honeypot for spam bots */}
          <input type="text" name="_gotcha" style={{ display: "none" }} />

          <div className="form-group floating">
            <input type="text" name="name" required placeholder=" " />
            <label>Your Name</label>
            {errors.name && <span className="error-msg">{errors.name}</span>}
          </div>

          <div className="form-group floating">
            <input type="email" name="email" required placeholder=" " />
            <label>Your Email</label>
            {errors.email && <span className="error-msg">{errors.email}</span>}
          </div>

          <div className="form-group floating">
            <textarea name="message" rows="5" required placeholder=" "></textarea>
            <label>Your Message</label>
            {errors.message && <span className="error-msg">{errors.message}</span>}
          </div>

          <button className="btn" type="submit" disabled={loading}>
            {loading ? <span className="spinner"></span> : "Send Message"}
          </button>
        </form>
      ) : (
        <div className="success-msg animated-success">
          🎉 Message sent! I’ll reply shortly.
        </div>
      )}

      {/* Toast Notifications */}
      <ToastContainer position="top-right" autoClose={3000} hideProgressBar />
    </div>
  );
};

export default Contact;

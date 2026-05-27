function Contact() {
  return (
    <div className="contact-page">
      <div className="contact-box">
        <h1>Contact Us </h1>

        <form 
          className="contact-form"
          onSubmit={(e) => {
            e.preventDefault();
            alert("Message sent successfully ✅");
          }}
        >
          <input type="text" placeholder="Your Name" required />
          <input type="email" placeholder="Your Email" required />
          <textarea placeholder="Your Message" required></textarea>

          <button type="submit">Send Message</button>
        </form>
      </div>
    </div>
  );
}

export default Contact;
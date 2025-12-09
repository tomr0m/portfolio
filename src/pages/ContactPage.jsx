function ContactPage() {
  return (
    <div className="contact-container">
      <h1 className="contact-title">Contact</h1>
      <p className="contact-subtitle">
        Focused on building clear, fast and purposeful digital experiences.
      </p>

      <div className="contact-section">
        <div className="contact-item">
          <a href="mailto:keselmanilan@gmail.com">keselmanilan@gmail.com</a>
        </div>

        <div className="contact-item">
          <a href="https://www.linkedin.com/in/ilan-keselman/" target="_blank" rel="noopener noreferrer">
            LinkedIn
          </a>
        </div>

        <div className="contact-item">
          <a href="https://github.com/tomr0m" target="_blank" rel="noopener noreferrer">
            GitHub
          </a>
        </div>
      </div>
    </div>
  )
}

export default ContactPage

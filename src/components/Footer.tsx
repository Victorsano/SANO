export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-top">
        <div className="footer-brand">
          <div className="footer-logo">
            <span className="footer-logo-mark" aria-hidden="true">
              C
            </span>
            <div>
              <strong>Codelines</strong>
              <span className="footer-subtitle">Technology Solutions</span>
            </div>
          </div>
          <p>
            Empowering the next generation of developers through immersive
            bootcamps, hackathons, and a thriving alumni community.
          </p>
          <div className="footer-social">
            <span aria-label="X" role="img">
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path
                  d="M6.2 4h3.5l3 4.2L16.6 4h3.2l-5.6 7.1L20 20h-3.5l-3.6-5-4 5H5.7l6.3-7.8L6.2 4Z"
                  fill="currentColor"
                />
              </svg>
            </span>
            <span aria-label="LinkedIn" role="img">
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path
                  d="M6.5 8.9H3.9v11.2h2.6V8.9Zm-1.3-4A1.5 1.5 0 1 0 5.2 8a1.5 1.5 0 0 0 0-3.1ZM20.1 14.1c0-3-1.6-4.4-3.8-4.4-1.7 0-2.5.9-2.9 1.5h-.1V8.9H10.7c0 1.5.1 11.2.1 11.2h2.6v-6.3c0-.3 0-.7.1-.9.3-.7.9-1.4 2-1.4 1.4 0 2 1.1 2 2.6v6h2.6v-6Z"
                  fill="currentColor"
                />
              </svg>
            </span>
            <span aria-label="GitHub" role="img">
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path
                  d="M12 3.5a8.5 8.5 0 0 0-2.7 16.6c.4.1.5-.2.5-.4v-1.5c-2.1.4-2.5-1-2.5-1-.4-.9-.9-1.1-.9-1.1-.8-.6.1-.6.1-.6.9.1 1.4 1 1.4 1 .8 1.4 2 1 2.5.8.1-.6.3-1 .6-1.2-1.7-.2-3.5-.9-3.5-4.1 0-.9.3-1.6.8-2.2-.1-.2-.4-1 .1-2.1 0 0 .7-.2 2.3.8a8 8 0 0 1 4.2 0c1.6-1 2.3-.8 2.3-.8.5 1.1.2 1.9.1 2.1.5.6.8 1.3.8 2.2 0 3.2-1.8 3.9-3.6 4.1.3.2.6.8.6 1.6v2.4c0 .2.1.5.5.4A8.5 8.5 0 0 0 12 3.5Z"
                  fill="currentColor"
                />
              </svg>
            </span>
          </div>
        </div>

        <div className="footer-links">
          <h4>Programs</h4>
          <button type="button">Classes</button>
          <button type="button">Hackathons</button>
          <button type="button">Events</button>
          <button type="button">Schedules</button>
        </div>

        <div className="footer-links">
          <h4>Community</h4>
          <button type="button">Alumni Network</button>
          <button type="button">Blog</button>
          <button type="button">Success Stories</button>
        </div>

        <div className="footer-contact">
          <h4>Contact</h4>
          <div className="footer-contact-item">
            <span aria-hidden="true">
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path
                  d="M4 6h16a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2Z"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinejoin="round"
                />
                <path
                  d="m22 8-10 6L2 8"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinejoin="round"
                />
              </svg>
            </span>
            hello@codelines.tech
          </div>
          <div className="footer-contact-item">
            <span aria-hidden="true">
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path
                  d="M6.6 3.9c.5-.5 1.3-.5 1.8 0l2.2 2.2c.5.5.5 1.3 0 1.8l-1.2 1.2a12.4 12.4 0 0 0 5.5 5.5l1.2-1.2c.5-.5 1.3-.5 1.8 0l2.2 2.2c.5.5.5 1.3 0 1.8l-1.1 1.1c-.9.9-2.2 1.2-3.4.8-3.1-1-6.6-3.3-9.1-5.8-2.5-2.5-4.8-6-5.8-9.1-.4-1.2-.1-2.5.8-3.4l1.1-1.1Z"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinejoin="round"
                />
              </svg>
            </span>
            +1 (555) 123-4567
          </div>
          <div className="footer-contact-item">
            <span aria-hidden="true">
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path
                  d="M4 10.5 12 4l8 6.5V20a1 1 0 0 1-1 1h-5v-6H10v6H5a1 1 0 0 1-1-1v-9.5Z"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinejoin="round"
                />
              </svg>
            </span>
            123 Tech Hub Street, Innovation District, CA 94102
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <span>© 2026 Codelines Technology Solutions. All rights reserved</span>
        <div className="footer-nav">
          <button type="button">About Us</button>
          <button type="button">Contact</button>
          <button type="button">Careers</button>
          <button type="button">Privacy Policy</button>
        </div>
      </div>
    </footer>
  );
}

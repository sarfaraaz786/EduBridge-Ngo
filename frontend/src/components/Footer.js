// components/Footer.js - Shared footer shown on every page
import React from 'react';

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div>
          <h3>EduBridge</h3>
          <p>Bridging every child to the education they deserve.</p>
        </div>

        <div>
          <h4>Quick Links</h4>
          <ul>
            <li><a href="/about">About Us</a></li>
            <li><a href="/services">Programs</a></li>
            <li><a href="/contact">Contact</a></li>
          </ul>
        </div>

        <div>
          <h4>Contact</h4>
          <p>hello@edubridge.org</p>
          <p>+91 98765 43210</p>
          <p>New Delhi, India</p>
        </div>
      </div>

      <p className="footer-bottom">
        © {new Date().getFullYear()} EduBridge NGO. All rights reserved.
      </p>
    </footer>
  );
}

export default Footer;

// pages/Home.js - Landing page / Homepage
import React from 'react';
import { Link } from 'react-router-dom';

function Home() {
  const stats = [
    { number: '12,000+', label: 'Children Educated' },
    { number: '180', label: 'Partner Schools' },
    { number: '24', label: 'States Reached' },
    { number: '5,000+', label: 'Volunteers' },
  ];

  return (
    <div className="page">
      {/* Hero Section */}
      <section className="hero">
        <div className="hero-text">
          <h1>Every Child Deserves a Chance to Learn</h1>
          <p>
            EduBridge connects underprivileged children with quality education,
            mentorship, and resources — building brighter futures, one classroom at a time.
          </p>
          <div className="hero-buttons">
            <Link to="/contact" className="btn btn-primary">Get Involved</Link>
            <Link to="/services" className="btn btn-secondary">Our Programs</Link>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="stats">
        {stats.map((stat) => (
          <div key={stat.label} className="stat-card">
            <h2>{stat.number}</h2>
            <p>{stat.label}</p>
          </div>
        ))}
      </section>

      {/* Mission Preview Section */}
      <section className="section-block">
        <h2>Our Mission</h2>
        <p>
          We believe education is the most powerful tool to break the cycle of poverty.
          Through community learning centers, digital classrooms, and scholarship support,
          EduBridge empowers children to dream bigger and achieve more.
        </p>
        <Link to="/about" className="link-arrow">Learn more about us →</Link>
      </section>

      {/* Call to Action */}
      <section className="cta">
        <h2>Join Us in Building a Brighter Future</h2>
        <p>Whether you volunteer, donate, or spread the word — every bit helps.</p>
        <Link to="/contact" className="btn btn-primary">Contact Us Today</Link>
      </section>
    </div>
  );
}

export default Home;

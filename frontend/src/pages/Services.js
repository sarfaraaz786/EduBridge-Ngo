// pages/Services.js - Services / Programs page
import React from 'react';

function Services() {
  const programs = [
    {
      title: 'Community Learning Centers',
      desc: 'After-school learning hubs offering tutoring, reading support, and homework help for children in underserved neighborhoods.',
    },
    {
      title: 'Digital Classrooms',
      desc: 'Equipping schools with tablets, internet access, and e-learning content to bridge the digital divide.',
    },
    {
      title: 'Scholarship Program',
      desc: 'Financial support covering school fees, books, and uniforms for high-potential students from low-income families.',
    },
    {
      title: 'Teacher Training',
      desc: 'Workshops and mentorship for local teachers to improve classroom quality and student engagement.',
    },
    {
      title: 'Girls\u2019 Education Initiative',
      desc: 'Targeted support to keep girls in school, including safety programs, hygiene kits, and family counseling.',
    },
    {
      title: 'Nutrition & Wellness',
      desc: 'Daily meals and health check-ups at our learning centers, because children learn best when they are healthy.',
    },
  ];

  return (
    <div className="page">
      <section className="page-header">
        <h1>Our Programs</h1>
        <p>Practical, on-the-ground initiatives designed around what children actually need.</p>
      </section>

      <section className="section-block">
        <div className="card-grid">
          {programs.map((program) => (
            <div key={program.title} className="card">
              <h3>{program.title}</h3>
              <p>{program.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="cta">
        <h2>Want to Support a Program?</h2>
        <p>Reach out and we'll help you find the right way to contribute.</p>
        <a href="/contact" className="btn btn-primary">Contact Us</a>
      </section>
    </div>
  );
}

export default Services;

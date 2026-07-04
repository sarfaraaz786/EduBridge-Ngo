// pages/About.js - About Us page
import React from 'react';

function About() {
  const values = [
    { title: 'Equity', desc: 'Every child, regardless of background, deserves equal access to quality education.' },
    { title: 'Community', desc: 'Lasting change happens when families, schools, and volunteers work together.' },
    { title: 'Transparency', desc: 'We share our impact openly so donors and partners know exactly where support goes.' },
    { title: 'Sustainability', desc: 'We build long-term programs, not one-time fixes.' },
  ];

  return (
    <div className="page">
      <section className="page-header">
        <h1>About EduBridge</h1>
        <p>Our story, our mission, and the values that guide our work.</p>
      </section>

      <section className="section-block">
        <h2>Our Story</h2>
        <p>
          EduBridge was founded in 2015 by a small group of teachers and volunteers who noticed
          how many children in rural and low-income urban communities were dropping out of school
          due to lack of resources. What started as a single learning center with 20 students has
          grown into a nationwide movement supporting thousands of children every year.
        </p>
      </section>

      <section className="section-block alt-bg">
        <h2>Our Mission &amp; Vision</h2>
        <p>
          <strong>Mission:</strong> To provide underprivileged children with access to quality
          education, mentorship, and the resources they need to thrive.
        </p>
        <p>
          <strong>Vision:</strong> A world where every child, regardless of background, has the
          opportunity to learn, grow, and reach their full potential.
        </p>
      </section>

      <section className="section-block">
        <h2>Our Values</h2>
        <div className="card-grid">
          {values.map((value) => (
            <div key={value.title} className="card">
              <h3>{value.title}</h3>
              <p>{value.desc}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

export default About;

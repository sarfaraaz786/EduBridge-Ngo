// pages/Team.js - Additional section: Meet the Team
import React from 'react';

function Team() {
  const members = [
    { name: 'Ananya Sharma', role: 'Founder & Director', bio: 'Former teacher with 15 years in education reform.' },
    { name: 'Rohan Mehta', role: 'Program Manager', bio: 'Leads on-ground implementation across 180 partner schools.' },
    { name: 'Priya Nair', role: 'Volunteer Coordinator', bio: 'Manages our network of 5,000+ active volunteers.' },
    { name: 'Arjun Verma', role: 'Finance & Operations', bio: 'Ensures transparency in every rupee donated.' },
  ];

  return (
    <div className="page">
      <section className="page-header">
        <h1>Meet Our Team</h1>
        <p>The people driving EduBridge's mission forward, every single day.</p>
      </section>

      <section className="section-block">
        <div className="card-grid">
          {members.map((member) => (
            <div key={member.name} className="card team-card">
              <div className="avatar">{member.name.charAt(0)}</div>
              <h3>{member.name}</h3>
              <p className="role">{member.role}</p>
              <p>{member.bio}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

export default Team;

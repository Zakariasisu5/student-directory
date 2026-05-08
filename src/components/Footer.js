import React from 'react';
import './Footer.css';

function Footer({ totalStudents, activeStudents }) {
  return (
    <footer className="footer">
      <div className="footer-content">
        <div className="stat">
          <span className="stat-number">{totalStudents}</span>
          <span className="stat-label">Total Students</span>
        </div>
        <div className="stat">
          <span className="stat-number">{activeStudents}</span>
          <span className="stat-label">Active Students</span>
        </div>
        <div className="stat">
          <span className="stat-number">{totalStudents - activeStudents}</span>
          <span className="stat-label">Inactive Students</span>
        </div>
      </div>
      <p className="footer-text">© 2026 Student Profile Directory. All rights reserved.</p>
    </footer>
  );
}

export default Footer;

import React from 'react';
import './ProfileCard.css';

function ProfileCard({ student, onToggleActive }) {
  return (
    <div className="profile-card">
      <div className="card-header">
        <h3 className="student-name">{student.name}</h3>
        <span className={`status-badge ${student.isActive ? 'active' : 'inactive'}`}>
          {student.isActive ? 'Active' : 'Inactive'}
        </span>
      </div>
      
      <div className="card-body">
        <div className="track-section">
          <span className="label">Track:</span>
          <span className="track-name">{student.track}</span>
        </div>
        
        <p className="bio">{student.bio}</p>
        
        <div className="skill-section">
          <span className="label">Skill Level:</span>
          <span className={`skill-level skill-${student.skillLevel.toLowerCase()}`}>
            {student.skillLevel}
          </span>
        </div>
      </div>
      
      <div className="card-footer">
        <button 
          className={`toggle-btn ${student.isActive ? 'deactivate' : 'activate'}`}
          onClick={() => onToggleActive(student.id)}
        >
          {student.isActive ? 'Deactivate' : 'Activate'}
        </button>
      </div>
    </div>
  );
}

export default ProfileCard;

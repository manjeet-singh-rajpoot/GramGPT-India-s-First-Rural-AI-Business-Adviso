// src/components/AdviceCard.jsx
import React from 'react';
import './AdviceCard.css';

function AdviceCard({ icon, title, description, type }) {
  return (
    <div className="advice-card">
      <div className="advice-icon">{icon}</div>
      <h3 className="advice-title">{title}</h3>
      <p className="advice-description">{description}</p>
      <button className="btn btn-outline advice-btn">
        और जानें →
      </button>
    </div>
  );
}

export default AdviceCard;
